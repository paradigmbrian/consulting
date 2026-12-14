import BlogIndex from "@/components/blog/BlogIndex";
import { BLOG_INTRO, BLOG_PATH, BLOG_TITLE } from "@/data/blog";
import { blogIndexMetadata } from "@/lib/seo";

export const metadata = blogIndexMetadata({
  title: BLOG_TITLE,
  description: BLOG_INTRO,
  path: BLOG_PATH,
});

export default function Page() {
  return <BlogIndex />;
}
