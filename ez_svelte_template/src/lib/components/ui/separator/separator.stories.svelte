<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import { Separator } from "./index.js";

  const { Story } = defineMeta({
    title: "UI/Separator",
    component: Separator,
  });
</script>

<Story name="Horizontal" asChild>
  <div class="w-full max-w-md space-y-4">
    <div>
      <h3 class="text-sm font-medium">Project details</h3>
      <p class="text-sm text-muted-foreground">
        Separate sections inside cards and forms.
      </p>
    </div>
    <Separator />
    <p class="text-sm">The next section starts after the separator.</p>
  </div>
</Story>

<Story name="Vertical" asChild>
  <div class="flex h-12 items-center gap-4">
    <span class="text-sm">Overview</span>
    <Separator orientation="vertical" />
    <span class="text-sm">Settings</span>
    <Separator orientation="vertical" />
    <span class="text-sm">Billing</span>
  </div>
</Story>
