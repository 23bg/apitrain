import { prisma } from "@/lib/prisma";

export async function getApi(userId: string, apiId: string) {
    return prisma.api.findFirst({
        where: {
            id: apiId,
            userId,
        },
    });
}
