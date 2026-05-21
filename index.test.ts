import { afterEach, beforeAll, describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import {
  copyTemplate,
  deriveExecutableName,
  derivePackageName,
  initializeProject,
  parseFolderArg,
  TEMPLATE_DIR,
} from "./index.ts";

const PACKAGE_ROOT = import.meta.dir;
const INDEX_PATH = join(PACKAGE_ROOT, "index.ts");

const tempDirs: string[] = [];

async function makeTempParent(prefix: string): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(async () => {
  await Promise.all(
    tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

describe("parseFolderArg", () => {
  test("returns the single positional folder argument", () => {
    expect(parseFolderArg(["bun", INDEX_PATH, "my-app"])).toBe("my-app");
  });

  test("throws when folder argument is missing", () => {
    expect(() => parseFolderArg(["bun", INDEX_PATH])).toThrow(/Usage:/);
  });

  test("throws when more than one positional is provided", () => {
    expect(() => parseFolderArg(["bun", INDEX_PATH, "a", "b"])).toThrow(
      /Usage:/,
    );
  });
});

describe("derivePackageName", () => {
  test("uses the destination folder basename", () => {
    expect(derivePackageName("nested/my-app")).toBe("my-app");
    expect(derivePackageName(join("C:", "projects", "demo"))).toBe("demo");
  });
});

describe("deriveExecutableName", () => {
  test("sanitizes package names for executable filenames", () => {
    expect(deriveExecutableName("my-app")).toBe("my-app");
    expect(deriveExecutableName("My App")).toBe("my-app");
    expect(deriveExecutableName("---")).toBe("ez-svelte-app");
  });
});

describe("initializeProject", () => {
  test("copies template files and rewrites package.json name", async () => {
    const parent = await makeTempParent("ez-svelte-unit-");
    const projectDir = join(parent, "unit-test-app");

    const destination = await initializeProject(projectDir);

    expect(destination).toBe(projectDir);
    expect(existsSync(join(projectDir, "src", "routes", "+page.svelte"))).toBe(
      true,
    );
    expect(existsSync(join(projectDir, "src", "app.html"))).toBe(true);
    expect(existsSync(join(projectDir, ".storybook", "main.ts"))).toBe(true);
    expect(existsSync(join(projectDir, "vitest.config.ts"))).toBe(true);
    expect(existsSync(join(projectDir, "vite.config.ts"))).toBe(true);

    const pkg = JSON.parse(
      await readFile(join(projectDir, "package.json"), "utf8"),
    ) as { name: string; "bun-create"?: unknown };

    expect(pkg.name).toBe("unit-test-app");
    expect(pkg["bun-create"]).toBeUndefined();

    const dockerfile = await readFile(
      join(projectDir, "Dockerfile.executable"),
      "utf8",
    );
    expect(dockerfile).toContain("./build/unit-test-app");
    expect(dockerfile).toContain('ENTRYPOINT ["/unit-test-app"]');
    expect(dockerfile).not.toContain("ez-svelte-app");
  });

  test("refuses to initialize into a non-empty directory", async () => {
    const parent = await makeTempParent("ez-svelte-nonempty-");
    const projectDir = join(parent, "existing");
    await initializeProject(projectDir);

    await expect(initializeProject(projectDir)).rejects.toThrow(
      /not empty/,
    );
  });

  test("template directory is present in the package", () => {
    expect(existsSync(TEMPLATE_DIR)).toBe(true);
    expect(existsSync(join(TEMPLATE_DIR, "package.json"))).toBe(true);
  });

  test("template package exposes Svelte Check scripts", async () => {
    const pkg = JSON.parse(
      await readFile(join(TEMPLATE_DIR, "package.json"), "utf8"),
    ) as {
      devDependencies: Record<string, string>;
      scripts: Record<string, string>;
    };

    expect(pkg.devDependencies.sv).toBeDefined();
    expect(pkg.devDependencies["svelte-check"]).toBeDefined();
    expect(pkg.scripts.check).toContain("sv check");
    expect(pkg.scripts["check:ci"]).toContain("--fail-on-warnings");
  });
});

describe("copyTemplate", () => {
  test("skips dependency and generated output directories", async () => {
    const parent = await makeTempParent("ez-svelte-copy-");
    const source = join(parent, "source");
    const destination = join(parent, "destination");

    await mkdir(join(source, "src"), { recursive: true });
    await mkdir(join(source, "node_modules", "pkg"), { recursive: true });
    await mkdir(join(source, ".svelte-kit"), { recursive: true });
    await mkdir(join(source, "build"), { recursive: true });
    await mkdir(join(source, "dist"), { recursive: true });
    await mkdir(join(source, "coverage"), { recursive: true });
    await mkdir(join(source, "storybook-static"), { recursive: true });
    await writeFile(join(source, "src", "app.js"), "export {};\n");
    await writeFile(join(source, "dist", "stale.js"), "export {};\n");

    await copyTemplate(source, destination);

    expect(existsSync(join(destination, "src", "app.js"))).toBe(true);
    expect(existsSync(join(destination, "node_modules"))).toBe(false);
    expect(existsSync(join(destination, ".svelte-kit"))).toBe(false);
    expect(existsSync(join(destination, "build"))).toBe(false);
    expect(existsSync(join(destination, "dist"))).toBe(false);
    expect(existsSync(join(destination, "coverage"))).toBe(false);
    expect(existsSync(join(destination, "storybook-static"))).toBe(false);
  });
});

async function runIndexCli(
  parentDir: string,
  destinationName: string,
): Promise<{ exitCode: number; stderr: string; stdout: string }> {
  const proc = Bun.spawn(["bun", "run", INDEX_PATH, destinationName], {
    cwd: parentDir,
    stdout: "pipe",
    stderr: "pipe",
    env: { ...process.env, NO_COLOR: "1" },
  });

  const [exitCode, stderr, stdout] = await Promise.all([
    proc.exited,
    new Response(proc.stderr).text(),
    new Response(proc.stdout).text(),
  ]);

  return { exitCode, stderr, stdout };
}

describe("CLI entrypoint", () => {
  test("bun run index.ts creates a project with the expected package name", async () => {
    const parent = await makeTempParent("ez-svelte-cli-");
    const destinationName = "cli-test-app";

    const { exitCode, stderr, stdout } = await runIndexCli(
      parent,
      destinationName,
    );

    expect(exitCode).toBe(0);
    expect(stderr).toBe("");
    expect(stdout).toContain("Created project");

    const projectDir = join(parent, destinationName);
    const pkg = JSON.parse(
      await readFile(join(projectDir, "package.json"), "utf8"),
    ) as { name: string };

    expect(pkg.name).toBe(destinationName);
  });
});

/**
 * Exercises the same entrypoint shape as `bun create ez_svelte <folder>` by
 * linking this package globally, then invoking bun create from a temp directory.
 */
describe("bun create integration", () => {
  let linkAvailable = false;

  beforeAll(async () => {
    const linkProc = Bun.spawn(["bun", "link"], {
      cwd: PACKAGE_ROOT,
      stdout: "pipe",
      stderr: "pipe",
    });
    linkAvailable = (await linkProc.exited) === 0;
  });

  test("bun create ez_svelte <folder> scaffolds the template", async () => {
    if (!linkAvailable) {
      throw new Error(
        "bun link failed; cannot run bun create integration test",
      );
    }

    const parent = await makeTempParent("ez-svelte-create-");
    const destinationName = "bun-create-test-app";

    const proc = Bun.spawn(["bun", "create", "ez_svelte", destinationName], {
      cwd: parent,
      stdout: "pipe",
      stderr: "pipe",
      env: { ...process.env, NO_COLOR: "1" },
    });

    const [exitCode, stderr, stdout] = await Promise.all([
      proc.exited,
      new Response(proc.stderr).text(),
      new Response(proc.stdout).text(),
    ]);

    const projectDir = join(parent, destinationName);
    const projectExists = existsSync(projectDir);

    if (exitCode !== 0) {
      console.error("bun create stderr:", stderr);
      console.error("bun create stdout:", stdout);
    }

    expect(exitCode).toBe(0);
    expect(projectExists).toBe(true);
    expect(existsSync(join(projectDir, "src", "routes", "+page.svelte"))).toBe(
      true,
    );
    expect(existsSync(join(projectDir, "svelte.config.js"))).toBe(true);
    expect(existsSync(join(projectDir, "src", "lib", "Counter.stories.svelte"))).toBe(
      true,
    );
    expect(existsSync(join(projectDir, "src", "lib", "utils.test.ts"))).toBe(
      true,
    );

    const pkg = JSON.parse(
      await readFile(join(projectDir, "package.json"), "utf8"),
    ) as { name: string };

    expect(pkg.name).toBe(destinationName);
  }, 60_000);
});
