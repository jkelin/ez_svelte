import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { defineConfig, mergeConfig } from "vitest/config";

import viteConfig from "./vite.config.js";

const currentDir = dirname(fileURLToPath(import.meta.url));

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      projects: [
        {
          extends: true,
          test: {
            name: "unit",
            include: ["src/**/*.test.js"],
            environment: "node",
          },
        },
        {
          extends: true,
          plugins: [
            storybookTest({
              configDir: join(currentDir, ".storybook"),
              storybookScript: "bun run dev:storybook",
            }),
          ],
          test: {
            name: "storybook",
            browser: {
              enabled: true,
              api: {
                host: "127.0.0.1",
                port: 51204,
              },
              provider: playwright({}),
              headless: true,
              instances: [{ browser: "chromium" }],
            },
          },
        },
      ],
    },
  }),
);
