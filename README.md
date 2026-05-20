# create-ez_svelte

A [Bun `create` template](https://bun.com/docs/runtime/templating/create) that scaffolds a **SvelteKit + Svelte 5** app with the [Bun SvelteKit guide](https://bun.com/docs/guides/ecosystem/sveltekit), [`svelte-adapter-bun`](https://github.com/gornostay25/svelte-adapter-bun), ESLint, Prettier, and Husky pre-commit formatting.

## What it does

Running `bun create ez_svelte <folder>`:

1. Copies [`ez_svelte_template`](ez_svelte_template) into the target folder
2. Sets `package.json` `name` to the folder basename
3. Prints next steps (`git init`, `bun install`, `bun run dev`)

The generated app includes:

- **SvelteKit**, **Svelte 5**, and **Vite**
- **Bun production adapter** via `svelte-adapter-bun`
- **Tailwind CSS v4** with the [Vite plugin](https://svelte.dev/docs/cli/tailwind) (`@tailwindcss/vite`)
- **clsx** + **tailwind-merge** with a `cn()` helper in `src/lib/utils.js`
- **ESLint** with [eslint-plugin-svelte](https://github.com/sveltejs/eslint-plugin-svelte)
- **Prettier** with [prettier-plugin-svelte](https://github.com/sveltejs/prettier-plugin-svelte) and [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss) (class sorting)
- **Husky** + **lint-staged** — Prettier runs on staged files before each commit (commits are not blocked by ESLint)

## Usage

### Create a new project

```bash
bun create ez_svelte my-app
cd my-app
git init
bun install
bun run dev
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

| Command | Description |
|---------|-------------|
| `bun test` | Unit and integration tests for the create CLI |
| `just` | Full check: tests, scaffold `my-app`, then install/format/lint/build the generated SvelteKit app |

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
