export default function ExampleToolsSection() {
    return (
        <section id="example-tools" className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="text-4xl font-bold">Example MCP Tool</h2>
                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    <div className="rounded-xl border bg-zinc-50 p-6 font-mono text-sm">
                        <p className="mb-3 text-zinc-500">OpenAPI</p>
                        <pre>{`GET /orders/{id}`}</pre>
                    </div>
                    <div className="rounded-xl border bg-zinc-50 p-6 font-mono text-sm">
                        <p className="mb-3 text-zinc-500">Generated Tool</p>
                        <pre className="whitespace-pre-wrap">{`{\n name: "get_order_by_id",\n\n inputSchema: {\n   type:"object",\n   properties:{\n     id:{ type:"string" }\n   }\n }\n}`}</pre>
                    </div>
                </div>
            </div>
        </section>
    );
}
