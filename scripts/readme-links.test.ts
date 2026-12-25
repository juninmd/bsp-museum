import { expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file: string) => readFileSync(resolve(root, file), "utf8");
const readme = read("README.md");
const dev = read("docs/desenvolvimento.md");
const docs = ["README.md", ...readdirSync(resolve(root, "docs")).filter((f) => f.endsWith(".md")).map((f) => `docs/${f}`)];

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

test.each(docs)("every local link and image in %s points to an existing file", (file) => {
  const missing = localTargets(read(file)).filter((target) => !existsSync(resolve(root, dirname(file), target)));
  expect(missing).toEqual([]);
});

test("the development guide documents the real CI triggers for ci.yml", () => {
  const ci = readFileSync(resolve(root, ".github/workflows/ci.yml"), "utf8");
  expect(ci).toMatch(/push:\s*\r?\n\s*branches:\s*\[?master\]?/);
  const row = dev.split(/\r?\n/).find((line) => line.includes("| `ci.yml` (CI) |")) ?? "";
  expect(row).toContain("pull requests e push em `master`");
});

test("every workflow in .github/workflows is documented in the CI gates table", () => {
  const rows = dev.split(/\r?\n/).filter((line) => /^\| `[a-z-]+\.yml` /.test(line));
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
  expect(readme).toContain(`São ${registered} ferramentas`);
  expect(read("docs/funcionalidades.md")).toContain(`Total: ${registered} ferramentas`);
});
