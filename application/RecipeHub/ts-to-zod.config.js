// /**
//  * ts-to-zod configuration.
//  *
//  * @type {import("ts-to-zod").TsToZodConfig}
//  */
// module.exports = [
//   {
//     name: "bookmark",
//     input: "src/interfaces/bookmark_interface.ts",
//     output: "src/schemas/bookmark_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "challenge",
//     input: "src/interfaces/challenge_interface.ts",
//     output: "src/schemas/challenge_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "cookbook",
//     input: "src/interfaces/cookbook_interface.ts",
//     output: "src/schemas/cookbook_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "ingredient",
//     input: "src/interfaces/ingredient_interface.ts",
//     output: "src/schemas/ingredient_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "instruction",
//     input: "src/interfaces/instruction_interface.ts",
//     output: "src/schemas/instruction_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "notification",
//     input: "src/interfaces/notification_interface.ts",
//     output: "src/schemas/notification_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "nutrition",
//     input: "src/interfaces/nutrition_interface.ts",
//     output: "src/schemas/nutrition_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "recipe",
//     input: "src/interfaces/recipe_interface.ts",
//     output: "src/schemas/recipe_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "recipetocookbook",
//     input: "src/interfaces/recipetocookbook_interface.ts",
//     output: "src/schemas/recipetocookbook_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "recipetotag",
//     input: "src/interfaces/recipetotag_interface.ts",
//     output: "src/schemas/recipetotag_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "review",
//     input: "src/interfaces/review_interface.ts",
//     output: "src/schemas/review_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "tag",
//     input: "src/interfaces/tag_interface.ts",
//     output: "src/schemas/tag_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "user",
//     input: "src/interfaces/user_interface.ts",
//     output: "src/schemas/user_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
//   {
//     name: "usertocookbook",
//     input: "src/interfaces/usertocookbook_interface.ts",
//     output: "src/schemas/usertocookbook_schema.ts",
//     getSchemaName: (typename) =>
//       typename
//         .replace(/^./, typename[0].toLowerCase())
//         .replace(/Data$/, "Schema"),
//   },
// ];
