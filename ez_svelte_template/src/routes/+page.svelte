<script lang="ts">
  import svelteLogo from "../assets/svelte.svg";
  import viteLogo from "../assets/vite.svg";
  import Counter from "../lib/Counter.svelte";
  import { cn } from "../lib/utils";
</script>

<div
  class="mx-auto flex min-h-svh w-full max-w-5xl flex-col border-x border-gray-200 text-center dark:border-gray-800"
>
  <section
    class="flex grow flex-col place-content-center place-items-center gap-6 px-5 py-8"
  >
    <div
      class="flex items-center gap-4 rounded-3xl border border-gray-200 bg-white/70 p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950/70"
      aria-hidden="true"
    >
      <img src={svelteLogo} class="h-16 w-16" alt="" />
      <span class="text-3xl font-medium text-gray-300 dark:text-gray-700"
        >+</span
      >
      <img src={viteLogo} class="h-14 w-auto" alt="" />
    </div>
    <div>
      <h1 class="text-4xl font-medium text-gray-950 dark:text-gray-50">
        SvelteKit on Bun
      </h1>
      <p class="mt-4 text-gray-600 dark:text-gray-400">
        Edit <code
          class="rounded bg-gray-100 px-2 py-1 font-mono text-sm text-gray-950 dark:bg-gray-800 dark:text-gray-50"
          >src/routes/+page.svelte</code
        >
        and save to test
        <code
          class="rounded bg-gray-100 px-2 py-1 font-mono text-sm text-gray-950 dark:bg-gray-800 dark:text-gray-50"
          >HMR</code
        >.
      </p>
    </div>
    <Counter />
  </section>

  <section
    class="flex border-t border-gray-200 text-left max-lg:flex-col max-lg:text-center dark:border-gray-800"
  >
    <div
      class="flex-1 border-r border-gray-200 p-8 max-lg:border-r-0 max-lg:border-b max-lg:p-6 dark:border-gray-800"
    >
      <svg
        class="mb-4 h-[22px] w-[22px]"
        role="presentation"
        aria-hidden="true"
      >
        <use href="/icons.svg#documentation-icon"></use>
      </svg>
      <h2 class="text-xl font-medium text-gray-950 dark:text-gray-50">
        Documentation
      </h2>
      <p class="mt-2 text-gray-600 dark:text-gray-400">
        Build routes, endpoints, and server-rendered pages with SvelteKit.
      </p>
      <ul class="mt-6 flex list-none flex-wrap gap-2 p-0 max-lg:justify-center">
        <li>
          <a
            href="https://svelte.dev/docs/kit"
            target="_blank"
            rel="noreferrer"
            class={cn(
              "flex items-center gap-2 rounded-md bg-gray-100 px-3 py-1.5 text-gray-950 no-underline hover:shadow-md dark:bg-gray-800 dark:text-gray-50",
            )}
          >
            <img class="h-[18px] w-[18px]" src={svelteLogo} alt="" />
            SvelteKit docs
          </a>
        </li>
        <li>
          <a
            href="https://bun.com/docs/guides/ecosystem/sveltekit"
            target="_blank"
            rel="noreferrer"
            class={cn(
              "flex items-center gap-2 rounded-md bg-gray-100 px-3 py-1.5 text-gray-950 no-underline hover:shadow-md dark:bg-gray-800 dark:text-gray-50",
            )}
          >
            <img class="h-[18px]" src={viteLogo} alt="" />
            Bun guide
          </a>
        </li>
      </ul>
    </div>
    <div class="flex-1 p-8 max-lg:p-6">
      <svg
        class="mb-4 h-[22px] w-[22px]"
        role="presentation"
        aria-hidden="true"
      >
        <use href="/icons.svg#social-icon"></use>
      </svg>
      <h2 class="text-xl font-medium text-gray-950 dark:text-gray-50">
        Deploy on Bun
      </h2>
      <p class="mt-2 text-gray-600 dark:text-gray-400">
        Production builds use a standalone Bun server adapter.
      </p>
      <ul class="mt-6 flex list-none flex-wrap gap-2 p-0 max-lg:justify-center">
        <li>
          <a
            href="https://github.com/gornostay25/svelte-adapter-bun"
            target="_blank"
            rel="noreferrer"
            class={cn(
              "flex items-center gap-2 rounded-md bg-gray-100 px-3 py-1.5 text-gray-950 no-underline hover:shadow-md dark:bg-gray-800 dark:text-gray-50",
            )}
          >
            <svg
              class="h-[18px] w-[18px] dark:invert"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#github-icon"></use>
            </svg>
            Adapter
          </a>
        </li>
      </ul>
    </div>
  </section>
</div>
