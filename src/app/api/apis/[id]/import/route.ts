import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { requireUser, UnauthorizedError } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateOpenapi } from "@/modules/openapi/validateOpenapi";
import { extractEndpoints } from "@/modules/openapi/extractEndpoints";
import { generateTools } from "@/modules/tools/generateTools";

const MAX_SIZE_BYTES = 1024 * 1024;

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const user = await requireUser();
        const { id } = await params;

        const contentType = request.headers.get("content-type") ?? "";
        let rawPayload = "";

        if (contentType.includes("application/json")) {
            rawPayload = await request.text();
        } else {
            const formData = await request.formData();
            rawPayload = String(formData.get("openapiJson") ?? "");
        }

        if (!rawPayload) {
            return NextResponse.json({ error: "OpenAPI payload is required" }, { status: 400 });
        }

        if (Buffer.byteLength(rawPayload, "utf8") > MAX_SIZE_BYTES) {
            return NextResponse.json({ error: "OpenAPI payload exceeds 1MB" }, { status: 413 });
        }

        let parsedJson: unknown;
        try {
            parsedJson = JSON.parse(rawPayload);
        } catch {
            return NextResponse.json({ error: "Payload must be valid JSON" }, { status: 400 });
        }

        const spec = validateOpenapi(parsedJson);
        const endpoints = extractEndpoints(spec);
        const tools = generateTools(endpoints);

        const api = await prisma.api.findFirst({
            where: {
                id,
                userId: user.id,
            },
            select: { id: true },
        });

        if (!api) {
            return NextResponse.json({ error: "API not found" }, { status: 404 });
        }

        await prisma.$transaction([
            prisma.api.update({
                where: { id },
                data: {
                    openapiJson: spec as Prisma.InputJsonValue,
                    endpoints: endpoints as unknown as Prisma.InputJsonValue,
                },
            }),
            prisma.mcpTool.deleteMany({
                where: {
                    userId: user.id,
                    apiId: id,
                },
            }),
            prisma.mcpTool.createMany({
                data: tools.map((tool) => ({
                    userId: user.id,
                    apiId: id,
                    toolName: tool.name,
                    toolSchemaJson: {
                        name: tool.name,
                        description: tool.description,
                        inputSchema: tool.inputSchema as Prisma.InputJsonValue,
                    } as Prisma.InputJsonValue,
                })),
            }),
        ]);

        return NextResponse.json({ success: true, endpointCount: endpoints.length, toolCount: tools.length });
    } catch (error) {
        if (error instanceof UnauthorizedError) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        return NextResponse.json({ error: error instanceof Error ? error.message : "Import failed" }, { status: 400 });
    }
}
