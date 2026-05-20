<script lang="ts">
  import { resolve } from "$app/paths";
  import { Toaster } from "$lib/components/ui/sonner/index.js";
  import type { Snippet } from "svelte";
  import "../app.css";

  let { children }: { children: Snippet } = $props();
</script>

<div
  class="min-h-svh bg-white text-gray-950 dark:bg-gray-950 dark:text-gray-50"
>
  <header class="border-b border-gray-200 dark:border-gray-800">
    <nav
      class="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4"
      aria-label="Main navigation"
    >
      <a
        class="text-lg font-semibold text-gray-950 no-underline dark:text-gray-50"
        href={resolve("/")}
      >
        ez_svelte
      </a>
      <div class="flex items-center gap-2">
        <a
          class="rounded-md px-3 py-1.5 text-sm font-medium text-gray-700 no-underline hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-50"
          href={resolve("/")}
        >
          Home
        </a>
        <a
          class="rounded-md px-3 py-1.5 text-sm font-medium text-gray-700 no-underline hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-50"
          href={resolve("/page1")}
        >
          Page 1
        </a>
      </div>
    </nav>
  </header>

  {@render children()}
  <Toaster richColors />
</div>
