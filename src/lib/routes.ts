import { BLOG_PATH, blogPostPath } from "../data/blog";
import { STARTUPS_PATH, activeCampaign, type Campaign } from "../data/campaign";
import { publishedServices, servicePath } from "../data/services";
import { SMALL_BUSINESS_PATH } from "../data/smallBusiness";
import { LEAD_CATCH_SETUP_PATH, LEAD_LEAK_CHECK_PATH, WATCH_PLAN_PATH } from "../data/smbOffers";
import { PRIVACY_PATH } from "../data/privacy";
import { SCORECARD_PATH } from "../data/scorecard";
import { TERMS_PATH } from "../data/terms";
import { workflows, type PublishedWorkflow } from "../data/workflows";
import { workflowDemoPath, workflowPath } from "../data/workflowPaths";
import { visiblePosts } from "./blog/posts";
import { homeRouteSeo } from "./seo";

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
  // The small business campaign.
  SMALL_BUSINESS_PATH,
  LEAD_LEAK_CHECK_PATH,
  LEAD_CATCH_SETUP_PATH,
  WATCH_PLAN_PATH,
  ...publishedWorkflows().map((w) => workflowPath(w.slug)),
  // The startup campaign.
  STARTUPS_PATH,
  ...publishedServices.map((s) => servicePath(s.slug)),
  SCORECARD_PATH,
  TERMS_PATH,
  PRIVACY_PATH,
  BLOG_PATH,
  ...blogPostRoutes(),
];

export const demoRoutes = (): string[] =>
  demoWorkflows().map((w) => workflowDemoPath(w.slug));

/** Every URL the build emits. One list for OG cards and tests. */
export const allRoutes = (): string[] => [...pageRoutes(), ...demoRoutes()];

/**
 * What sitemap.xml lists: every route except the two campaign home routes,
 * /small-business and /startups. One of them is a copy of "/" and the other is
 * noindex (see homeRouteSeo).
 */
export const sitemapRoutes = (active: Campaign = activeCampaign): string[] =>
  allRoutes().filter((path) => homeRouteSeo(path, active).inSitemap);
