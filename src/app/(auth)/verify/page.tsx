import { VerifyForm } from "@/components/auth/verify-form";

export default async function VerifyPage({
    searchParams,
}: {
    searchParams: Promise<{ email?: string }>;
}) {
    const params = await searchParams;
    const email = params.email ?? "";

    return <VerifyForm email={email} />;
}
