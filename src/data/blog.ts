/**
 * The blog at /blog. Posts are MDX files in content/blog/<slug>/index.mdx;
 * content/blog/README.md explains how to add one.
 */
export const BLOG_PATH = "/blog";
export const BLOG_TITLE = "Blog";
/** The one-line intro on the list page. It is also the meta description. */
export const BLOG_INTRO =
  "Plain-English notes on AI strategy, AI costs, and seeing inside your AI, for startup founders and CTOs.";
export const BLOG_RSS_PATH = "/blog/rss.xml";

export const blogPostPath = (slug: string): string => `${BLOG_PATH}/${slug}`;

/**
 * The byline. The blog is the one place on the site that names Brian (Brian,
 * 9 Dec 2026): first name only, no job title, no employer, no photo, and never
 * a link to a personal profile. The image beside it is the header's logo mark.
 */
export const BLOG_AUTHOR_LINE = "Brian, Paradigm Shift";
/** The author name in Article JSON-LD and the RSS feed. */
export const BLOG_AUTHOR_NAME = "Brian";

/** The box at the end of every post. Wording is Brian's (9 Dec 2026). */
export const SCORECARD_CTA = {
  heading: "Where does your startup stand?",
  text: "The free Startup AI Scorecard covers strategy, cost and production readiness in 20 yes/no questions. About 5 minutes.",
  button: "Take the free scorecard",
  callLink: "Rather talk it through? Book a free 20-minute call",
} as const;
