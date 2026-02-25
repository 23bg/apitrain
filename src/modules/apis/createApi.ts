import { prisma } from "@/lib/prisma";

export async function createApi(userId: string, name: string, baseUrl: string) {
    return prisma.api.create({
        data: {
            userId,
            name: name.trim(),
            baseUrl: baseUrl.trim(),
            openapiJson: {},
            endpoints: [],
        },
    });
}
