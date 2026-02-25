import { prisma } from "@/lib/prisma";
import { createRawApiKey, hashApiKey } from "@/lib/crypto";

export async function regenerateApiKey(userId: string) {
    const rawApiKey = createRawApiKey();
    const apiKeyHash = await hashApiKey(rawApiKey);

    await prisma.user.update({
        where: { id: userId },
        data: { apiKeyHash },
    });

    return rawApiKey;
}
