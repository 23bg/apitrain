"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
    const [email, setEmail] = useState("");
    const [apiKey, setApiKey] = useState("sk_live_***********");
    const [error, setError] = useState("");

    async function loadProfile() {
        const response = await fetch("/api/auth/me");
        if (!response.ok) {
            setError("Not authenticated");
            return;
        }

        const data = (await response.json()) as { email: string; maskedApiKey: string };
        setEmail(data.email);
        setApiKey(data.maskedApiKey);
    }

    async function regenerate() {
        const response = await fetch("/api/auth/regenerate-api-key", { method: "POST" });
        if (!response.ok) {
            setError("Could not regenerate key");
            return;
        }

        const data = (await response.json()) as { apiKey: string };
        setApiKey(data.apiKey);
        await navigator.clipboard.writeText(data.apiKey);
    }

    return (
        <main className="mx-auto w-full max-w-3xl space-y-6 px-6 py-8">
            <Card>
                <CardHeader>
                    <CardTitle>Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button variant="outline" onClick={loadProfile}>Load Profile</Button>
                    <div>
                        <p className="text-xs text-zinc-500">Email</p>
                        <p className="text-sm">{email || "-"}</p>
                    </div>
                    <div>
                        <p className="text-xs text-zinc-500">API key</p>
                        <p className="text-sm">{apiKey}</p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            onClick={async () => {
                                await navigator.clipboard.writeText(apiKey);
                            }}
                        >
                            Copy key
                        </Button>
                        <Button onClick={regenerate}>Regenerate key</Button>
                    </div>
                    {error ? <p className="text-sm text-red-600">{error}</p> : null}
                </CardContent>
            </Card>
        </main>
    );
}
