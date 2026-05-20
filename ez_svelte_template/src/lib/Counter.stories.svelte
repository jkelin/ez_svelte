<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import Counter from "./Counter.svelte";

  const { Story } = defineMeta({
    title: "Example/Counter",
    component: Counter,
  });
</script>

<Story name="Default" />
