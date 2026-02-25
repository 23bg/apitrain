"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const schema = z.object({
    email: z.string().email(),
});

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        const parsed = schema.safeParse({ email });
        if (!parsed.success) {
            setError("Enter a valid email address.");
            return;
        }

        setLoading(true);

        const response = await fetch("/api/auth/request-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: parsed.data.email }),
        });

        setLoading(false);

        if (!response.ok) {
            const data = (await response.json().catch(() => null)) as { error?: string } | null;
            setError(data?.error ?? "Failed to request OTP.");
            return;
        }

        router.push(`/verify?email=${encodeURIComponent(parsed.data.email)}`);
    };

    return (
        <main className="flex min-h-screen items-center justify-center px-6">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Login with OTP</CardTitle>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <Input type="email" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} />
                        {error ? <p className="text-sm text-red-600">{error}</p> : null}
                        <Button className="w-full" disabled={loading} type="submit">
                            {loading ? "Sending..." : "Request OTP"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}
