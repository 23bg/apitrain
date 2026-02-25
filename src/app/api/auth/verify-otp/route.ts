import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyOtp } from "@/modules/auth/verifyOtp";
import { getSessionCookie, signSessionToken } from "@/lib/auth";

const bodySchema = z.object({
    email: z.string().email(),
    code: z.string().min(6).max(6),
});

export async function POST(request: Request) {
    try {
        const body = bodySchema.parse(await request.json());
        const { user, rawApiKey } = await verifyOtp(body.email, body.code);

        const response = NextResponse.json({
            success: true,
            firstLoginApiKey: rawApiKey,
        });

        response.cookies.set(getSessionCookie(), signSessionToken(user.id), {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 30,
        });

        return response;
    } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "Verification failed" }, { status: 400 });
    }
}
