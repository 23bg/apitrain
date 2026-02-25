import { validateSpec } from "@/lib/openapi-parser";

export function validateOpenapi(spec: unknown) {
    return validateSpec(spec);
}
