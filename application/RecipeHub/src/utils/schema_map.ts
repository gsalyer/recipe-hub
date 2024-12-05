import schemas from "@schemas/index";
import type { ZodSchema } from "zod";

// Identify the schema based on object structure
export const getSchemaForObject = <T>(obj: T): ZodSchema<T> | null => {
  for (const schema of schemas) {
    // Check if the object matches this schema
    const result = schema.safeParse(obj);

    if (result.success) {
      return schema as unknown as ZodSchema<T>; // Gross but works
    }
  }
  return null; // No matching schema found
};
