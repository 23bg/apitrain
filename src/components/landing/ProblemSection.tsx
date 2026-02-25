import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProblemSection() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="text-4xl font-bold">APIs are not built for AI agents</h2>
                <div className="mt-10 grid gap-4 md:grid-cols-3">
                    <Card className="rounded-2xl">
                        <CardHeader>
                            <CardTitle>Manual Tool Creation</CardTitle>
                        </CardHeader>
                        <CardContent className="text-zinc-600">Write schemas<br />Maintain tools<br />Keep APIs synchronized</CardContent>
                    </Card>
                    <Card className="rounded-2xl">
                        <CardHeader>
                            <CardTitle>Unused OpenAPI Specs</CardTitle>
                        </CardHeader>
                        <CardContent className="text-zinc-600">You already have OpenAPI specs but AI agents can&apos;t use them.</CardContent>
                    </Card>
                    <Card className="rounded-2xl">
                        <CardHeader>
                            <CardTitle>Complex MCP Setup</CardTitle>
                        </CardHeader>
                        <CardContent className="text-zinc-600">Building MCP servers and tools takes time.</CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
