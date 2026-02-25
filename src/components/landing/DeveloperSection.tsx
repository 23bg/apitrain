import { Badge } from "@/components/ui/badge";

const points = ["OpenAPI 3.x", "MCP Compatible", "API Keys", "No SDK Required", "Multiple APIs"];

export default function DeveloperSection() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="text-4xl font-bold">Built for developers</h2>
                <ul className="mt-8 grid gap-3 md:grid-cols-2">
                    {points.map((point) => (
                        <li className="flex items-center gap-3" key={point}>
                            <Badge variant="secondary" className="rounded-full">✓</Badge>
                            <span className="text-lg text-zinc-700">{point}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
