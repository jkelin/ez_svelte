/** @type {import("@storybook/sveltekit").StorybookConfig} */
const config = {
  stories: ["../src/**/*.stories.@(js|svelte)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-svelte-csf"],
  framework: {
    name: "@storybook/sveltekit",
    options: {},
  },
};

export default config;
