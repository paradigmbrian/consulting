import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostPage from "@/components/blog/PostPage";
import { NO_POSTS_SLUG, getPost, visiblePosts } from "@/lib/blog/posts";
import { postMetadata } from "@/lib/seo";

export const dynamicParams = false;

/**
 * One static page per visible post. Drafts are in this list only outside
 * production. A static export refuses a dynamic route with no pages, so with
 * no visible post the list holds one placeholder: its page is a 404, and
 * scripts/blog-clean.ts deletes it from out/ right after the build.
 */
export function generateStaticParams() {
  const posts = visiblePosts();
  return posts.length > 0 ? posts.map((post) => ({ slug: post.slug })) : [{ slug: NO_POSTS_SLUG }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? postMetadata(post) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return <PostPage post={post} />;
}
