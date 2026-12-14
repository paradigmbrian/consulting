import { BLOG_PATH, BLOG_TITLE, blogPostPath } from "../data/blog";
import {
  activeCampaign,
  blogFor,
  campaigns,
  otherCampaign,
  type Campaign,
} from "../data/campaign";
import { buildProject, check, retainer, session, sprint, usd } from "../data/offers";
import { publishedServices, servicePath } from "../data/services";
import { SCORECARD_DESCRIPTION, SCORECARD_PATH, SCORECARD_TITLE } from "../data/scorecard";
import { SITE_NAME } from "../data/site";
import { smallBusiness } from "../data/smallBusiness";
import { smbOffers, teamSession } from "../data/smbOffers";
import { featuredWorkflows } from "../data/workflows";
import { workflowDemoPath, workflowPath } from "../data/workflowPaths";
import { publishedPosts } from "./blog/posts";
import { absoluteUrl } from "./seo";

const link = (name: string, path: string, note: string): string =>
  `- [${name}](${absoluteUrl(path)}): ${note}`;

const section = (heading: string, lines: string[]): string =>
  [`## ${heading}`, "", ...lines].join("\n");

/** The small business campaign: its home, three offers, their prices, the use cases and demos. */
const smbSections = (): string[] => [
  section("Small business services", [
    link(smallBusiness.name, smallBusiness.path, `${smallBusiness.eyebrow}. ${smallBusiness.line}`),
    ...smbOffers.map((o) => link(o.name, o.path, o.line)),
  ]),
  section("Small business pricing", [
    ...smbOffers.map((o) => {
      const price =
        o.priceUnit === "/month"
          ? `${usd(o.price)} per month`
          : [usd(o.price), o.priceUnit].filter(Boolean).join(" ");
      return `- ${o.name}: ${price}. ${o.note}`;
    }),
    `- ${teamSession.name}: ${usd(teamSession.price)}, on request, up to 8 people.`,
  ]),
  section(
    "Small business use cases",
    featuredWorkflows().map((w) => link(w.label, workflowPath(w.slug), w.cardSummary)),
  ),
  section(
    "Interactive demos",
    featuredWorkflows().map((w) =>
      link(
        `Demo: ${w.label}`,
        workflowDemoPath(w.slug),
        "A working click-through on a made-up business.",
      ),
    ),
  ),
];

/** The startup campaign: its two service pages, the offer ladder and the scorecard. */
const startupSections = (): string[] => [
  section(
    "Startup services",
    publishedServices.map((s) => link(s.name, servicePath(s.slug), `${s.eyebrow}. ${s.line}`)),
  ),
  section("Startup pricing", [
    `- ${check.name}: ${usd(check.price)} fixed fee, one week. ${check.creditNote}`,
    `- ${sprint.name}: ${usd(sprint.price)} fixed fee. ${sprint.guarantee}`,
    ...retainer.tiers.map((t) => `- ${retainer.name}, ${t.name}: ${usd(t.monthlyPrice)} per month.`),
    `- ${buildProject.name}: from ${usd(buildProject.fromPrice)}. ${buildProject.audience}`,
    `- ${session.name}: ${usd(session.price)}, with a written summary.`,
  ]),
  section("Free scorecard", [link(SCORECARD_TITLE, SCORECARD_PATH, SCORECARD_DESCRIPTION)]),
];

const campaignSections: Record<Campaign, () => string[]> = {
  smb: smbSections,
  startup: startupSections,
};

/**
 * https://llmstxt.org: a plain-markdown map of the site for language models.
 * Both campaigns are always listed. The active one (data/campaign.ts) gives
 * the summary line and goes first; the argument exists so a test can check both.
 */
export function buildLlmsTxt(active: Campaign = activeCampaign): string {
  const posts = publishedPosts();
  const order: Campaign[] = [active, otherCampaign(active)];
  const sections: string[] = [
    `# ${SITE_NAME}`,
    `> ${campaigns[active].homeDescription}`,
    ...order.flatMap((campaign) => campaignSections[campaign]()),
    // The blog is listed only once it has a published post.
    ...(posts.length > 0
      ? [
          section(BLOG_TITLE, [
            link(BLOG_TITLE, BLOG_PATH, blogFor(active).intro),
            ...posts.map((p) => link(p.title, blogPostPath(p.slug), p.description)),
          ]),
        ]
      : []),
    section(
      "Contact",
      order.map((campaign) => `- [${campaigns[campaign].callLabel}](${campaigns[campaign].callUrl})`),
    ),
  ];
  return `${sections.join("\n\n")}\n`;
}
