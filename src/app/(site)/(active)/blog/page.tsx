import BlogIndex from "@/components/blog/BlogIndex";
import { BLOG_PATH, BLOG_TITLE } from "@/data/blog";
import { blogFor } from "@/data/campaign";
import { blogIndexMetadata } from "@/lib/seo";

/**
 * The blog list. It follows the campaign switch (header, footer, intro); the
 * post pages under (startup)/blog/[slug] stay with the startup campaign.
 */
export const metadata = blogIndexMetadata({
  title: BLOG_TITLE,
  description: blogFor().intro,
  path: BLOG_PATH,
});

export default function Page() {
  return <BlogIndex />;
}
