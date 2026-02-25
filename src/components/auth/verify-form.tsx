"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function VerifyForm({ email }: { email: string }) {
    const router = useRouter();
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (code.length !== 6) {
            setError("Enter the 6 digit code.");
            return;
        }

        setLoading(true);
        const response = await fetch("/api/auth/verify-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, code }),
        });
        setLoading(false);

        if (!response.ok) {
            const data = (await response.json().catch(() => null)) as { error?: string } | null;
            setError(data?.error ?? "Verification failed.");
            return;
        }

        router.push("/dashboard");
    };

    return (
        <main className="flex min-h-screen items-center justify-center px-6">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Verify OTP</CardTitle>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <Input disabled value={email} />
                        <Input inputMode="numeric" maxLength={6} placeholder="123456" value={code} onChange={(event) => setCode(event.target.value)} />
                        {error ? <p className="text-sm text-red-600">{error}</p> : null}
                        <Button className="w-full" disabled={loading || !email} type="submit">
                            {loading ? "Verifying..." : "Verify"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}
