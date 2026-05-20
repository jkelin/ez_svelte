<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import { Button } from "$lib/components/ui/button/index.js";
  import { toast } from "svelte-sonner";
  import { Toaster } from "./index.js";

  const { Story } = defineMeta({
    title: "UI/Sonner",
    component: Toaster,
  });
</script>

<Story name="Toast Controls" asChild>
  <div class="flex flex-wrap gap-3">
    <Button onclick={() => toast.success("Project request sent.")}>
      Success toast
    </Button>
    <Button
      variant="outline"
      onclick={() => toast.error("Please fix the highlighted fields.")}
    >
      Error toast
    </Button>
    <Toaster richColors />
  </div>
</Story>
