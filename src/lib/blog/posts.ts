import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

/** process.cwd() is the repo root for `next`, `vitest`, `tsx` and Playwright. */
export const BLOG_CONTENT_DIR = join(process.cwd(), "content", "blog");

export interface Post {
  slug: string;
  /** The post's folder: content/blog/<slug>. */
  dir: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  updated?: string;
  draft: boolean;
  tags: string[];
  hero?: string;
  heroAlt?: string;
  /** A social image in the post folder. Without it the generated card is used. */
  image?: string;
  /** An absolute URL. Without it the post's own URL is the canonical. */
  canonical?: string;
  toc: boolean;
  /** The MDX source, without the frontmatter. */
  body: string;
  readingMinutes: number;
}

/** See generateStaticParams in app/(site)/blog/[slug]/page.tsx. Not a valid post slug. */
export const NO_POSTS_SLUG = "_no-posts";

const KNOWN_KEYS = new Set([
  "title",
  "description",
  "date",
  "updated",
  "draft",
  "tags",
  "hero",
  "heroAlt",
  "image",
  "canonical",
  "toc",
]);

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
/**
 * The characters the social-card font holds (see src/app/og/[name]/route.tsx).
 * A title with any other character would show a blank in the card.
 */
const CARD_SAFE = /^[ -~ -ÿ–—‘’“”…]+$/;
const WORDS_PER_MINUTE = 225;

/** YAML reads `2027-01-05` as a Date; a quoted value stays a string. */
const toDay = (value: unknown): string | undefined => {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && value.trim()) return value.trim();
  return undefined;
};

const optionalString = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() ? value.trim() : undefined;

export function readingMinutes(body: string): number {
  const text = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_>`~[\]()|-]/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/**
 * Validate one post. Every problem is collected so a build shows them all;
 * a post with a problem never ships half-right.
 */
export function parsePost(slug: string, dir: string, source: string): Post {
  const where = `content/blog/${slug}/index.mdx`;
  const problems: string[] = [];
  const { data, content } = matter(source);

  if (!SLUG.test(slug)) problems.push(`folder name "${slug}" must be lower-case words joined by hyphens`);
  for (const key of Object.keys(data)) {
    if (!KNOWN_KEYS.has(key)) problems.push(`unknown frontmatter key "${key}"`);
  }

  const title = optionalString(data.title);
  if (!title) problems.push("title is required");
  else if (!CARD_SAFE.test(title)) {
    problems.push("title has a character the social card cannot draw (emoji or a non-Latin letter)");
  }

  const description = optionalString(data.description);
  if (!description) problems.push("description is required");
  else if (description.length < 70 || description.length > 160) {
    problems.push(`description is ${description.length} characters; it must be 70 to 160 (it is the meta description)`);
  }

  const date = toDay(data.date);
  if (!date || !DAY.test(date)) problems.push("date is required, as YYYY-MM-DD");
  const updated = toDay(data.updated);
  if (updated && !DAY.test(updated)) problems.push("updated must be YYYY-MM-DD");
  if (updated && date && updated < date) problems.push("updated is before date");

  if (data.draft !== undefined && typeof data.draft !== "boolean") {
    problems.push("draft must be true or false");
  }
  if (data.toc !== undefined && typeof data.toc !== "boolean") {
    problems.push("toc must be true or false");
  }
  const tags = data.tags ?? [];
  if (!Array.isArray(tags) || tags.some((t) => typeof t !== "string")) {
    problems.push("tags must be a list of words");
  }

  const hero = optionalString(data.hero);
  const heroAlt = optionalString(data.heroAlt);
  if (hero && !heroAlt) problems.push("heroAlt is required when hero is set");
  const image = optionalString(data.image);
  for (const [key, file] of [["hero", hero], ["image", image]] as const) {
    if (file && !existsSync(join(dir, file))) problems.push(`${key} file "${file}" is not in the post folder`);
  }

  const canonical = optionalString(data.canonical);
  if (canonical && !/^https:\/\//.test(canonical)) problems.push("canonical must be a full https:// URL");

  if (/^#\s/m.test(content.replace(/```[\s\S]*?```/g, ""))) {
    problems.push("the body has a `# ` heading; the page already shows the title, so start at `## `");
  }

  if (problems.length > 0) {
    throw new Error(`${where}:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  }

  return {
    slug,
    dir,
    title: title!,
    description: description!,
    date: date!,
    updated,
    // A post is a draft until its frontmatter says otherwise.
    draft: data.draft !== false,
    tags: tags as string[],
    hero,
    heroAlt,
    image,
    canonical,
    toc: data.toc === true,
    body: content,
    readingMinutes: readingMinutes(content),
  };
}

let cache: Post[] | undefined;

/** Every post in content/blog, drafts included, newest first. */
export function allPosts(): Post[] {
  // `next dev` must pick up an edited post; a build reads each post once.
  if (cache && process.env.NODE_ENV !== "development") return cache;
  if (!existsSync(BLOG_CONTENT_DIR)) return [];
  const posts = readdirSync(BLOG_CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .flatMap((entry) => {
      const dir = join(BLOG_CONTENT_DIR, entry.name);
      const file = join(dir, "index.mdx");
      return existsSync(file) ? [parsePost(entry.name, dir, readFileSync(file, "utf8"))] : [];
    })
    .sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
  cache = posts;
  return posts;
}

export const today = (): string => new Date().toISOString().slice(0, 10);

/** Live on the production site: not a draft, and its date has arrived. */
export const isPublished = (post: Post, day: string = today()): boolean =>
  !post.draft && post.date <= day;

/**
 * Drafts and future-dated posts show under `next dev` and in Netlify deploy
 * previews and branch deploys (Netlify sets CONTEXT). A production build, and
 * any build with no CONTEXT (a plain `npm run build`), leaves them out.
 * BLOG_DRAFTS=1 turns them on by hand, for the blog e2e run.
 */
export const showDrafts = (env: NodeJS.ProcessEnv = process.env): boolean =>
  env.NODE_ENV === "development" ||
  env.CONTEXT === "deploy-preview" ||
  env.CONTEXT === "branch-deploy" ||
  env.BLOG_DRAFTS === "1";

export const publishedPosts = (): Post[] => allPosts().filter((p) => isPublished(p));

/** The posts this build makes pages for. */
export const visiblePosts = (): Post[] => (showDrafts() ? allPosts() : publishedPosts());

export const getPost = (slug: string): Post | undefined =>
  visiblePosts().find((p) => p.slug === slug);

/** "2027-01-05" → "January 5, 2027" */
export const formatDay = (day: string): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
