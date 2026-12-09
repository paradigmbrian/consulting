/**
 * Runs before `next dev` and `next build` (see package.json), and by hand as
 * `npm run blog:prepare`.
 *
 * 1. Copies each visible post's images and files to public/blog/<slug>/.
 * 2. Draws every ```mermaid block that has no SVG yet into
 *    content/blog/<slug>/.diagrams/, and deletes SVGs no block uses any more.
 *    Commit those files: the Netlify build has no browser, so it can only
 *    read them. Chromium starts only when a diagram is missing.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join } from "node:path";
import { copyPostAssets } from "../src/lib/blog/assets";
import {
  DIAGRAM_DIR,
  MERMAID_CONFIG,
  diagramFile,
  diagramHash,
  postDiagrams,
} from "../src/lib/blog/diagrams";
import { allPosts, visiblePosts } from "../src/lib/blog/posts";

const require = createRequire(import.meta.url);

/** Inter, so mermaid measures labels in the font the site draws them in. */
function fontCss(): string {
  const dir = join(dirname(require.resolve("@fontsource/inter/package.json")), "files");
  return [400, 500, 600, 700]
    .map((weight) => {
      const data = readFileSync(join(dir, `inter-latin-${weight}-normal.woff2`)).toString("base64");
      return `@font-face{font-family:Inter;font-weight:${weight};font-style:normal;src:url(data:font/woff2;base64,${data}) format("woff2");}`;
    })
    .join("");
}

async function drawDiagrams(jobs: { file: string; source: string }[]): Promise<void> {
  const { chromium } = await import("@playwright/test");
  let browser;
  try {
    browser = await chromium.launch();
  } catch (error) {
    throw new Error(
      `${jobs.length} mermaid diagram(s) have no SVG file and Chromium could not start to draw them.\n` +
        "Run `npm run blog:prepare` on your own machine (first time: `npx playwright install chromium`),\n" +
        `then commit the new files in content/blog/<slug>/${DIAGRAM_DIR}/.\n\n${String(error)}`,
    );
  }
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await page.setContent(`<!doctype html><html><head><style>${fontCss()}</style></head><body></body></html>`);
    await page.addScriptTag({ path: require.resolve("mermaid/dist/mermaid.min.js") });
    await page.evaluate(async (config) => {
      await Promise.all([400, 500, 600, 700].map((w) => document.fonts.load(`${w} 16px Inter`)));
      // @ts-expect-error mermaid is the global the script tag above defines
      window.mermaid.initialize(config);
    }, MERMAID_CONFIG as unknown as Record<string, unknown>);

    for (const { file, source } of jobs) {
      const id = `mmd-${diagramHash(source)}`;
      let svg: string;
      try {
        svg = await page.evaluate(
          // @ts-expect-error mermaid is the global the script tag above defines
          async ([diagramId, text]) => (await window.mermaid.render(diagramId, text)).svg as string,
          [id, source] as const,
        );
      } catch (error) {
        throw new Error(`mermaid could not draw a diagram for ${file}:\n${source}\n\n${String(error)}`);
      }
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, `${svg}\n`);
      console.log(`blog: drew ${file.replace(`${process.cwd()}/`, "")}`);
    }
  } finally {
    await browser.close();
  }
}

async function main(): Promise<void> {
  const copied = copyPostAssets(visiblePosts());

  // Diagrams are kept for every post, drafts included, so a draft that goes
  // live needs no new file.
  const jobs: { file: string; source: string }[] = [];
  let pruned = 0;
  for (const post of allPosts()) {
    const sources = postDiagrams(post);
    const wanted = new Set(sources.map((s) => basename(diagramFile(post.dir, s))));
    for (const source of sources) {
      const file = diagramFile(post.dir, source);
      if (!existsSync(file) && !jobs.some((j) => j.file === file)) jobs.push({ file, source });
    }
    const dir = join(post.dir, DIAGRAM_DIR);
    if (!existsSync(dir)) continue;
    for (const name of readdirSync(dir)) {
      if (name.endsWith(".svg") && !wanted.has(name)) {
        rmSync(join(dir, name));
        pruned += 1;
      }
    }
  }
  if (jobs.length > 0) await drawDiagrams(jobs);

  console.log(
    `blog: ${visiblePosts().length} post(s), ${copied} file(s) copied, ` +
      `${jobs.length} diagram(s) drawn, ${pruned} removed`,
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
