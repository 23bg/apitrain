import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";

export function createRawApiKey() {
    return `sk_live_${randomBytes(32).toString("hex")}`;
}

export async function hashApiKey(rawApiKey: string) {
    return bcrypt.hash(rawApiKey, 10);
}

export function maskApiKey(rawApiKey: string) {
    if (rawApiKey.length < 12) {
        return "sk_live_***********";
    }

    return `${rawApiKey.slice(0, 8)}***********`;
}
