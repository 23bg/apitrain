import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getApis } from "@/modules/apis/getApis";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

async function createApiAction(formData: FormData) {
    "use server";

    const { requireUser } = await import("@/lib/auth");
    const { createApi } = await import("@/modules/apis/createApi");
    const user = await requireUser();

    const name = String(formData.get("name") ?? "").trim();
    const baseUrl = String(formData.get("baseUrl") ?? "").trim();

    if (!name || !baseUrl) {
        return;
    }

    await createApi(user.id, name, baseUrl);
}

async function deleteApiAction(formData: FormData) {
    "use server";

    const { requireUser } = await import("@/lib/auth");
    const { deleteApi } = await import("@/modules/apis/deleteApi");
    const user = await requireUser();

    const id = String(formData.get("id") ?? "");
    if (!id) {
        return;
    }

    await deleteApi(user.id, id);
}

export default async function DashboardPage() {
    let user;
    try {
        user = await requireUser();
    } catch {
        redirect("/login");
    }

    const apis = await getApis(user.id);

    return (
        <main className="mx-auto w-full max-w-6xl space-y-6 px-6 py-8">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Dashboard</h1>
                <div className="flex gap-2">
                    <Button variant="outline" asChild>
                        <Link href="/dashboard/profile">Profile</Link>
                    </Button>
                    <form action="/api/auth/logout" method="post">
                        <Button type="submit" variant="outline">
                            Logout
                        </Button>
                    </form>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Create API</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={createApiAction} className="grid gap-3 md:grid-cols-3">
                        <Input name="name" placeholder="Orders API" required />
                        <Input name="baseUrl" placeholder="https://api.example.com" required />
                        <Button type="submit">Create</Button>
                    </form>
                </CardContent>
            </Card>

            <section className="grid gap-4 md:grid-cols-2">
                {apis.map((api) => (
                    <Card key={api.id}>
                        <CardHeader>
                            <CardTitle>{api.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <p className="text-sm text-zinc-600">{api.baseUrl}</p>
                            <p className="text-xs text-zinc-500">{new Date(api.createdAt).toLocaleString()}</p>
                            <div className="flex gap-2">
                                <Button asChild size="sm">
                                    <Link href={`/dashboard/api/${api.id}`}>Open</Link>
                                </Button>
                                <form action={deleteApiAction}>
                                    <input type="hidden" name="id" value={api.id} />
                                    <Button size="sm" variant="destructive" type="submit">
                                        Delete
                                    </Button>
                                </form>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </section>
        </main>
    );
}
