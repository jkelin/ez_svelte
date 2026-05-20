default: test test_my_app

test:
  bun test index.test.ts

create_my_app:
  rm -rf my-app
  bun link
  bun create ez_svelte my-app

[working-directory: "my-app"]
test_my_app: create_my_app
  bun install --linker isolated
  bun format:ci
  bun check:ci
  bun lint:ci
  bun run test:browsers
  bun run test:ci
  bun run test:coverage
  bun run build
  bun run build:storybook

[working-directory: "my-app"]
dev: create_my_app
  bun install --linker isolated
  bun dev

[working-directory: "ez_svelte_template"]
template_dev:
  bun install --linker isolated
  bun dev

[working-directory: "ez_svelte_template"]
update_skills:
  bunx .agents/skills/update-skills/scripts/update_skills.ts