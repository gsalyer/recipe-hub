/**
 * ts-to-zod configuration.
 *
 * @type {import("ts-to-zod").TsToZodConfig}
 */
module.exports = [
  {
    name: "cookbook",
    input: "src/interfaces/cookbook_interface.ts",
    output: "src/schemas/cookbook_schema.ts",
    getSchemaName: (typename) =>
      typename
        .replace(/^./, typename[0].toLowerCase())
        .replace(/Data$/, "Schema"),
  },
  {
    name: "recipe",
    input: "src/interfaces/recipe_interface.ts",
    output: "src/schemas/recipe_schema.ts",
    getSchemaName: (typename) =>
      typename
        .replace(/^./, typename[0].toLowerCase())
        .replace(/Data$/, "Schema"),
  },
  {
    name: "review",
    input: "src/interfaces/review_interface.ts",
    output: "src/schemas/review_schema.ts",
    getSchemaName: (typename) =>
      typename
        .replace(/^./, typename[0].toLowerCase())
        .replace(/Data$/, "Schema"),
  },
  {
    name: "user",
    input: "src/interfaces/user_interface.ts",
    output: "src/schemas/user_schema.ts",
    getSchemaName: (typename) =>
      typename
        .replace(/^./, typename[0].toLowerCase())
        .replace(/Data$/, "Schema"),
  },
];
