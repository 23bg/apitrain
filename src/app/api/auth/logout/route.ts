import { NextResponse } from "next/server";
import { getSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
    const response = NextResponse.redirect(new URL("/login", request.url));

    response.cookies.set(getSessionCookie(), "", {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
        maxAge: 0,
    });

    return response;
}
