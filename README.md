# create-ez_svelte

A SvelteKit template with Bun, Tailwind and Shadcn just the way I like it. Optimized for agentic development.

A [Bun `create` template](https://bun.com/docs/runtime/templating/create) that scaffolds a **SvelteKit + Svelte 5** app with the [Bun SvelteKit guide](https://bun.com/docs/guides/ecosystem/sveltekit), [`svelte-adapter-bun`](https://github.com/gornostay25/svelte-adapter-bun), Storybook, Svelte Check, ESLint, Prettier, and Husky pre-commit formatting.

## Usage

Run `bun create ez_svelte <folder>`:

The generated app includes:

- **SvelteKit**, **Svelte 5**, and **Vite**
- **Bun production adapter** via `svelte-adapter-bun`
- **Storybook for SvelteKit** with Vitest-powered interaction, accessibility, and coverage tests
- **Vitest** unit tests for TypeScript app utilities
- **Tailwind CSS v4** with the [Vite plugin](https://svelte.dev/docs/cli/tailwind) (`@tailwindcss/vite`)
- **clsx** + **tailwind-merge** with a `cn()` helper in `src/lib/utils.ts`
- **Svelte Check** via [`sv check`](https://svelte.dev/docs/cli/sv-check) for Svelte, CSS, accessibility, and TypeScript diagnostics
- **ESLint** with [eslint-plugin-svelte](https://github.com/sveltejs/eslint-plugin-svelte)
- **Prettier** with [prettier-plugin-svelte](https://github.com/sveltejs/prettier-plugin-svelte) and [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss) (class sorting)
- **Husky** + **lint-staged** — Prettier runs on staged files before each commit (commits are not blocked by ESLint)

### Create a new project

```bash
bun create ez_svelte my-app
cd my-app
git init
bun install
bun run dev
```

`bun run dev` starts the SvelteKit dev server and Storybook in parallel. Storybook runs on port `6006` without opening a browser.

Run generated-app tests with:

```bash
bun run check
bun run test:unit
bun run test:browsers
bun run test:storybook
bun run test:coverage
```

### Local development (this repo)

Link the package and create a test app:

```bash
bun install
bun link
bun create ez_svelte my-app
```

Or run the CLI directly:

```bash
bun run index.ts my-app
```

## Development in this repo

| Command    | Description                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------- |
| `bun test` | Unit and integration tests for the create CLI                                                                       |
| `just`     | Full check: tests, scaffold `my-app`, then install/format/lint/test/build the generated SvelteKit and Storybook app |

The [`justfile`](justfile) default recipe runs `bun test`, then `bun create ez_svelte my-app`, then CI-style checks in `my-app`.

### Project layout

```
create-ez_svelte/
├── index.ts              # CLI entry (bun create ez_svelte)
├── index.test.ts         # Tests
├── ez_svelte_template/   # Copied into new projects
├── justfile              # End-to-end verification
└── package.json
```

## Publishing

The package name is `create-ez_svelte` (Bun resolves `bun create ez_svelte` from npm). Published files are listed in `package.json` `files`: `index.ts` and `ez_svelte_template`.

## License

Private template — adjust as needed for your use.
