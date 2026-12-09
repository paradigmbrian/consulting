import { BLOG_PATH, blogPostPath } from "../data/blog";
import { publishedServices, servicePath } from "../data/services";
import { SMALL_BUSINESS_PATH } from "../data/smallBusiness";
import { PRIVACY_PATH } from "../data/privacy";
import { SCORECARD_PATH } from "../data/scorecard";
import { TERMS_PATH } from "../data/terms";
import { workflows, type PublishedWorkflow } from "../data/workflows";
import { workflowDemoPath, workflowPath } from "../data/workflowPaths";
import { visiblePosts } from "./blog/posts";

export const publishedWorkflows = (): PublishedWorkflow[] =>
  workflows.filter((w): w is PublishedWorkflow => w.published);

export const demoWorkflows = (): PublishedWorkflow[] =>
  publishedWorkflows().filter((w) => w.hasDemo);

/**
 * One page per post this build shows: published posts only in production,
 * drafts too in dev and deploy previews (see lib/blog/posts.ts).
 */
export const blogPostRoutes = (): string[] => visiblePosts().map((p) => blogPostPath(p.slug));

/** Every page inside the site layout. */
export const pageRoutes = (): string[] => [
  "/",
  ...publishedServices.map((s) => servicePath(s.slug)),
  SCORECARD_PATH,
  SMALL_BUSINESS_PATH,
  ...publishedWorkflows().map((w) => workflowPath(w.slug)),
  TERMS_PATH,
  PRIVACY_PATH,
  BLOG_PATH,
  ...blogPostRoutes(),
];

export const demoRoutes = (): string[] =>
  demoWorkflows().map((w) => workflowDemoPath(w.slug));

/** Every indexable URL the build emits. One list for sitemap, OG cards, tests. */
export const allRoutes = (): string[] => [...pageRoutes(), ...demoRoutes()];
