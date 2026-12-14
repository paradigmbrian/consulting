import { blogFor } from "../../data/campaign";
import { BLOG_AUTHOR_NAME, BLOG_PATH, BLOG_RSS_PATH, BLOG_TITLE, blogPostPath } from "../../data/blog";
import { SITE_SHORT_NAME, SITE_URL } from "../../data/site";
import type { Post } from "./posts";

const escape = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const rfc822 = (day: string): string => new Date(`${day}T00:00:00Z`).toUTCString();

/** RSS 2.0. Each item carries the post's description, not the full text. */
export function buildRss(posts: Post[]): string {
  const items = posts.map((post) => {
    const url = `${SITE_URL}${blogPostPath(post.slug)}`;
    return [
      "    <item>",
      `      <title>${escape(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rfc822(post.date)}</pubDate>`,
      `      <dc:creator>${escape(BLOG_AUTHOR_NAME)}</dc:creator>`,
      `      <description>${escape(post.description)}</description>`,
      "    </item>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${escape(`${SITE_SHORT_NAME} ${BLOG_TITLE}`)}</title>`,
    `    <link>${SITE_URL}${BLOG_PATH}</link>`,
    `    <description>${escape(blogFor().intro)}</description>`,
    "    <language>en-us</language>",
    `    <atom:link href="${SITE_URL}${BLOG_RSS_PATH}" rel="self" type="application/rss+xml" />`,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
