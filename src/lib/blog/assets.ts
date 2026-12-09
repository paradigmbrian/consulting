import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { imageSize } from "image-size";
import { BLOG_CONTENT_DIR, type Post } from "./posts";

/**
 * A post's images and files live beside its index.mdx. Before every build
 * `scripts/blog-prepare.ts` copies them to public/blog/<slug>/ (gitignored),
 * so they are served at /blog/<slug>/<file>.
 */
export const BLOG_PUBLIC_DIR = join(process.cwd(), "public", "blog");

export interface Asset {
  /** Site-root-relative URL: /blog/<slug>/<file> */
  url: string;
  /** Absolute path of the source file. */
  file: string;
}

export interface ImageAsset extends Asset {
  width: number;
  height: number;
}

const isRemote = (src: string): boolean => /^[a-z][a-z0-9+.-]*:|^\/\//i.test(src);

/** "./chart.svg" or "chart.svg" → the file in the post folder. Fails the build when it is missing. */
export function resolveAsset(slug: string, src: string): Asset {
  if (isRemote(src) || src.startsWith("/")) {
    throw new Error(
      `blog/${slug}: "${src}" must be a file in the post folder (a relative path such as "./${src.split("/").pop()}")`,
    );
  }
  const relative = normalize(src).replace(/^(\.\/)+/, "");
  if (relative.startsWith("..")) throw new Error(`blog/${slug}: "${src}" is outside the post folder`);
  const file = join(BLOG_CONTENT_DIR, slug, relative);
  if (!existsSync(file)) throw new Error(`blog/${slug}: file "${src}" is not in the post folder`);

  // `next dev` serves a file added after the server started.
  if (process.env.NODE_ENV === "development") {
    const target = join(BLOG_PUBLIC_DIR, slug, relative);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(file, target);
  }
  return { url: `/blog/${slug}/${relative.split("\\").join("/")}`, file };
}

/** An image with its real size, so the page reserves the space before it loads. */
export function resolveImage(slug: string, src: string): ImageAsset {
  const asset = resolveAsset(slug, src);
  const { width, height } = imageSize(readFileSync(asset.file));
  if (!width || !height) throw new Error(`blog/${slug}: cannot read the size of "${src}"`);
  return { ...asset, width, height };
}

/**
 * Everything in a post folder except the post itself and anything whose name
 * starts with "." or "_": .diagrams (inlined into the page) and _source (the
 * templates the post's graphics are made from). Those are never published.
 */
const assetFiles = (dir: string, prefix = ""): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".") || entry.name.startsWith("_")) return [];
    const relative = join(prefix, entry.name);
    if (entry.isDirectory()) return assetFiles(join(dir, entry.name), relative);
    return /\.mdx?$/.test(entry.name) ? [] : [relative];
  });

/** Rebuild public/blog from the given posts. A post left out leaves no file behind. */
export function copyPostAssets(posts: Post[]): number {
  rmSync(BLOG_PUBLIC_DIR, { recursive: true, force: true });
  let count = 0;
  for (const post of posts) {
    for (const relative of assetFiles(post.dir)) {
      const target = join(BLOG_PUBLIC_DIR, post.slug, relative);
      mkdirSync(dirname(target), { recursive: true });
      cpSync(join(post.dir, relative), target);
      count += 1;
    }
  }
  return count;
}
