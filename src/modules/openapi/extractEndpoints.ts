import { extractPaths } from "@/lib/openapi-parser";

export function extractEndpoints(spec: Record<string, unknown>) {
    return extractPaths(spec);
}
