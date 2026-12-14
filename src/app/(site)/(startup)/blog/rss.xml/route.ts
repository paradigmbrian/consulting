import { visiblePosts } from "@/lib/blog/posts";
import { buildRss } from "@/lib/blog/rss";

export const dynamic = "force-static";

/** out/blog/rss.xml. Production lists published posts only. */
export function GET() {
  return new Response(buildRss(visiblePosts()), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
