import globals from "globals";
import pluginJs from "@eslint/js";

export default [
  pluginJs.configs.recommended,
  {
    languageOptions: { globals: { ...globals.node, ...globals.jest } },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "off",
      "no-unreachable": "warn",
      "no-dupe-else-if": "warn",
      "no-dupe-keys": "warn",
      "no-useless-assignment": "warn"
    }
  }
];
