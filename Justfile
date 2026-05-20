default: test test_my_app

test:
  bun test

create_my_app:
  rm -rf my-app
  bun link
  bun create ez_svelte my-app

[working-directory: "my-app"]
test_my_app: create_my_app
  bun install
  bun format:ci
  bun lint:ci
  bun run build

[working-directory: "my-app"]
run_my_app: create_my_app
  bun install
  bun dev
