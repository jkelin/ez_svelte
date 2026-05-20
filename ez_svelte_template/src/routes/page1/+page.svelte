<script lang="ts">
  import { resolve } from "$app/paths";
</script>

<section
  class="mx-auto flex min-h-[calc(100svh-73px)] w-full max-w-5xl flex-col place-content-center gap-5 border-x border-gray-200 px-5 py-12 text-center dark:border-gray-800"
>
  <p
    class="text-sm font-medium tracking-[0.2em] text-purple-600 uppercase dark:text-purple-300"
  >
    Route example
  </p>
  <h1 class="text-4xl font-medium text-gray-950 dark:text-gray-50">Page 1</h1>
  <p class="mx-auto max-w-2xl text-gray-600 dark:text-gray-400">
    This route lives at <code
      class="rounded bg-gray-100 px-2 py-1 font-mono text-sm text-gray-950 dark:bg-gray-800 dark:text-gray-50"
      >/page1</code
    >
    and demonstrates SvelteKit file-based routing in the generated app.
  </p>
  <div class="mt-2">
    <a
      class="inline-flex rounded-md bg-purple-100 px-4 py-2 font-medium text-purple-700 no-underline hover:bg-purple-200 dark:bg-purple-950/50 dark:text-purple-200 dark:hover:bg-purple-900/60"
      href={resolve("/")}
    >
      Back home
    </a>
  </div>
</section>
