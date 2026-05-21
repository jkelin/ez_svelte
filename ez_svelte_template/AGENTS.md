# Agent instructions

This directory is the **generated SvelteKit app template** copied by `bun create ez_svelte`. When editing here, you are changing the scaffold users receive, not the parent `create-ez_svelte` CLI (that lives one level up in the repo root).

## What this project is

A **SvelteKit + Svelte 5** app with Bun runtime, Tailwind CSS v4, shadcn-svelte UI, Storybook with Vitest interaction tests, and production deploy via `svelte-adapter-bun`.

| Layer | Choice |
|-------|--------|
| Framework | SvelteKit 2, Svelte 5 (runes enabled in app code) |
| Runtime / package manager | Bun |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), shadcn-svelte **vega** style, neutral base |
| UI primitives | [bits-ui](https://bits-ui.com/) via shadcn-svelte components in `src/lib/components/ui/` |
| Forms / validation | Zod 4 + SvelteKit form actions (see `src/routes/page1/`) |
| Toasts | `svelte-sonner` (`<Toaster />` in root layout) |
| Production | `svelte-adapter-bun` — standalone Bun server in `build/` |
| Docs / visual tests | Storybook 10 (`@storybook/sveltekit`, CSF in `.svelte` files) |
| Unit tests | Vitest (`src/**/*.test.ts`) |
| Browser tests | Playwright via `@vitest/browser-playwright` (Chromium installed on `prepare`) |

Bundled **skills** live under `.agents/skills/` (locked in `skills-lock.json`): `shadcn-svelte` and `svelte-core-bestpractices`. Update with `bunx skills update`.

## Project layout

```
src/
├── app.css              # Tailwind + shadcn theme tokens
├── app.html / app.d.ts
├── routes/
│   ├── +layout.svelte   # Nav, global Toaster, app.css import
│   ├── +page.svelte     # Home (Counter demo)
│   └── page1/           # Contact form: Zod + server action + shadcn Field
├── lib/
│   ├── utils.ts         # cn(), shadcn helper types
│   ├── Counter.svelte   # Example component + stories
│   └── components/ui/   # shadcn-svelte components (each in its own folder)
public/                  # Static assets (favicon, icons.svg)
.storybook/              # Storybook main + preview
Dockerfile               # Bun runtime image (adapter output)
Dockerfile.executable    # Compiled single binary + scratch (name rewritten by CLI)
```

Path aliases (see `components.json` and `svelte.config.js`): `$lib`, `$lib/components`, `$lib/components/ui`, `$lib/utils`. Import shadcn modules with the `.js` extension (e.g. `$lib/components/ui/button/index.js`).

## Conventions

- **Svelte 5 runes** in application code (`$props`, `$state`, `$derived`). `svelte.config.js` enables runes for app files only; `node_modules` is excluded.
- **Class names**: use `cn()` from `src/lib/utils.ts` (clsx + tailwind-merge).
- **New shadcn components**: `bunx shadcn-svelte@latest add <component>` — config is in `components.json` (registry, vega style, Lucide icons).
- **Routes**: file-based routing under `src/routes/`. Use `$app/paths` `resolve()` for internal links (see `+layout.svelte`).
- **Formatting**: Prettier (Svelte + Tailwind class sorting). **Pre-commit** runs Prettier on staged files via Husky + lint-staged; ESLint is not blocking commits.
- **Typecheck**: `sv check` (Svelte Check CLI), not legacy `svelte-check` alone.

## Forms

When adding or changing a form, follow the **`page1` contact form** pattern (`src/routes/page1/`). Do not invent a separate form stack.

### shadcn-svelte UI (required)

Build forms with **shadcn-svelte** components from `src/lib/components/ui/`, not raw HTML fields or ad-hoc markup.

- **`Field`** is the primary layout primitive — use `Field.Set`, `Field.Legend`, `Field.Description`, `Field.Group`, `Field.Field`, `Field.Label`, and `Field.Error` to structure labels, help text, and validation messages.
- Pair fields with the matching controls already in the template: **`Input`**, **`Textarea`**, **`Button`**, **`Label`**, etc.
- Mark invalid state with `data-invalid` on `Field.Field`, `aria-invalid` on inputs, and show the first Zod error in `Field.Error`.
- Use **`toast`** from `svelte-sonner` for submit success/failure feedback (the root layout already mounts `<Toaster />`).

Add missing shadcn pieces with `bunx shadcn-svelte@latest add <component>` before wiring them into a form.

### Zod validation (required)

Use **Zod** for all form validation. Define rules once in a colocated **`schema.ts`** (or `src/lib/schemas/` when shared across routes).

- Export the schema, inferred value/error types, and empty default values from that module.
- Preprocess `FormData` in the schema when validating server actions (see `contactSchema` in `page1/schema.ts`).
- On the server, parse with `schema.safeParse(formData)` in `+page.server.ts`; return `fail(400, { errors, values })` with `z.flattenError(...).fieldErrors` when invalid.
- On the client, run the **same schema** before submit for immediate feedback; keep server validation as the source of truth.

### Shared schema between client and server (required)

**Import the same Zod schema** in both `+page.svelte` and `+page.server.ts`. Do not duplicate validation rules in the page and the action.

Typical layout for a form route:

```
src/routes/my-form/
├── schema.ts           # Zod schema, types, and empty default values
├── +page.svelte        # shadcn Field + Input/Textarea, client safeParse, use:enhance
├── +page.server.ts     # default action: same schema.safeParse, fail() on errors
└── my-form.stories.svelte   # empty, invalid, and success states
```

Wire submission with SvelteKit **`use:enhance`** and a `SubmitFunction` that calls `update()` after the action returns. Mirror server-returned `errors` / `values` from `$props().form` when the client has not overridden them with local validation state.

Reference implementation: `src/routes/page1/schema.ts`, `+page.server.ts`, and `+page.svelte`.

## Commands

| Command | Purpose |
|---------|---------|
| `bun run dev` | SvelteKit (Vite) + Storybook on port 6006 in parallel |
| `bun run build` | Production SvelteKit build (Bun adapter) |
| `bun run check` / `check:ci` | Svelte/TS/CSS/a11y diagnostics |
| `bun run lint` / `lint:ci` | ESLint |
| `bun run format` / `format:ci` | Prettier |
| `bun run test:unit` | Vitest unit tests (`*.test.ts`) |
| `bun run test:storybook` | Storybook stories in headless Chromium |
| `bun run test:browsers` | Install Playwright Chromium (also runs on `prepare`) |
| `bun run test:coverage` | Vitest coverage for `src/**/*.{svelte,ts}` |
| `bun run verify:ci` | Full CI pipeline: sync, check, format, lint, build, coverage |

Prefer `verify:ci` before claiming a change is complete.

## Storybook coverage

When creating a new component, updating an existing component with new states or edge cases, creating a new page, or updating a page's behavior, add or update Storybook stories for that functionality.

Stories should showcase the user-facing states and include interaction tests for meaningful behavior, especially validation, form submission, navigation, loading, empty, and error states.

### Story patterns

- Colocate stories: `Component.stories.svelte` next to the component, or `route-name.stories.svelte` for pages.
- Use `@storybook/addon-svelte-csf` with `defineMeta` in a `<script module>` block.
- Title convention: `UI/<Component>` for shadcn pieces, `Example/<Name>` for demos, route titles for pages.
- Interaction tests: `play` functions with `canvas`, `userEvent`, and `expect` from `storybook/test` (see `Counter.stories.svelte`).
- Vitest project `storybook` runs these in a real browser; Storybook must be reachable (configured via `vitest.config.ts` + addon-vitest).

## Testing changes

After modifying this template:

1. From the **parent repo** (`create-ez_svelte`), run `just` to scaffold `my-app` and verify install, format, lint, and build.
2. Or, inside this directory after `bun install`: `bun run verify:ci`.

Do not skip verification when changing scaffold behavior, dependencies, or tooling.

## Docker

Two deployment paths for the adapter output:

- **`Dockerfile`** — `oven/bun` image; runs `bun run ./index.js` from `build/`.
- **`Dockerfile.executable`** — compiles a musl binary (`ez-svelte-app` placeholder renamed to the project name by `bun create ez_svelte`); `scratch` image with static `client/` assets.

Runtime env vars (see adapter docs): `HOST`, `PORT`, `ORIGIN`, `BODY_SIZE_LIMIT`, etc. Default port **3000**.

## Where to edit

| Change | Location |
|--------|----------|
| Global layout, nav, toaster | `src/routes/+layout.svelte` |
| Pages / routes | `src/routes/**` |
| Shared components | `src/lib/` |
| shadcn UI primitives | `src/lib/components/ui/` |
| Theme / Tailwind tokens | `src/app.css` |
| shadcn CLI config | `components.json` |
| Adapter / runes | `svelte.config.js` |
| Vite / Tailwind plugin | `vite.config.ts` |
| Storybook | `.storybook/` |
| Vitest / coverage | `vitest.config.ts` |
| ESLint | `eslint.config.ts` |
| Skills lock | `skills-lock.json`, `.agents/skills/` |

## Do not

- Commit `node_modules/`, `.svelte-kit/`, `build/`, `coverage/`, or `storybook-static/`.
- Remove or skip tests; fix failures instead.
- Add Storybook-only behavior that diverges from production without documenting why.
- Use legacy Svelte 4 patterns (`export let`, reactive statements) in new app code — prefer runes.

## Example workflows

**Add a page:** `src/routes/my-page/+page.svelte`, link from `+layout.svelte`, add `my-page.stories.svelte` with key UI states.

**Add a shadcn control:** `bunx shadcn-svelte@latest add dialog`, add `dialog.stories.svelte` under the new `ui/dialog/` folder.

**Add a form route:** see [Forms](#forms) — shadcn `Field` + controls, one shared `schema.ts`, Zod on client and server, `use:enhance`, Storybook states for valid/invalid/submit.
