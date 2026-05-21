import { existsSync } from "node:fs";
import { cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";

/** Directory bundled with this package that contains the Svelte starter template. */
export const TEMPLATE_DIR = join(import.meta.dir, "ez_svelte_template");

/** Placeholder in Dockerfile.executable replaced with the project name during init. */
export const EXECUTABLE_NAME_PLACEHOLDER = "ez-svelte-app";

const SKIP_DIR_NAMES = new Set([
  "node_modules",
  ".svelte-kit",
  "build",
  "dist",
  "coverage",
  "storybook-static",
]);

/**
 * Derives the npm package name from the destination folder path.
 * Matches bun create behavior: name becomes basename(destination).
 */
export function derivePackageName(folderPath: string): string {
  return basename(resolve(folderPath));
}

/**
 * Derives a filesystem-safe executable name for Dockerfile.executable.
 * Falls back to the template placeholder when sanitization yields nothing usable.
 */
export function deriveExecutableName(packageName: string): string {
  const sanitized = packageName
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");

  return sanitized || EXECUTABLE_NAME_PLACEHOLDER;
}

/**
 * Parses CLI args using Bun.argv per https://bun.com/docs/guides/process/argv
 */
export function parseFolderArg(argv: string[] = Bun.argv): string {
  const { positionals } = parseArgs({
    args: argv.slice(2),
    strict: true,
    allowPositionals: true,
  });

  if (positionals.length !== 1) {
    throw new Error(
      "Usage: bun create ez_svelte <folder>\n\nExpected exactly one folder name argument.",
    );
  }

  const folder = positionals[0];
  if (!folder || folder.startsWith("-")) {
    throw new Error(
      "Usage: bun create ez_svelte <folder>\n\nExpected a folder name, not a flag.",
    );
  }

  return folder;
}

/** Returns true when the directory does not exist or contains no entries. */
export async function isDirectoryEmpty(dir: string): Promise<boolean> {
  if (!existsSync(dir)) {
    return true;
  }

  const entries = await readdir(dir);
  return entries.length === 0;
}

/** Recursively copies the template tree without dependency or build output. */
export async function copyTemplate(
  sourceDir: string,
  destinationDir: string,
): Promise<void> {
  await cp(sourceDir, destinationDir, {
    recursive: true,
    filter: (source) => {
      const relative = source.slice(sourceDir.length + 1);
      const topLevel = relative.split(/[/\\]/)[0];
      return !topLevel || !SKIP_DIR_NAMES.has(topLevel);
    },
  });
}

/**
 * Updates package.json name in the generated project.
 * Removes bun-create metadata if present, matching bun create conventions.
 */
export async function updatePackageJsonName(
  destinationDir: string,
  packageName: string,
): Promise<void> {
  const packageJsonPath = join(destinationDir, "package.json");
  const raw = await readFile(packageJsonPath, "utf8");
  const pkg = JSON.parse(raw) as Record<string, unknown>;

  delete pkg["bun-create"];
  pkg.name = packageName;

  await writeFile(packageJsonPath, `${JSON.stringify(pkg, null, 2)}\n`, "utf8");
}

/** Rewrites Dockerfile.executable to use the project-specific binary name. */
export async function updateDockerExecutableName(
  destinationDir: string,
  executableName: string,
): Promise<void> {
  const dockerfilePath = join(destinationDir, "Dockerfile.executable");
  if (!existsSync(dockerfilePath)) {
    return;
  }

  const raw = await readFile(dockerfilePath, "utf8");
  await writeFile(
    dockerfilePath,
    raw.replaceAll(EXECUTABLE_NAME_PLACEHOLDER, executableName),
    "utf8",
  );
}

/**
 * Copies ez_svelte_template into folder and rewrites package.json name.
 */
export async function initializeProject(folder: string): Promise<string> {
  const destinationDir = resolve(folder);

  if (!existsSync(TEMPLATE_DIR)) {
    throw new Error(`Template directory not found: ${TEMPLATE_DIR}`);
  }

  if (!(await isDirectoryEmpty(destinationDir))) {
    throw new Error(
      `Destination already exists and is not empty: ${destinationDir}`,
    );
  }

  await mkdir(destinationDir, { recursive: true });
  await copyTemplate(TEMPLATE_DIR, destinationDir);

  const packageName = derivePackageName(destinationDir);
  await updatePackageJsonName(destinationDir, packageName);
  await updateDockerExecutableName(
    destinationDir,
    deriveExecutableName(packageName),
  );

  return destinationDir;
}

export function printNextSteps(folder: string): void {
  console.log(`\nCreated project in ${folder}\n`);
  console.log("Next steps:");
  console.log(`  cd ${folder}`);
  console.log("  git init");
  console.log("  bun install");
  console.log("  bun run dev");
}

export async function runCli(argv: string[] = Bun.argv): Promise<void> {
  const folder = parseFolderArg(argv);
  const destinationDir = await initializeProject(folder);
  printNextSteps(folder);
  return void destinationDir;
}

if (import.meta.main) {
  runCli().catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    process.exit(1);
  });
}
