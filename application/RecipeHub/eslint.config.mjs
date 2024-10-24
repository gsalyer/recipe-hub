import globals from "globals";
import tseslint from "typescript-eslint";
import eslintPluginImportX from "eslint-plugin-import-x";
import love from "eslint-config-love";
import eslintPluginPrettier from "eslint-plugin-prettier";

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
          ignore: [0, 1, 2, -1, 10],
          ignoreDefaultValues: true,
          ignoreClassFieldInitialValues: true,
          enforceConst: true,
        },
      ],
    },
  },
  {
    plugins: { eslintPluginPrettier },
  },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
);
