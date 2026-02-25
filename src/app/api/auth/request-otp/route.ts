import { NextResponse } from "next/server";
import { z } from "zod";
import { requestOtp } from "@/modules/auth/requestOtp";

const bodySchema = z.object({
    email: z.string().email(),
});

export async function POST(request: Request) {
    try {
        const body = bodySchema.parse(await request.json());
        await requestOtp(body.email);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid request" }, { status: 400 });
    }
}
