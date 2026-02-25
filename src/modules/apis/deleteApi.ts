import { prisma } from "@/lib/prisma";

export async function deleteApi(userId: string, apiId: string) {
    await prisma.mcpTool.deleteMany({
        where: { userId, apiId },
    });

    return prisma.api.deleteMany({
        where: {
            id: apiId,
            userId,
        },
    });
}
