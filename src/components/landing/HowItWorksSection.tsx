import { Card, CardContent } from "@/components/ui/card";

const steps = [
    "Upload OpenAPI JSON",
    "apitrain extracts endpoints",
    "Tools generated automatically",
    "AI agents call tools via MCP",
];

export default function HowItWorksSection() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="text-4xl font-bold">How apitrain works</h2>
                <div className="mt-10 grid gap-4 md:grid-cols-4">
                    {steps.map((step, index) => (
                        <Card className="rounded-2xl" key={step}>
                            <CardContent className="pt-6">
                                <p className="text-sm text-zinc-500">Step {index + 1}</p>
                                <p className="mt-2 font-medium">{step}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
