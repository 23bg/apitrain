import { prisma } from "@/lib/prisma";
import { createRawApiKey, hashApiKey } from "@/lib/crypto";

export async function verifyOtp(email: string, code: string) {
    const normalizedEmail = email.trim().toLowerCase();

    const otp = await prisma.otpCode.findFirst({
        where: { email: normalizedEmail, code },
        orderBy: { createdAt: "desc" },
    });

    if (!otp || otp.expiresAt.getTime() < Date.now()) {
        throw new Error("Invalid or expired OTP code");
    }

    await prisma.otpCode.delete({ where: { id: otp.id } });

    let user = await prisma.user.findUnique({
        where: { email: normalizedEmail },
    });

    let rawApiKey: string | null = null;

    if (!user) {
        rawApiKey = createRawApiKey();
        const apiKeyHash = await hashApiKey(rawApiKey);

        user = await prisma.user.create({
            data: {
                email: normalizedEmail,
                apiKeyHash,
            },
        });
    }

    return { user, rawApiKey };
}
