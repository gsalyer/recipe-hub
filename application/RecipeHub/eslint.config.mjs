import globals from "globals";
import eslintPluginImportX from "eslint-plugin-import-x";
import config from "eslint-config-love";
import eslintPluginPrettier from "eslint-plugin-prettier";

export default [
  config,
  eslintPluginImportX.flatConfigs.recommended,
  eslintPluginImportX.flatConfigs.typescript,
  {
    files: ["**/*.{js,mjs,cjs,ts}"],
    plugins: { eslintPluginPrettier },
  },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
];