"use client";

/**
 * The `next/image` loader for the whole site (next.config.ts `loaderFile`).
 * A static export has no image optimizer of its own. On Netlify the Image CDN
 * resizes and re-encodes at /.netlify/images; netlify.toml switches it on with
 * NEXT_PUBLIC_IMAGE_CDN=netlify. Everywhere else (`next dev`, a local build,
 * Playwright) that route does not exist, so the loader returns the file itself.
 * SVG never reaches this function: next/image serves a ".svg" src untouched.
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (process.env.NEXT_PUBLIC_IMAGE_CDN === "netlify") {
    return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}`;
  }
  // The width is in the URL so each srcset entry is distinct; a static file
  // server ignores the query.
  return `${src}?w=${width}`;
}
