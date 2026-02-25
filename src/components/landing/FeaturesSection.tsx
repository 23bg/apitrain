import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
    "Automatic Tool Generation",
    "Multiple APIs per account",
    "Secure execution",
    "High performance MCP server",
];

export default function FeaturesSection() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="text-4xl font-bold">Features</h2>
                <div className="mt-10 grid gap-4 md:grid-cols-2">
                    {features.map((feature) => (
                        <Card className="rounded-2xl" key={feature}>
                            <CardHeader><CardTitle>{feature}</CardTitle></CardHeader>
                            <CardContent className="text-zinc-600">Built for reliable API-to-tool workflows.</CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
