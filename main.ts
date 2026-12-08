// One-Shot TypeScript Prompt Formula — make.fun entry.
// Running this program writes the prompt formula to /output/entry.txt.
// The formula is the reusable text a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in a single pass.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula itself, one array element per output line. Placeholders in
// {BRACES} are the parameters a developer fills in per project; the two
// variants at the end adapt the same formula to libraries and scripts.
const FORMULA_LINES: string[] = [
  "You are a senior TypeScript engineer. Build {APP} ({PURPOSE}) with {STACK, e.g. Node 20 + strict TS}. Ship it complete and runnable in one pass.",
  "",
  "NON-NEGOTIABLES",
  "1. Strict typing: strict:true; no any, no @ts-ignore, no unchecked non-null assertions; type every public API.",
  "2. Explicit errors: failures return a typed Result or throw one named Error subclass; no silent catches - log context, handle or rethrow.",
  "3. Tests ({TEST RUNNER}): unit-test every public function; one happy-path and one failure-path test per feature.",
  "4. Gate: {BUILD}, {LINT} and {TEST} all pass, zero warnings.",
  "",
  "WORKFLOW - Restate the spec in 5 bullets; flag ambiguity, never guess. Build feature by feature, gate after each. Review the diff against 1-4; fix, re-gate.",
  "PROOF BEFORE \"DONE\" - Paste gate output, test names with pass counts, and one real run of {RUN CMD} with actual output. No proof = not done.",
  "Variants: library -> typed API + .d.ts only, no UI; script -> single file, inline smoke run instead of tests.",
];

export function renderFormula(): string {
  return FORMULA_LINES.join("\n");
}

function main(): void {
  const text = renderFormula();
  // The competition gate accepts UTF-8 text of 1 to 1000 characters.
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`formula is ${text.length} characters, outside 1-1000`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`entry.txt written: ${text.length} characters`);
}

main();
