<script>
  import svelteLogo from "./assets/svelte.svg";
  import viteLogo from "./assets/vite.svg";
  import heroImg from "./assets/hero.png";
  import Counter from "./lib/Counter.svelte";
  import { cn } from "./lib/utils.js";
</script>

<div
  class="mx-auto flex min-h-svh w-full max-w-5xl flex-col border-x border-gray-200 text-center dark:border-gray-800"
>
  <section
    class="flex grow flex-col place-content-center place-items-center gap-6 px-5 py-8"
  >
    <div class="relative">
      <img
        src={heroImg}
        class="relative z-0 mx-auto w-[170px]"
        width="170"
        height="179"
        alt=""
      />
      <img
        src={svelteLogo}
        class="absolute inset-x-0 top-[34px] z-[1] mx-auto h-7 transform-[perspective(2000px)_rotateZ(300deg)_rotateX(44deg)_rotateY(39deg)_scale(1.4)]"
        alt="Svelte logo"
      />
      <img
        src={viteLogo}
        class="absolute inset-x-0 top-[107px] z-0 mx-auto h-[26px] w-auto transform-[perspective(2000px)_rotateZ(300deg)_rotateX(40deg)_rotateY(39deg)_scale(0.8)]"
        alt="Vite logo"
      />
    </div>
    <div>
      <h1 class="text-4xl font-medium text-gray-950 dark:text-gray-50">
        Get started
      </h1>
      <p class="mt-4 text-gray-600 dark:text-gray-400">
        Edit <code
          class="rounded bg-gray-100 px-2 py-1 font-mono text-sm text-gray-950 dark:bg-gray-800 dark:text-gray-50"
          >src/App.svelte</code
        >
        and save to test
        <code
          class="rounded bg-gray-100 px-2 py-1 font-mono text-sm text-gray-950 dark:bg-gray-800 dark:text-gray-50"
          >HMR</code
        >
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
        Your questions, answered
      </p>
      <ul class="mt-6 flex list-none flex-wrap gap-2 p-0 max-lg:justify-center">
        <li>
          <a
            href="https://vite.dev/"
            target="_blank"
            rel="noreferrer"
            class={cn(
              "flex items-center gap-2 rounded-md bg-gray-100 px-3 py-1.5 text-gray-950 no-underline hover:shadow-md dark:bg-gray-800 dark:text-gray-50",
            )}
          >
            <img class="h-[18px]" src={viteLogo} alt="" />
            Explore Vite
          </a>
        </li>
        <li>
          <a
            href="https://svelte.dev/"
            target="_blank"
            rel="noreferrer"
            class={cn(
              "flex items-center gap-2 rounded-md bg-gray-100 px-3 py-1.5 text-gray-950 no-underline hover:shadow-md dark:bg-gray-800 dark:text-gray-50",
            )}
          >
            <img class="h-[18px] w-[18px]" src={svelteLogo} alt="" />
            Learn more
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
        Connect with us
      </h2>
      <p class="mt-2 text-gray-600 dark:text-gray-400">
        Join the Vite community
      </p>
      <ul class="mt-6 flex list-none flex-wrap gap-2 p-0 max-lg:justify-center">
        <li>
          <a
            href="https://github.com/vitejs/vite"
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
            GitHub
          </a>
        </li>
        <li>
          <a
            href="https://chat.vite.dev/"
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
              <use href="/icons.svg#discord-icon"></use>
            </svg>
            Discord
          </a>
        </li>
        <li>
          <a
            href="https://x.com/vite_js"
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
              <use href="/icons.svg#x-icon"></use>
            </svg>
            X.com
          </a>
        </li>
        <li>
          <a
            href="https://bsky.app/profile/vite.dev"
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
              <use href="/icons.svg#bluesky-icon"></use>
            </svg>
            Bluesky
          </a>
        </li>
      </ul>
    </div>
  </section>
</div>
