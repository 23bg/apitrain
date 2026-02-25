import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

const SESSION_COOKIE = "apitrain_session";
const JWT_EXPIRES_IN = "30d";

type AuthTokenPayload = {
    userId: string;
};

export class UnauthorizedError extends Error {
    status = 401;

    constructor(message = "Unauthorized") {
        super(message);
    }
}

export function signSessionToken(userId: string) {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is missing");
    }

    return jwt.sign({ userId }, secret, { expiresIn: JWT_EXPIRES_IN });
}

function verifySessionToken(token: string): AuthTokenPayload {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is missing");
    }

    return jwt.verify(token, secret) as AuthTokenPayload;
}

export async function getUserFromCookie(request?: NextRequest) {
    const token = request?.cookies.get(SESSION_COOKIE)?.value ?? (await cookies()).get(SESSION_COOKIE)?.value;
    if (!token) {
        return null;
    }

    try {
        const payload = verifySessionToken(token);
        return prisma.user.findUnique({
            where: { id: payload.userId },
            select: { id: true, email: true, createdAt: true },
        });
    } catch {
        return null;
    }
}

export async function requireUser(request?: NextRequest) {
    const user = await getUserFromCookie(request);
    if (!user) {
        throw new UnauthorizedError();
    }

    return user;
}

export function getSessionCookie() {
    return SESSION_COOKIE;
}
