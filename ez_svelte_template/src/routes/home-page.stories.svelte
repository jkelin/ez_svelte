<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";

  import HomePage from "./+page.svelte";

  const { Story } = defineMeta({
    title: "Pages/Home",
    component: HomePage,
  });
</script>

<Story name="Default" />

<Story
  name="Shows starter content"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { name: "SvelteKit on Bun" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Count is 0" }),
    ).toBeVisible();
  }}
/>
