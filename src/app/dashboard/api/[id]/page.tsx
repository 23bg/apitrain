import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export default async function ApiDetailPage({ params }: { params: Promise<{ id: string }> }) {
    let user;
    try {
        user = await requireUser();
    } catch {
        redirect("/login");
    }

    const { id } = await params;

    const api = await prisma.api.findFirst({
        where: {
            id,
            userId: user.id,
        },
    });

    if (!api) {
        notFound();
    }

    const tools = await prisma.mcpTool.findMany({
        where: {
            userId: user.id,
            apiId: api.id,
        },
        orderBy: { createdAt: "desc" },
    });

    const endpoints = (api.endpoints as Array<{ method: string; path: string; operationId: string }>) ?? [];

    return (
        <main className="mx-auto w-full max-w-6xl space-y-6 px-6 py-8">
            <Card>
                <CardHeader>
                    <CardTitle>{api.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <p className="text-sm text-zinc-600">{api.baseUrl}</p>
                    <form action={`/api/apis/${api.id}/import`} method="post" className="flex items-center gap-2">
                        <input
                            name="openapiJson"
                            className="h-10 flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm"
                            placeholder='Paste OpenAPI JSON (e.g. {"openapi":"3.0.0",...})'
                            required
                        />
                        <Button type="submit">Import OpenAPI</Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Endpoints</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Method</TableHead>
                                <TableHead>Path</TableHead>
                                <TableHead>operationId</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {endpoints.map((endpoint) => (
                                <TableRow key={`${endpoint.method}:${endpoint.path}`}>
                                    <TableCell>
                                        <Badge variant="secondary">{endpoint.method}</Badge>
                                    </TableCell>
                                    <TableCell>{endpoint.path}</TableCell>
                                    <TableCell>{endpoint.operationId}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Tools</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Tool name</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tools.map((tool) => (
                                <TableRow key={tool.id}>
                                    <TableCell>{tool.toolName}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </main>
    );
}
