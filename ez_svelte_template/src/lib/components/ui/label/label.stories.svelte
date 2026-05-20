<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import { Input } from "$lib/components/ui/input/index.js";
  import { Label } from "./index.js";

  const { Story } = defineMeta({
    title: "UI/Label",
    component: Label,
  });
</script>

<Story name="Default" for="label-story-email">Email address</Story>

<Story name="With Input" asChild>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="label-story-name">Name</Label>
    <Input id="label-story-name" placeholder="Ada Lovelace" />
  </div>
</Story>

<Story name="Disabled Peer" asChild>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="label-story-disabled">Disabled field</Label>
    <Input id="label-story-disabled" placeholder="Unavailable" disabled />
  </div>
</Story>
