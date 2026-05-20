# Agent instructions

## Testing changes

After modifying this project (CLI, template, or tooling), run the full verification suite from the repository root:

```bash
just
```

This is the canonical way to validate that project creation still works end-to-end.

### What `just` does

1. **`bun test`** — Tests `index.ts` (argument parsing, template copy, `package.json` rename, and `bun create ez_svelte` integration).
2. **`create_my_app`** — Removes `my-app`, runs `bun link`, then `bun create ez_svelte my-app`.
3. **`test_my_app`** — In `my-app`: `bun install`, `bun run format:ci`, `bun run lint:ci`, `bun run build`.

All steps must pass before considering a change complete.

### Faster checks

- CLI/tests only: `just test` or `bun test`
- Regenerate and verify scaffolded app only: `just test_my_app` (depends on `create_my_app`)

## Where to edit

| Change | Location |
|--------|----------|
| Scaffold behavior, CLI args | [`index.ts`](index.ts) |
| Generated app (Svelte, ESLint, Prettier, Husky) | [`ez_svelte_template/`](ez_svelte_template/) |
| End-to-end test recipe | [`justfile`](justfile) |

## Do not

- Skip `just` when claiming the create flow or template is verified
- Commit `my-app/` — it is a disposable test output from `just`
