export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type EndpointDefinition = {
    method: HttpMethod;
    path: string;
    operationId: string;
    inputSchema: Record<string, unknown>;
};

export type ToolDefinition = {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
};
