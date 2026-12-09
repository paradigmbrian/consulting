import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Post } from "./posts";

/**
 * Mermaid diagrams are drawn to SVG files BEFORE the site builds, by
 * `scripts/blog-prepare.ts` (headless Chromium through Playwright). The files
 * live in content/blog/<slug>/.diagrams/<hash>.svg and are committed, so the
 * Netlify build needs no browser and a visitor never downloads mermaid. The
 * page build only reads them.
 */
export const DIAGRAM_DIR = ".diagrams";

/**
 * The look of every diagram. next/og-style rule: mermaid resolves no CSS
 * variables, so these hex values are a hand copy of src/index.css
 * (--color-text, --color-text-light, --color-border, --color-bg-light,
 * --color-primary, --color-warm). Change a token there and change it here too;
 * any change here re-draws every diagram, because the hash covers this object.
 */
export const MERMAID_CONFIG = {
  startOnLoad: false,
  securityLevel: "strict",
  theme: "base",
  fontFamily: "Inter, 'Inter Fallback', system-ui, sans-serif",
  themeVariables: {
    fontSize: "15px",
    background: "#ffffff",
    primaryColor: "#f4f6fa",
    primaryBorderColor: "#2563eb",
    primaryTextColor: "#0f172a",
    secondaryColor: "#fef1dd",
    secondaryBorderColor: "#f59e0b",
    secondaryTextColor: "#0f172a",
    tertiaryColor: "#ffffff",
    tertiaryBorderColor: "#e3e8ef",
    tertiaryTextColor: "#0f172a",
    lineColor: "#566072",
    textColor: "#0f172a",
    mainBkg: "#f4f6fa",
    nodeBorder: "#2563eb",
    clusterBkg: "#ffffff",
    clusterBorder: "#e3e8ef",
    edgeLabelBackground: "#ffffff",
    actorBkg: "#f4f6fa",
    actorBorder: "#2563eb",
    actorTextColor: "#0f172a",
    actorLineColor: "#566072",
    signalColor: "#566072",
    signalTextColor: "#0f172a",
    labelBoxBkgColor: "#f4f6fa",
    labelBoxBorderColor: "#e3e8ef",
    labelTextColor: "#0f172a",
    loopTextColor: "#0f172a",
    noteBkgColor: "#fef1dd",
    noteBorderColor: "#f59e0b",
    noteTextColor: "#0f172a",
    activationBkgColor: "#e3e8ef",
    activationBorderColor: "#566072",
  },
  flowchart: { useMaxWidth: true, htmlLabels: true, curve: "basis" },
  sequence: { useMaxWidth: true, mirrorActors: false },
} as const;

/** One diagram = its source text + the theme. The same text always gets the same file. */
export const diagramHash = (source: string): string =>
  createHash("sha256")
    .update(JSON.stringify(MERMAID_CONFIG))
    .update(source.trim())
    .digest("hex")
    .slice(0, 16);

export const diagramFile = (postDir: string, source: string): string =>
  join(postDir, DIAGRAM_DIR, `${diagramHash(source)}.svg`);

/** The drawn SVG, or null when `npm run blog:prepare` has not drawn it yet. */
export function readDiagram(postDir: string, source: string): string | null {
  const file = diagramFile(postDir, source);
  return existsSync(file) ? readFileSync(file, "utf8") : null;
}

/**
 * ```mermaid stack title="…"
 * `stack` on a left-to-right flowchart adds a second drawing, top to bottom,
 * that the page shows on a narrow screen instead of a sideways scroll.
 */
export const wantsStack = (meta: string): boolean =>
  // Quoted text is dropped first, so the word "stack" in a title is not the option.
  /(^|\s)stack(\s|$)/.test(meta.replace(/"[^"]*"/g, ""));

/** The top-to-bottom version of a left-to-right flowchart, or null for any other diagram. */
export function stackedSource(source: string): string | null {
  const stacked = source.trim().replace(/^(flowchart|graph)[ \t]+(LR|RL)\b/, "$1 TB");
  return stacked === source.trim() ? null : stacked;
}

/** Every drawing a post needs: each ```mermaid block, plus its stacked version when asked for. */
export function mermaidBlocks(body: string): string[] {
  return [...body.matchAll(/^```mermaid([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm)].flatMap((m) => {
    const source = m[2].trim();
    const stacked = wantsStack(m[1]) ? stackedSource(source) : null;
    return stacked ? [source, stacked] : [source];
  });
}

export const postDiagrams = (post: Post): string[] => mermaidBlocks(post.body);
