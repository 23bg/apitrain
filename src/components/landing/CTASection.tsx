import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTASection() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-6 text-center">
                <h2 className="text-4xl font-bold">Start generating MCP tools today</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600">Connect OpenAPI to AI tooling with a production-ready MCP workflow.</p>
                <div className="mt-8">
                    <Button asChild size="lg">
                        <Link href="/login">Start Free</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
