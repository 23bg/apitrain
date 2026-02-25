import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser, UnauthorizedError } from "@/lib/auth";
import { createApi } from "@/modules/apis/createApi";
import { getApis } from "@/modules/apis/getApis";

const createSchema = z.object({
    name: z.string().min(1),
    baseUrl: z.string().url(),
});

export async function GET() {
    try {
        const user = await requireUser();
        const apis = await getApis(user.id);
        return NextResponse.json({ apis });
    } catch (error) {
        if (error instanceof UnauthorizedError) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        return NextResponse.json({ error: "Could not fetch APIs" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const user = await requireUser();
        const body = createSchema.parse(await request.json());
        const api = await createApi(user.id, body.name, body.baseUrl);
        return NextResponse.json({ api });
    } catch (error) {
        if (error instanceof UnauthorizedError) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        return NextResponse.json({ error: error instanceof Error ? error.message : "Could not create API" }, { status: 400 });
    }
}
