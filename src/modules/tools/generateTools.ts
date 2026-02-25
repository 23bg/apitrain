import type { EndpointDefinition } from "@/types";
import { generateTool } from "@/lib/tool-generator";

export function generateTools(endpoints: EndpointDefinition[]) {
    return endpoints.map((endpoint) => generateTool(endpoint));
}
