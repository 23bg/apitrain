import type { EndpointDefinition } from "@/types";
import { generateInputSchema } from "@/lib/tool-generator";

export function generateSchema(endpoint: EndpointDefinition) {
    return generateInputSchema(endpoint);
}
