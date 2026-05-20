<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";

  import Counter from "./Counter.svelte";

  const { Story } = defineMeta({
    title: "Example/Counter",
    component: Counter,
  });
</script>

<Story name="Default" />

<Story
  name="Shows the initial count"
  play={async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Count is 0" });

    await expect(button).toBeVisible();
  }}
/>

<Story
  name="Increments after one click"
  play={async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Count is 0" });

    await userEvent.click(button);

    await expect(button).toHaveTextContent("Count is 1");
  }}
/>

<Story
  name="Increments after multiple clicks"
  play={async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Count is 0" });

    await userEvent.click(button);
    await userEvent.click(button);
    await userEvent.click(button);

    await expect(button).toHaveTextContent("Count is 3");
  }}
/>

<Story
  name="Responds to keyboard activation"
  play={async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Count is 0" });

    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    await expect(button).toHaveTextContent("Count is 1");
  }}
/>
