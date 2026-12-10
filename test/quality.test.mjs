import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function read(path) {
  return readFileSync(join(root, path), "utf8");
}

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(join(root, dir))) {
    const rel = join(dir, entry);
    const abs = join(root, rel);
    if (statSync(abs).isDirectory()) {
      out.push(...walk(rel));
    } else {
      out.push(rel);
    }
  }
  return out;
}

function words(text) {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~\-|\[\]()]/g, " ")
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

const docs = walk("docs").filter((f) => extname(f) === ".md");
const htmlFiles = walk("site").filter((f) => extname(f) === ".html");
const siteFiles = walk("site");

test("idea.md has the required labels and a BUILD verdict", () => {
  const idea = read("idea.md");
  for (const label of ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"]) {
    assert.match(idea, new RegExp(`^${label} .+`, "m"), `missing specific ${label} line`);
  }
  assert.match(idea, /^VERDICT: BUILD$/m);
});

test("README has a Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m);
  assert.match(readme, /python3 -m http\.server 8000/);
  assert.match(readme, /npm test/);
});

test("LICENSE uses the exact required copyright line", () => {
  const license = read("LICENSE");
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"));
  assert.match(license, /^MIT License/m);
});

test("README credits Asdale Dynamics, LLC", () => {
  const readme = read("README.md");
  assert.ok(readme.includes("Asdale Dynamics, LLC"));
});

test("the manual has at least 3 real docs and 3000+ words", () => {
  assert.ok(docs.length >= 3, `only ${docs.length} docs`);
  const total = docs.reduce((sum, f) => sum + words(read(f)), 0);
  assert.ok(total >= 3000, `only ${total} words`);
  const substantial = docs.filter((f) => words(read(f)) >= 300);
  assert.ok(substantial.length >= 3, `only ${substantial.length} substantial docs`);
});

test("all local Markdown links resolve", () => {
  const failures = [];
  for (const file of ["README.md", ...docs]) {
    const text = read(file);
    const links = [...text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]);
    for (const raw of links) {
      const target = raw.split("#")[0].trim();
      if (!target || /^(https?:|mailto:|tel:)/i.test(target)) continue;
      const resolved = resolve(root, dirname(file), target);
      if (!existsSync(resolved)) failures.push(`${file} -> ${raw}`);
    }
  }
  assert.deepEqual(failures, []);
});

test("static site exists with print-ready tools", () => {
  assert.ok(htmlFiles.length >= 4, `only ${htmlFiles.length} HTML pages`);
  for (const page of [
    "site/index.html",
    "site/printable-fuel-log.html",
    "site/printable-maintenance-log.html",
    "site/quarterly-checklist.html",
    "site/scam-drills.html",
    "site/style.css"
  ]) {
    assert.ok(existsSync(join(root, page)), `missing ${page}`);
  }
});

test("all local site hrefs and srcs resolve", () => {
  const failures = [];
  for (const file of htmlFiles) {
    const text = read(file);
    const links = [...text.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    for (const raw of links) {
      if (!raw || /^(https?:|\/\/|mailto:|tel:|data:|#)/i.test(raw)) continue;
      const target = raw.split("#")[0];
      if (!target) continue;
      const resolved = resolve(root, dirname(file), target);
      if (!existsSync(resolved)) failures.push(`${file} -> ${raw}`);
    }
  }
  assert.deepEqual(failures, []);
});

test("no TODO, stub, or placeholder content in published files", () => {
  const files = ["README.md", ...docs, ...siteFiles];
  const banned = [/\bTODO\b/i, /\bTBD\b/i, /\bFIXME\b/i, /lorem ipsum/i, /coming soon/i, /placeholder/i];
  const hits = [];
  for (const file of files) {
    if (extname(file) === ".css") continue;
    const text = read(file);
    for (const pattern of banned) {
      if (pattern.test(text)) hits.push(`${file}: ${pattern}`);
    }
  }
  assert.deepEqual(hits, []);
});

test("no .github workflows are present", () => {
  assert.equal(existsSync(join(root, ".github/workflows")), false);
});
