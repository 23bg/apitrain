import type { EndpointDefinition, ToolDefinition } from "@/types";

export function generateInputSchema(endpoint: EndpointDefinition) {
    if (endpoint.inputSchema && typeof endpoint.inputSchema === "object") {
        return endpoint.inputSchema;
    }

    return {
        type: "object",
        properties: {},
    };
}

export function generateTool(endpoint: EndpointDefinition): ToolDefinition {
    return {
        name: endpoint.operationId,
        description: `${endpoint.method} ${endpoint.path}`,
        inputSchema: generateInputSchema(endpoint),
    };
}
