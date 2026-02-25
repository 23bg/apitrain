import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SolutionSection() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="text-4xl font-bold">apitrain automates everything</h2>
                <div className="mt-10 grid gap-4 md:grid-cols-3">
                    <Card className="rounded-2xl">
                        <CardHeader><CardTitle>Upload OpenAPI</CardTitle></CardHeader>
                        <CardContent className="text-zinc-600">Bring your existing OpenAPI 3.x JSON in seconds.</CardContent>
                    </Card>
                    <Card className="rounded-2xl">
                        <CardHeader><CardTitle>Generate Tools</CardTitle></CardHeader>
                        <CardContent className="text-zinc-600">Endpoint metadata is converted into MCP-ready tool definitions automatically.</CardContent>
                    </Card>
                    <Card className="rounded-2xl">
                        <CardHeader><CardTitle>Use With AI</CardTitle></CardHeader>
                        <CardContent className="text-zinc-600">Connect tools to Claude, Cursor, and custom MCP clients.</CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
