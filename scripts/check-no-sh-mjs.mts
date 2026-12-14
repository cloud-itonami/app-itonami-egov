// Enforce zero .sh and zero .mjs files in the repository (AWAI-4437 / ADR standing rule).
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPTS_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(SCRIPTS_DIR, "..");

const files = execFileSync(
  "git",
  ["-C", REPO_ROOT, "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
  { encoding: "utf8" },
)
  .split("\0")
  .filter(Boolean)
  .sort();

const forbidden = files.filter((f) => /\.(sh|mjs)$/i.test(f));

if (forbidden.length > 0) {
  console.error(`[check:no-sh-mjs] FAIL: found ${forbidden.length} forbidden .sh/.mjs file(s):`);
  for (const f of forbidden) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(`[check:no-sh-mjs] PASS: checked ${files.length} files, 0 .sh/.mjs files found.`);
