import { generateOperationId } from "@/lib/openapi-parser";

export function normalizeOperationId(method: string, path: string) {
    return generateOperationId(method, path);
}
