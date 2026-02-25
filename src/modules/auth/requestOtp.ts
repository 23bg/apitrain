import { prisma } from "@/lib/prisma";
import { otpRateLimit } from "@/lib/redis";
import { generateOtp } from "@/modules/auth/generateOtp";
import { sendOtpEmail } from "@/modules/auth/sendOtpEmail";

export async function requestOtp(email: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const limiter = await otpRateLimit(normalizedEmail);

    if (!limiter.allowed) {
        throw new Error("Too many OTP requests. Try again later.");
    }

    const code = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await prisma.otpCode.create({
        data: {
            email: normalizedEmail,
            code,
            expiresAt,
        },
    });

    void sendOtpEmail(normalizedEmail, code).catch((error) => {
        console.error("OTP email dispatch error", error);
    });
}
