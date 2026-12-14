import { BLOG_PATH, BLOG_TITLE, blogPostPath } from "../data/blog";
import { activeCampaign, campaigns } from "../data/campaign";
import { publishedServices, servicePath } from "../data/services";
import { smallBusiness } from "../data/smallBusiness";
import { LEAD_CATCH_SETUP_PATH, LEAD_LEAK_CHECK_PATH, WATCH_PLAN_PATH } from "../data/smbOffers";
import { PRIVACY_PATH, PRIVACY_TITLE } from "../data/privacy";
import { SCORECARD_PATH } from "../data/scorecard";
import { SITE_SHORT_NAME } from "../data/site";
import { TERMS_PATH, TERMS_TITLE } from "../data/terms";
import { workflowDemoPath, workflowPath } from "../data/workflowPaths";
import { visiblePosts } from "./blog/posts";
import { demoWorkflows, publishedWorkflows } from "./routes";
import { ogName } from "./seo";

export interface OgCard {
  name: string; // file name, including ".png"
  eyebrow: string;
  title: string;
  /** Draw the logo mark beside the site name (blog cards). */
  mark?: boolean;
}

const card = (path: string, eyebrow: string, title: string): OgCard => ({
  name: `${ogName(path)}.png`,
  eyebrow,
  title,
});

/** One social card per indexable route. */
export function ogCards(): OgCard[] {
  const automations = smallBusiness.name;
  return [
    // The home card follows the active campaign; each campaign's own route keeps its card.
    card("/", SITE_SHORT_NAME, campaigns[activeCampaign].ogHomeTitle),
    card(campaigns.startup.homePath, SITE_SHORT_NAME, campaigns.startup.ogHomeTitle),
    ...publishedServices.map((s) => card(servicePath(s.slug), s.eyebrow, s.name)),
    card(SCORECARD_PATH, "Free · 5 minutes", "Is your startup's AI helping, or just costing money?"),
    card(smallBusiness.path, "For Texas contractors", campaigns.smb.ogHomeTitle),
    card(LEAD_LEAK_CHECK_PATH, "$495", "Lead Leak Check"),
    card(LEAD_CATCH_SETUP_PATH, "$1,500 fixed", "Lead Catch Setup"),
    card(WATCH_PLAN_PATH, "$297 a month", "Watch Plan"),
    ...publishedWorkflows().map((w) => card(workflowPath(w.slug), automations, w.label)),
    ...demoWorkflows().map((w) => card(workflowDemoPath(w.slug), "Interactive demo", w.label)),
    card(TERMS_PATH, SITE_SHORT_NAME, TERMS_TITLE),
    card(PRIVACY_PATH, SITE_SHORT_NAME, PRIVACY_TITLE),
    { ...card(BLOG_PATH, SITE_SHORT_NAME, "Notes on AI strategy, AI costs and seeing inside your AI"), mark: true },
    ...visiblePosts().map((p) => ({ ...card(blogPostPath(p.slug), BLOG_TITLE, p.title), mark: true })),
  ];
}
