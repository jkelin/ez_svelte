<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import { Input } from "./index.js";

  const { Story } = defineMeta({
    title: "UI/Input",
    component: Input,
  });
</script>

<Story
  name="Text"
  args={{ "aria-label": "Name", placeholder: "Ada Lovelace", value: "" }}
/>

<Story
  name="Email"
  args={{
    "aria-label": "Email",
    type: "email",
    placeholder: "ada@example.com",
    value: "",
  }}
/>

<Story
  name="Invalid"
  args={{
    "aria-label": "Invalid email",
    "aria-invalid": true,
    placeholder: "ada@example.com",
    value: "not-an-email",
  }}
/>

<Story
  name="Disabled"
  args={{
    "aria-label": "Disabled input",
    disabled: true,
    placeholder: "Disabled input",
    value: "",
  }}
/>
