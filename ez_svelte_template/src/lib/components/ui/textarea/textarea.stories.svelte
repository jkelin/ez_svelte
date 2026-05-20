<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import { Textarea } from "./index.js";

  const { Story } = defineMeta({
    title: "UI/Textarea",
    component: Textarea,
  });
</script>

<Story
  name="Default"
  args={{
    "aria-label": "Project message",
    placeholder: "Tell us what you want to build...",
    value: "",
  }}
/>

<Story
  name="With Value"
  args={{
    "aria-label": "Project message with value",
    value: "We need a SvelteKit form with client and server validation.",
  }}
/>

<Story
  name="Invalid"
  args={{
    "aria-label": "Invalid project message",
    "aria-invalid": true,
    placeholder: "Tell us what you want to build...",
    value: "Too short",
  }}
/>

<Story
  name="Disabled"
  args={{
    "aria-label": "Disabled project message",
    disabled: true,
    placeholder: "Disabled textarea",
    value: "",
  }}
/>
