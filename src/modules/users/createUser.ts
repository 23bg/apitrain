import { prisma } from "@/lib/prisma";
import { createRawApiKey, hashApiKey } from "@/lib/crypto";

export async function createUser(email: string) {
    const rawApiKey = createRawApiKey();
    const apiKeyHash = await hashApiKey(rawApiKey);

    const user = await prisma.user.create({
        data: {
            email: email.trim().toLowerCase(),
            apiKeyHash,
        },
    });

    return { user, rawApiKey };
}
