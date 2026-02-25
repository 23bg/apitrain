import { NextResponse } from "next/server";
import { requireUser, UnauthorizedError } from "@/lib/auth";

export async function GET() {
    try {
        const user = await requireUser();
        return NextResponse.json({
            email: user.email,
            maskedApiKey: "sk_live_***********",
        });
    } catch (error) {
        if (error instanceof UnauthorizedError) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        return NextResponse.json({ error: "Failed to load profile" }, { status: 500 });
    }
}
