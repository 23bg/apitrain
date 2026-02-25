import { NextResponse } from "next/server";
import { requireUser, UnauthorizedError } from "@/lib/auth";
import { regenerateApiKey } from "@/modules/users/regenerateApiKey";

export async function POST() {
    try {
        const user = await requireUser();
        const apiKey = await regenerateApiKey(user.id);
        return NextResponse.json({ apiKey });
    } catch (error) {
        if (error instanceof UnauthorizedError) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        return NextResponse.json({ error: "Could not regenerate key" }, { status: 500 });
    }
}
