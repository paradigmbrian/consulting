/**
 * The source of this post's graphics. Run from the repo root:
 *
 *   npx tsx content/blog/2027-ai-checklist/_source/render.ts
 *
 * It draws HTML templates in headless Chromium (Playwright) and writes the PNG
 * files one folder up. Change the text or the layout here, run it again, and
 * commit the new PNGs. The `_source` folder is never published.
 *
 * Colours are a hand copy of the tokens in src/index.css; fonts are the site's
 * (Space Grotesk headings, Inter body) from the @fontsource packages.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const require = createRequire(import.meta.url);
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..");

// ---------- The words. Brian's, word for word (handoff, 9 Dec 2026). ----------

const TITLE = "The 2027 AI checklist for founders";
const GROUPS: { name: string; items: string[] }[] = [
  {
    name: "Strategy",
    items: [
      "Write down the 1 to 3 numbers AI should move",
      "Put every AI feature next to one of them",
      "Make one person own AI decisions",
      "Write a one-page AI plan, with a data rule",
    ],
  },
  {
    name: "Cost vs value",
    items: [
      "Know last month's AI spend, all in",
      "Tag every AI call by feature",
      "Do the napkin math on your biggest feature",
      "Set a spend alert",
    ],
  },
  {
    name: "Running AI in production",
    items: [
      "Log every AI call",
      "Build a test set of 20 to 50 real examples",
      "Alert on failures, and have a fallback",
    ],
  },
  { name: "Keeping up", items: ["Make switching models cheap, review monthly"] },
];
/** The three items to start with, shown in the amber accent. */
const START_WITH = new Set([1, 6, 9]);
const BOTTOM_LINE = "Start with 1, 6 and 9.";
const FOOTER = "paradigmshiftdev.io";

const NAPKIN = {
  label: "Example numbers",
  cost: { title: "Cost", lines: ["2 cents a call", "× 30,000 calls a month"], result: "= $600 a month" },
  value: {
    title: "Value",
    pairs: [
      ["Saves each support agent an hour a week?", "Pays for itself."],
      ["Nobody uses the drafts?", "$600 for nothing."],
    ],
  },
};

// ---------- Shared pieces ----------

const font = (pkg: string, family: string, weights: number[]): string => {
  const dir = join(dirname(require.resolve(`${pkg}/package.json`)), "files");
  const name = pkg.split("/")[1];
  return weights
    .map((w) => {
      const data = readFileSync(join(dir, `${name}-latin-${w}-normal.woff2`)).toString("base64");
      return `@font-face{font-family:"${family}";font-weight:${w};src:url(data:font/woff2;base64,${data}) format("woff2");}`;
    })
    .join("");
};

const BASE_CSS = `
${font("@fontsource/inter", "Inter", [400, 500, 600, 700])}
${font("@fontsource/space-grotesk", "Space Grotesk", [600, 700])}
* { margin: 0; padding: 0; box-sizing: border-box; }
:root {
  --ink: #0b1220; --ink-raised: #131c2e; --ink-line: #2b3a5c; --ink-grid: #141d33;
  --on-ink: #e6ebf5; --on-ink-strong: #ffffff; --on-ink-muted: #a3b0c7; --on-ink-label: #8ab4ff;
  --warm: #f59e0b; --warm-ink: #241a02;
  --text: #0f172a; --text-light: #566072; --bg-light: #f4f6fa; --border: #e3e8ef; --primary-dark: #1d4ed8;
}
body { font-family: Inter, sans-serif; -webkit-font-smoothing: antialiased; }
h1, .display { font-family: "Space Grotesk", sans-serif; letter-spacing: -0.02em; }
`;

/** The header's logo mark (react-icons HiLightBulb). */
const MARK = `<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z"/></svg>`;

const page = (css: string, body: string): string =>
  `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}${css}</style></head><body>${body}</body></html>`;

// ---------- The checklist (three layouts from one template) ----------

type Layout = "hero" | "wide" | "portrait";

/** Sizes in px. `columns` is how the four groups are laid out. */
const LAYOUTS: Record<
  Layout,
  { width: number; height?: number; pad: number; title: number; item: number; gap: number; columns: 1 | 2 }
> = {
  hero: { width: 1200, pad: 56, title: 54, item: 25, gap: 20, columns: 2 },
  wide: { width: 1200, height: 630, pad: 36, title: 42, item: 23, gap: 12, columns: 2 },
  portrait: { width: 1080, height: 1350, pad: 52, title: 56, item: 32, gap: 16, columns: 1 },
};

function checklist(layout: Layout): string {
  const L = LAYOUTS[layout];
  let n = 0;
  const group = (g: (typeof GROUPS)[number]) => `
    <section class="group">
      <p class="group-name">${g.name}</p>
      <ol>${g.items
        .map((text) => {
          n += 1;
          return `<li class="${START_WITH.has(n) ? "start" : ""}"><span class="num display">${n}</span><span>${text}</span></li>`;
        })
        .join("")}</ol>
    </section>`;

  // Two columns: Strategy over Running AI in production, Cost vs value over Keeping up.
  // Groups are drawn in reading order (1 to 12) so the numbers come out right.
  const groups = GROUPS.map(group);
  const columns =
    L.columns === 2
      ? `<div class="col">${groups[0]}${groups[2]}</div><div class="col">${groups[1]}${groups[3]}</div>`
      : `<div class="col">${groups.join("")}</div>`;

  const css = `
    body { width: ${L.width}px; ${L.height ? `height: ${L.height}px;` : ""} }
    .card {
      width: ${L.width}px; ${L.height ? `height: ${L.height}px;` : ""}
      padding: ${L.pad}px; display: flex; flex-direction: column; gap: ${L.gap * 1.4}px;
      color: var(--on-ink); background-color: var(--ink);
      background-image: linear-gradient(var(--ink-grid) 1px, transparent 1px), linear-gradient(90deg, var(--ink-grid) 1px, transparent 1px);
      background-size: 56px 56px;
    }
    h1 { font-size: ${L.title}px; line-height: 1.08; font-weight: 700; color: var(--on-ink-strong); }
    .cols { display: flex; gap: ${L.gap}px; flex: 1; }
    .col { flex: 1; display: flex; flex-direction: column; gap: ${L.gap}px; min-width: 0; }
    .group { background: var(--ink-raised); border: 1px solid var(--ink-line); border-radius: 16px; padding: ${L.item * 0.8}px ${L.item}px; }
    .col .group:last-child { flex: 1; }
    .group-name { font-size: ${L.item * 0.62}px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--on-ink-label); margin-bottom: ${L.item * 0.5}px; }
    ol { list-style: none; display: flex; flex-direction: column; gap: ${L.item * 0.46}px; }
    li { display: flex; align-items: flex-start; gap: ${L.item * 0.6}px; font-size: ${L.item}px; line-height: 1.3; font-weight: 500; }
    .num {
      flex: 0 0 auto; width: ${L.item * 1.3}px; height: ${L.item * 1.3}px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: ${L.item * 0.68}px; font-weight: 700; color: var(--on-ink); border: 1.5px solid var(--ink-line);
    }
    li.start { color: var(--on-ink-strong); font-weight: 700; }
    li.start .num { background: var(--warm); border-color: var(--warm); color: var(--warm-ink); }
    .foot { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
    .bottom { background: var(--warm); color: var(--warm-ink); font-weight: 700; font-size: ${L.item * 1.05}px; padding: ${L.item * 0.42}px ${L.item * 0.9}px; border-radius: 10px; }
    .brand { display: flex; align-items: center; gap: ${L.item * 0.45}px; font-size: ${L.item * 0.9}px; font-weight: 700; color: var(--on-ink-strong); }
    .brand svg { width: ${L.item * 1.25}px; height: ${L.item * 1.25}px; color: var(--warm); }
  `;
  return page(
    css,
    `<div class="card">
      <h1>${TITLE}</h1>
      <div class="cols">${columns}</div>
      <div class="foot">
        <p class="bottom display">${BOTTOM_LINE}</p>
        <p class="brand display">${MARK}${FOOTER}</p>
      </div>
    </div>`,
  );
}

// ---------- The napkin math ----------

function napkin(): string {
  const css = `
    body { width: 1200px; }
    .card { width: 1200px; padding: 44px; background: var(--bg-light); display: flex; flex-direction: column; gap: 28px; }
    .label { align-self: flex-start; background: var(--text); color: #fff; font-size: 24px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; padding: 10px 18px; border-radius: 8px; }
    .boxes { display: flex; gap: 28px; }
    .box { flex: 1; background: #fff; border: 1px solid var(--border); border-radius: 20px; padding: 36px 40px; display: flex; flex-direction: column; gap: 18px; }
    .box-title { font-size: 26px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--primary-dark); }
    .line { font-size: 42px; line-height: 1.25; font-weight: 500; color: var(--text); white-space: nowrap; }
    .result { font-size: 54px; font-weight: 700; color: var(--text); margin-top: 6px; }
    .result mark { background: var(--warm); color: var(--warm-ink); padding: 2px 14px; border-radius: 10px; }
    .pair { display: flex; flex-direction: column; gap: 4px; }
    .pair + .pair { border-top: 1px solid var(--border); padding-top: 18px; }
    .q { font-size: 36px; line-height: 1.25; font-weight: 500; color: var(--text-light); }
    .a { font-size: 42px; line-height: 1.2; font-weight: 700; color: var(--text); }
  `;
  return page(
    css,
    `<div class="card">
      <p class="label">${NAPKIN.label}</p>
      <div class="boxes">
        <div class="box">
          <p class="box-title">${NAPKIN.cost.title}</p>
          ${NAPKIN.cost.lines.map((l) => `<p class="line">${l}</p>`).join("")}
          <p class="result display"><mark>${NAPKIN.cost.result}</mark></p>
        </div>
        <div class="box">
          <p class="box-title">${NAPKIN.value.title}</p>
          ${NAPKIN.value.pairs.map(([q, a]) => `<div class="pair"><p class="q">${q}</p><p class="a display">${a}</p></div>`).join("")}
        </div>
      </div>
    </div>`,
  );
}

// ---------- Draw ----------

const jobs: { file: string; html: string; scale: number }[] = [
  { file: "checklist.png", html: checklist("hero"), scale: 2 },
  { file: "checklist-wide.png", html: checklist("wide"), scale: 1 },
  { file: "checklist-portrait.png", html: checklist("portrait"), scale: 1 },
  { file: "napkin-math.png", html: napkin(), scale: 2 },
];

const browser = await chromium.launch();
try {
  for (const job of jobs) {
    const tab = await browser.newPage({ deviceScaleFactor: job.scale });
    await tab.setContent(job.html);
    await tab.evaluate(() => document.fonts.ready);
    const card = tab.locator(".card");
    // A fixed-size layout must not overflow: the PNG would cut the text off.
    const overflow = await card.evaluate((el) => el.scrollHeight - el.clientHeight);
    if (overflow > 0) throw new Error(`${job.file}: the content is ${overflow}px taller than the card`);
    await card.screenshot({ path: join(OUT, job.file) });
    const box = await card.boundingBox();
    console.log(`${job.file}: ${Math.round(box!.width * job.scale)} x ${Math.round(box!.height * job.scale)}`);
    await tab.close();
  }
} finally {
  await browser.close();
}
