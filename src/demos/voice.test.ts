import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = resolve(__dirname, "../..");
const DIRS = ["src/demos", "src/showcases"];

// Plain UI glyphs, not emoji, even where Unicode classes them as pictographic.
const ALLOWED_SYMBOLS = ["★", "☆", "✓", "✔", "→", "←", "✕", "©", "™", "®"];

const PICTOGRAPHIC = /\p{Extended_Pictographic}/u;

function sourceFiles(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...sourceFiles(path));
    } else if (/\.tsx?$/.test(entry.name) && !entry.name.endsWith(".test.ts")) {
      found.push(path);
    }
  }
  return found.filter((path) => !path.includes("/commercialCleaning/"));
}

/** Removes comments and keeps every line break, so line numbers stay true. */
function stripComments(source: string): string {
  return source
    .replace(/\{?\/\*[\s\S]*?\*\/\}?/g, (block) => block.replace(/[^\n]/g, ""))
    .replace(/(^|[^:])\/\/.*$/gm, "$1");
}

function hasEmoji(line: string): boolean {
  return [...line].some((char) => PICTOGRAPHIC.test(char) && !ALLOWED_SYMBOLS.includes(char));
}

function voiceHits(file: string): string[] {
  const hits: string[] = [];
  stripComments(readFileSync(file, "utf8"))
    .split("\n")
    .forEach((line, index) => {
      if (line.includes("—") || line.includes("10+") || hasEmoji(line)) {
        hits.push(`${relative(ROOT, file)}:${index + 1}: ${line.trim()}`);
      }
    });
  return hits;
}

describe("demo and showcase text follows the house voice", () => {
  it("has no em dash, no '10+' and no emoji outside comments", () => {
    const hits = DIRS.flatMap((dir) => sourceFiles(join(ROOT, dir))).flatMap(voiceHits);
    expect(hits, `\n${hits.join("\n")}\n`).toEqual([]);
  });
});
