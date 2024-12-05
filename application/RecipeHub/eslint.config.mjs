import globals from "globals";
import tseslint from "typescript-eslint";
import eslintPluginImportX from "eslint-plugin-import-x";
import love from "eslint-config-love";

export default tseslint.config(
  {
    files: ["**/*.{js,mjs,cjs,ts}"],
  },
  {
    ignores: ["**/node_modules/**", "**/dist/**", "*.config.mjs"],
  },
  { ...love },
  { ...eslintPluginImportX.flatConfigs.recommended },
  { ...eslintPluginImportX.flatConfigs.typescript },
  {
    rules: {
      "@typescript-eslint/no-magic-numbers": [
        "error",
        {
          ignore: [0, 1, 2, -1, 10, 100],
          ignoreDefaultValues: true,
          ignoreClassFieldInitialValues: true,
          enforceConst: true,
        },
      ],
    },
  },
  {
    // No magic numbers off for tests and schemas
    files: ["**/tests/**", "**/schemas/**"],
    rules: {
      "@typescript-eslint/no-magic-numbers": "off",
    },
  },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
);
