<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";

  import PageOne from "./+page.svelte";

  const { Story } = defineMeta({
    title: "Pages/Page 1",
    component: PageOne,
  });
</script>

<Story name="Default" />

<Story
  name="Action-A-Test"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Send request" }));

    await expect(
      canvas.getByText("Enter at least 2 characters."),
    ).toBeVisible();
    await expect(
      canvas.getByText("Enter a valid email address."),
    ).toBeVisible();
    await expect(
      canvas.getByText("Tell us a little more about your project."),
    ).toBeVisible();
  }}
/>

<Story
  name="Server Validation Errors"
  args={{
    form: {
      values: {
        name: "A",
        email: "invalid",
        message: "Short",
      },
      errors: {
        name: ["Enter at least 2 characters."],
        email: ["Enter a valid email address."],
        message: ["Tell us a little more about your project."],
      },
    },
  }}
/>
