import { expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const readme = readFileSync(resolve(root, "README.md"), "utf8");

function localTargets(markdown: string): string[] {
  const targets: string[] = [];
  const pattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (const match of markdown.matchAll(pattern)) {
    const raw = match[1];
    if (!raw || /^(https?:|mailto:|#)/.test(raw)) continue;
    const path = decodeURIComponent(raw.replace(/#.*$/, ""));
    if (path) targets.push(path);
  }
  return targets;
}

test("every local link and image in README.md points to an existing file", () => {
  const missing = localTargets(readme).filter((target) => !existsSync(resolve(root, target)));
  expect(missing).toEqual([]);
});

test("README documents the real CI triggers for ci.yml", () => {
  const ci = readFileSync(resolve(root, ".github/workflows/ci.yml"), "utf8");
  expect(ci).toMatch(/push:\s*\r?\n\s*branches:\s*\[?master\]?/);
  const row = readme.split(/\r?\n/).find((line) => line.includes("| `ci.yml` (CI) |")) ?? "";
  expect(row).toContain("pull requests e push em `master`");
});

test("every workflow in .github/workflows is documented in the CI gates table", () => {
  const rows = readme.split(/\r?\n/).filter((line) => /^\| `[a-z-]+\.yml` /.test(line));
  for (const file of readdirSync(resolve(root, ".github/workflows")).filter((name) => name.endsWith(".yml"))) {
    expect(rows.some((row) => row.startsWith(`| \`${file}\` `))).toBe(true);
  }
});

test("README tool count matches the MCP tool registry", () => {
  let registered = 0;
  for (const file of ["map", "files", "more", "view"]) {
    const source = readFileSync(resolve(root, `src-tauri/src/mcp/tools_${file}.rs`), "utf8");
    registered += (source.match(/tool\(\s*"([a-z_]+)"/g) ?? []).length;
  }
  expect(readme).toContain(`Total: ${registered} ferramentas`);
});
