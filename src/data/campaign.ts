/**
 * THE CAMPAIGN SWITCH (Brian, 14 Dec 2026).
 *
 * The site holds two complete campaigns: "smb" (small business: Texas trades
 * contractors) and "startup". Both are always built. `activeCampaign` decides
 * which one owns the front door. To switch, change that one value, open a PR,
 * check the preview, merge.
 *
 * Flipping `activeCampaign` changes exactly this:
 *   1. The page at "/": the small business home or the startup home.
 *   2. The header, footer and call button of the pages that follow the active
 *      campaign: "/", /terms, /privacy and the 404 page.
 *   3. The <title> and meta description of "/", the Organization description
 *      in the JSON-LD of every page, and the social card of "/".
 *   4. Search engines: the active home's own route (/small-business or
 *      /startups) points its canonical at "/"; the inactive home is `noindex`.
 *      Both are left out of sitemap.xml. The other pages of the inactive
 *      campaign (startup: /services/*, /scorecard; small business: the three
 *      offer pages, the use cases and their demos) are `noindex` and out of
 *      the sitemap too. They stay live. The blog, /terms and /privacy are
 *      always indexed. See routeSeo() in lib/seo.ts.
 *   5. llms.txt: the active campaign is listed first.
 *   5b. The blog list page (/blog): its intro, meta description, header,
 *      footer and call button. Post pages stay with the startup campaign.
 *   6. Where a campaign's logo and its home links ("About", "Demos") go: "/"
 *      while it is active, its own route while it is not.
 *
 * It does NOT change: any page's URL, the small business pages (always the
 * small business header) or the startup pages (/startups, /services/*,
 * /scorecard, /blog: always the startup header), Stripe links, Calendly
 * events, prices or copy. Nothing from either campaign is ever deleted.
 */
import { SCORECARD_NAV_LABEL, SCORECARD_PATH } from "./scorecard";
import { publishedServices, servicePath } from "./services";
import {
  CALENDLY_URL,
  CTA_LABEL,
  HOME_DESCRIPTION,
  HOME_TITLE,
  LEAD_CALL_URL,
  SMB_CTA_LABEL,
} from "./site";
import { SMALL_BUSINESS_PATH } from "./smallBusiness";
import { LEAD_CATCH_SETUP_PATH, LEAD_LEAK_CHECK_PATH, WATCH_PLAN_PATH } from "./smbOffers";

export type Campaign = "smb" | "startup";

export interface BlogFraming {
  intro: string;
  emptyLead: string;
  emptyLinkLabel: string;
  emptyHref: string;
}

export const activeCampaign: Campaign = "smb";

export const STARTUPS_PATH = "/startups";

export interface NavItem {
  label: string;
  href: string;
}

export interface CampaignConfig {
  key: Campaign;
  /** The campaign's home under its own URL. It exists whichever campaign is active. */
  homePath: string;
  /** Header links before "About", which navFor() adds. */
  nav: NavItem[];
  /** Footer links before "About": the same pages under their full names. */
  footerNav: NavItem[];
  /** The free call: the header button and every "book a call" button of the campaign. */
  callUrl: string;
  callLabel: string;
  /** The header button's text on a narrow screen. */
  callShortLabel: string;
  footerTagline: string;
  /** The campaign's free scorecard, or null when it has none yet. */
  scorecardPath: string | null;
  scorecardLabel: string | null;
  /** The whole <title> of the home page (no site suffix is added). */
  homeTitle: string;
  homeDescription: string;
  /** The headline on the home page's social card. */
  ogHomeTitle: string;
  /** The small footer link to the other campaign's home. */
  otherCampaignLink: NavItem;
  /** Set to false to hide that footer link. The other home stays live either way. */
  showOtherCampaignLink: boolean;
  /**
   * The framing of the blog LIST page (/blog) while this campaign is active:
   * its intro (also the meta description, the RSS description and the llms.txt
   * line) and the line shown while no post is live. Posts keep their own voice.
   */
  blog: BlogFraming;
}

export const campaigns: Record<Campaign, CampaignConfig> = {
  smb: {
    key: "smb",
    homePath: SMALL_BUSINESS_PATH,
    nav: [
      { label: "Lead Leak Check", href: LEAD_LEAK_CHECK_PATH },
      { label: "Setup", href: LEAD_CATCH_SETUP_PATH },
      { label: "Watch Plan", href: WATCH_PLAN_PATH },
      { label: "Demos", href: `${SMALL_BUSINESS_PATH}#demos` },
    ],
    footerNav: [
      { label: "Lead Leak Check", href: LEAD_LEAK_CHECK_PATH },
      { label: "Lead Catch Setup", href: LEAD_CATCH_SETUP_PATH },
      { label: "Watch Plan", href: WATCH_PLAN_PATH },
      { label: "Demos", href: `${SMALL_BUSINESS_PATH}#demos` },
    ],
    callUrl: LEAD_CALL_URL,
    callLabel: SMB_CTA_LABEL,
    callShortLabel: "Book a call",
    footerTagline: "Lead capture for Texas contractors, from an engineer who ships it.",
    // The small business scorecard comes later: give its path here when it exists.
    scorecardPath: null,
    scorecardLabel: null,
    homeTitle: "Catch the calls and leads you miss · Paradigm Shift",
    homeDescription:
      "We count the calls and leads your business misses, set up a fix on the tools you already use, and watch it so it doesn't quietly break. For Texas contractors.",
    ogHomeTitle: "Catch the calls and leads you miss while you're on a job",
    otherCampaignLink: { label: "For startups", href: STARTUPS_PATH },
    showOtherCampaignLink: true,
    blog: {
      // Brian's wording, 14 Dec 2026.
      intro:
        "Plain-English notes on catching more calls and leads, AI answering that doesn't embarrass you, and what it all costs. For Texas contractors.",
      emptyLead: "Until then, see it work:",
      emptyLinkLabel: "try the two demos",
      emptyHref: `${SMALL_BUSINESS_PATH}#demos`,
    },
  },
  startup: {
    key: "startup",
    homePath: STARTUPS_PATH,
    nav: publishedServices.map((s) => ({ label: s.label, href: servicePath(s.slug) })),
    footerNav: publishedServices.map((s) => ({ label: s.name, href: servicePath(s.slug) })),
    callUrl: CALENDLY_URL,
    callLabel: CTA_LABEL,
    callShortLabel: "Book a call",
    footerTagline: "AI strategy for startups, from an engineer who ships it.",
    scorecardPath: SCORECARD_PATH,
    scorecardLabel: SCORECARD_NAV_LABEL,
    homeTitle: HOME_TITLE,
    homeDescription: HOME_DESCRIPTION,
    ogHomeTitle: "AI strategy for startups, from an engineer who ships it",
    otherCampaignLink: { label: "For small businesses", href: SMALL_BUSINESS_PATH },
    showOtherCampaignLink: true,
    blog: {
      intro:
        "Plain-English notes on AI strategy, AI costs, and seeing inside your AI, for startup founders and CTOs.",
      emptyLead: "Until then, see where your startup stands:",
      emptyLinkLabel: "take the free Startup AI Scorecard",
      emptyHref: SCORECARD_PATH,
    },
  },
};

export const otherCampaign = (campaign: Campaign): Campaign =>
  campaign === "smb" ? "startup" : "smb";

/**
 * Where a campaign's home is right now: "/" while it is the active campaign,
 * its own route while it is not. The `active` argument exists so a test can
 * check both states.
 */
export const campaignHome = (campaign: Campaign, active: Campaign = activeCampaign): string =>
  campaign === active ? "/" : campaigns[campaign].homePath;

/** `/#about` on the active campaign, `/startups#about` (say) on the other. */
export const campaignAnchor = (
  campaign: Campaign,
  id: string,
  active: Campaign = activeCampaign,
): string => {
  const home = campaignHome(campaign, active);
  return `${home}#${id}`;
};

/**
 * A link into a campaign's home (`/small-business#demos`) points at "/" while
 * that campaign is active, so the reader stays on the indexed page.
 */
const onHome = (campaign: Campaign, active: Campaign) => (item: NavItem): NavItem => {
  const own = `${campaigns[campaign].homePath}#`;
  return item.href.startsWith(own)
    ? { ...item, href: campaignAnchor(campaign, item.href.slice(own.length), active) }
    : item;
};

/** The blog list page's framing: the active campaign's, with its home link resolved. */
export const blogFor = (active: Campaign = activeCampaign): BlogFraming => {
  const framing = campaigns[active].blog;
  const link = onHome(active, active)({ label: framing.emptyLinkLabel, href: framing.emptyHref });
  return { ...framing, emptyHref: link.href };
};

/** The header links of a campaign, in order, ending with About. */
export const navFor = (campaign: Campaign, active: Campaign = activeCampaign): NavItem[] => [
  ...campaigns[campaign].nav.map(onHome(campaign, active)),
  { label: "About", href: campaignAnchor(campaign, "about", active) },
];

/**
 * The footer's page links: the campaign's pages, About, and its scorecard when
 * it has one. The footer itself adds the blog, the call, the other campaign
 * and the legal pages.
 */
export const footerLinksFor = (campaign: Campaign, active: Campaign = activeCampaign): NavItem[] => {
  const { footerNav, scorecardPath, scorecardLabel } = campaigns[campaign];
  return [
    ...footerNav.map(onHome(campaign, active)),
    { label: "About", href: campaignAnchor(campaign, "about", active) },
    ...(scorecardPath && scorecardLabel ? [{ label: scorecardLabel, href: scorecardPath }] : []),
  ];
};
