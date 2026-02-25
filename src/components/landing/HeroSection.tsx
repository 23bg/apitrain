import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HeroSection() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2 md:items-center">
                <div className="space-y-6">
                    <Badge variant="secondary" className="rounded-full">OpenAPI → MCP → AI agents</Badge>
                    <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Turn OpenAPI specs into MCP tools instantly</h1>
                    <p className="text-lg text-zinc-600">
                        Upload your OpenAPI specification and automatically generate MCP tools for AI agents like Claude, Cursor, and custom MCP clients.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Button asChild>
                            <Link href="/login">Start Free</Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <a href="#example-tools">View Example</a>
                        </Button>
                    </div>
                </div>

                <div className="rounded-xl border bg-zinc-50 p-6 font-mono text-sm text-zinc-800">
                    <pre className="whitespace-pre-wrap">{`POST /mcp\n\nAuthorization: Bearer sk_live_xxx\n\ntools/list\n\n[\n {\n   name: "get_orders",\n   description: "GET /orders"\n }\n]`}</pre>
                </div>
            </div>
        </section>
    );
}
