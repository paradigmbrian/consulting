/**
 * Runs right after `next build`, before the SEO gate. With no visible post the
 * blog's dynamic route builds one placeholder page (a static export refuses a
 * route with none; see app/(site)/blog/[slug]/page.tsx). This deletes it, so
 * the build output has no post page at all.
 */
import { rmSync } from "node:fs";
import { join } from "node:path";
import { NO_POSTS_SLUG } from "../src/lib/blog/posts";

const base = join("out", "blog", NO_POSTS_SLUG);
for (const target of [base, `${base}.html`, `${base}.txt`]) {
  rmSync(target, { recursive: true, force: true });
}
