import { prisma } from "@/lib/prisma";

export async function getApis(userId: string) {
    return prisma.api.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
    });
}
