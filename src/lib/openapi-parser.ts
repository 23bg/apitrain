import { z } from "zod";
import type { EndpointDefinition, HttpMethod } from "@/types";

const SUPPORTED_METHODS = ["get", "post", "put", "patch", "delete"] as const;

const openApiSchema = z
    .object({
        openapi: z.string(),
        paths: z.record(z.string(), z.record(z.string(), z.any())),
    })
    .passthrough();

function hasExternalRef(input: unknown): boolean {
    if (!input || typeof input !== "object") {
        return false;
    }

    if (Array.isArray(input)) {
        return input.some(hasExternalRef);
    }

    for (const [key, value] of Object.entries(input)) {
        if (key === "$ref" && typeof value === "string" && !value.startsWith("#/")) {
            return true;
        }

        if (hasExternalRef(value)) {
            return true;
        }
    }

    return false;
}

export function validateSpec(input: unknown) {
    const parsed = openApiSchema.safeParse(input);
    if (!parsed.success) {
        throw new Error("Invalid OpenAPI JSON structure");
    }

    if (!parsed.data.openapi.startsWith("3.")) {
        throw new Error("Only OpenAPI 3.x specs are supported");
    }

    if (hasExternalRef(parsed.data)) {
        throw new Error("External $ref values are not allowed");
    }

    return parsed.data;
}

export function generateOperationId(method: string, path: string) {
    const cleaned = path
        .toLowerCase()
        .replace(/^\//, "")
        .split("/")
        .filter(Boolean)
        .map((segment) => {
            if (segment.startsWith("{") && segment.endsWith("}")) {
                return `by_${segment.replace(/[{}]/g, "")}`;
            }

            return segment.replace(/[^a-z0-9_]/g, "_");
        })
        .join("_")
        .replace(/__+/g, "_");

    return `${method.toLowerCase()}_${cleaned || "root"}`;
}

export function extractPaths(spec: Record<string, unknown>): EndpointDefinition[] {
    const paths = spec.paths as Record<string, Record<string, unknown>>;
    const endpoints: EndpointDefinition[] = [];

    for (const [path, methods] of Object.entries(paths)) {
        for (const [method, operationValue] of Object.entries(methods)) {
            const operation = operationValue as Record<string, unknown>;
            if (!SUPPORTED_METHODS.includes(method as (typeof SUPPORTED_METHODS)[number])) {
                continue;
            }

            const operationId =
                typeof operation?.operationId === "string" && operation.operationId.trim().length > 0
                    ? operation.operationId
                    : generateOperationId(method, path);

            endpoints.push({
                method: method.toUpperCase() as HttpMethod,
                path,
                operationId,
                inputSchema: {
                    type: "object",
                    properties: {
                        parameters: operation?.parameters ?? [],
                        requestBody: operation?.requestBody ?? null,
                    },
                },
            });
        }
    }

    return endpoints;
}
