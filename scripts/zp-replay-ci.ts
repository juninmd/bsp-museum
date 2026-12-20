import { spawnSync } from "node:child_process";
import { delimiter, join } from "node:path";

const root = join(import.meta.dir, "..");
const subdir = join(root, "zp-replay");

function git(args: string[]): string {
  const result = spawnSync("git", args, { cwd: root, encoding: "utf8" });
  return result.status === 0 ? result.stdout : "";
}

function changedFiles(): string[] {
  const ranges: string[][] = [];
  if (process.env.GITHUB_BASE_REF) {
    ranges.push(["diff", "--name-only", `origin/${process.env.GITHUB_BASE_REF}...HEAD`]);
  }
  ranges.push(["diff", "--name-only", "HEAD^...HEAD"]);
  ranges.push(["diff", "--name-only", "origin/master...HEAD"]);
  for (const args of ranges) {
    const output = git(args).trim();
    if (output) return output.split(/\r?\n/);
  }
  return [];
}

const triggers = (file: string) =>
  file.startsWith("zp-replay/") ||
  file === "scripts/zp-replay-ci.ts" ||
  file === "bunfig.toml" ||
  file === "package.json";

if (!changedFiles().some(triggers)) {
  console.log("zp-replay: nenhuma mudança em zp-replay/; pulando.");
  process.exit(0);
}

const home = process.env.HOME;
const env: NodeJS.ProcessEnv = {
  ...process.env,
  PATH: [home ? join(home, ".cargo/bin") : "", process.env.PATH ?? ""].filter(Boolean).join(delimiter),
};

const steps: Array<[string, string[]]> = [
  ["bun", ["install", "--frozen-lockfile"]],
  ["bun", ["run", "test"]],
  ["bun", ["run", "build"]],
];

for (const [command, args] of steps) {
  console.log(`$ (cd zp-replay) ${command} ${args.join(" ")}`);
  const result = spawnSync(command, args, { cwd: subdir, env, stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
