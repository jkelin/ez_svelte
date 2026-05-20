import svelteConfig from "./svelte.config.js";
import { defineConfig } from "eslint/config";
import globals from "globals";
import js from "@eslint/js";
import svelte from "eslint-plugin-svelte";

export default defineConfig(
  {
    ignores: ["build/", ".svelte-kit/", "node_modules/", "storybook-static/"],
  },
  js.configs.recommended,
  ...svelte.configs.recommended,
  ...svelte.configs.prettier,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    files: ["**/*.svelte", "**/*.svelte.js"],
    languageOptions: {
      parserOptions: {
        svelteConfig,
      },
    },
  },
);
