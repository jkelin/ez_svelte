<script lang="ts">
  import { cn } from "./utils";

  let count = $state(0);
</script>

<button
  type="button"
  class={cn(
    "rounded-md border-2 border-transparent bg-purple-100 px-2.5 py-1.5 font-mono text-purple-600 hover:border-purple-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 dark:bg-purple-950/40 dark:text-purple-300 dark:hover:border-purple-500 dark:focus-visible:outline-purple-400",
  )}
  onclick={() => count++}
>
  Count is {count}
</button>
