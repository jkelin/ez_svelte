#!/usr/bin/env bun

import { $ } from "bun";

const skills = [
  "https://github.com/antstanley/shadcn-svelte-skill/tree/main/shadcn-svelte",
  "https://github.com/bighardperson/computer-science-skills-collection/tree/main/skills/lucide-icons",
  "https://github.com/sveltejs/ai-tools/tree/main/plugins/cursor/svelte/skills/svelte-core-bestpractices",
];

for (const skill of skills) {
  await $`bunx skills add ${skill} -a cursor -y`;
}
