export default function ArchitectureSection() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-6 text-center">
                <h2 className="text-4xl font-bold">Architecture</h2>
                <div className="mx-auto mt-10 max-w-xl rounded-xl border bg-zinc-50 p-6 font-mono text-sm">
                    <pre className="whitespace-pre-wrap">{`User\n ↓\napitrain.cloud\n ↓\nOpenAPI → MCP Tools\n ↓\nmcp.apitrain.cloud\n ↓\nUser APIs`}</pre>
                </div>
            </div>
        </section>
    );
}
