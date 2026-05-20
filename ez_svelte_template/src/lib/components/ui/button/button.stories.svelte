<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import { Button } from "./index.js";

  const { Story } = defineMeta({
    title: "UI/Button",
    component: Button,
  });
</script>

<Story name="Default">Default button</Story>

<Story name="Outline" args={{ variant: "outline" }}>Outline button</Story>

<Story name="Secondary" args={{ variant: "secondary" }}>Secondary button</Story>

<Story
  name="Destructive"
  args={{
    variant: "destructive",
    class: "bg-red-700 text-white hover:bg-red-800",
  }}
>
  Delete project
</Story>

<Story name="Link" args={{ variant: "link" }}>Read documentation</Story>

<Story name="Sizes" asChild>
  <div class="flex flex-wrap items-center gap-3">
    <Button size="xs">Extra small</Button>
    <Button size="sm">Small</Button>
    <Button>Default</Button>
    <Button size="lg">Large</Button>
  </div>
</Story>

<Story name="Disabled" args={{ disabled: true }}>Disabled button</Story>
