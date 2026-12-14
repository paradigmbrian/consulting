/**
 * The startup offer ladder — SOURCE OF TRUTH for every price, capacity figure
 * and Stripe payment link on the site. Prices and links: Brian, 5 Dec 2026
 * (vault doc Consulting/marketing/offers-and-pricing.md).
 * Change a number here and every page, the JSON-LD and llms.txt follow.
 *
 * Scarcity must stay true: the capacity below is a real limit.
 *
 * These are the STARTUP campaign's offers. The small business offers (Lead
 * Leak Check, Lead Catch Setup, Watch Plan) are in smbOffers.ts.
 */
import { CALENDLY_URL } from "./site";

export const usd = (amount: number): string => `$${amount.toLocaleString("en-US")}`;

/** How much work Brian takes on at once (about 10 hours a week). */
export const CAPACITY = { retainers: 3, sprints: 1 } as const;

/**
 * THE LEAD PLUS SWITCH. Lead Plus takes one client at a time.
 * Set this to `false` when that client signs: the Lead Plus card then shows
 * "Currently booked" and its button becomes "Join the waitlist" (the free
 * 20-minute call). Set it back to `true` when the place is free again.
 */
export const leadPlusAvailable: boolean = true;

export interface Deliverable {
  title: string;
  detail: string;
}

const sprintDeliverables: Deliverable[] = [
  {
    title: "Kickoff call (60 minutes)",
    detail:
      "Your goals, the AI tools you use now, what you spend, and what the board is asking for.",
  },
  {
    title: "AI usage and spend review",
    detail: "What you use, what it costs, and what it returns.",
  },
  {
    title: "Ranked roadmap",
    detail:
      "3 to 5 AI opportunities, scored by value, cost and effort, with a recommended first build.",
  },
  {
    title: "Production readiness check",
    detail:
      "The observability, telemetry and alerting you need before your AI features scale.",
  },
  {
    title: "Board-ready one-pager",
    detail: "A single page you can share with investors.",
  },
  {
    title: "Walkthrough call (60 minutes)",
    detail: "I walk you and your CTO through the findings and the plan.",
  },
];

export const sprint = {
  name: "14-Day AI Strategy Sprint",
  days: 14,
  price: 4500,
  /** The cost-versus-value line: the Sprint page's headline. */
  headline:
    "Know what your AI costs per customer, whether it's working, and what to build next.",
  /** One line of proof. The figure is the case study's (startup/CaseStudy.tsx). */
  proof:
    "On a recent build, tracking every AI call found a caching change that cut cost per question by 76%.",
  deliverables: sprintDeliverables,
  /** Days after the walkthrough call in which the client can ask for the refund. */
  guaranteeWindowDays: 7,
  guarantee:
    "If you don't think the roadmap is worth more than you paid, you get a full refund. Ask in writing within 7 days after the walkthrough call.",
  /** Days after the Sprint in which the fee still counts toward the retainer. */
  creditWindowDays: 30,
  /** What the Sprint fee takes off the first retainer month (Brian, 7 Dec 2026). */
  retainerCredit: 3000,
  checkoutUrl: "https://buy.stripe.com/9B6cN41VB4BI3db3Xrbsc05",
  ctaLabel: "Pay & start the Sprint ($4,500)",
};

/** The step between the free call and the Sprint. */
export const check = {
  name: "AI Cost and Observability Check",
  shortName: "Cost and Observability Check",
  price: 2000,
  line: "One week. Find out what your AI costs per feature and per customer, and whether you can see what it's doing in production.",
  bullets: [
    "Read-only look at your AI bills and logs",
    "Cost per feature and per customer",
    "Gaps in production visibility (failures, slow answers, quality)",
    "One-page summary with the 3 fixes that matter most",
    "45-minute walkthrough",
  ],
  /** Days in which the fee still counts toward the Sprint. */
  creditWindowDays: 30,
  creditNote: "Credited toward the Sprint if you start within 30 days.",
  checkoutUrl: "https://buy.stripe.com/7sY4gyas70ls9Bz9hLbsc08",
  ctaLabel: "Pay & start the Check ($2,000)",
};

/** Shown with the Sprint, for a buyer who did the Check first. */
export const checkCredit =
  "Already did the Cost and Observability Check? Its $2,000 is credited toward the Sprint within 30 days.";

/** `true` draws a check mark, `false` draws nothing (not in that tier). */
export type TierCell = string | boolean;

export interface RetainerTier {
  key: "lead" | "plus";
  name: string;
  monthlyPrice: number;
  checkoutUrl: string;
  ctaLabel: string;
}

const lead: RetainerTier = {
  key: "lead",
  name: "Lead",
  monthlyPrice: 3000,
  checkoutUrl: "https://buy.stripe.com/00wbJ02ZFfgm153dy1bsc02",
  ctaLabel: "Pay & start Lead ($3,000/month)",
};

const leadPlus: RetainerTier = {
  key: "plus",
  name: "Lead Plus",
  monthlyPrice: 5000,
  checkoutUrl: "https://buy.stripe.com/cNi5kCas7c4a3db79Dbsc07",
  ctaLabel: "Pay & start Lead Plus ($5,000/month)",
};

export const retainer = {
  name: "Fractional AI Lead",
  /** The lower tier's price: the "from" price, and the JSON-LD price. */
  monthlyPrice: lead.monthlyPrice,
  tiers: [lead, leadPlus],
  /** One row for each line of the tier table. Wording: Brian, 5 Dec 2026. */
  rows: [
    { label: "Strategy calls", lead: "2 a month, 60 min", plus: "Weekly, 45 to 60 min" },
    {
      label: "Async on Slack or email",
      lead: "Reply within 1 business day",
      plus: "Same business day",
    },
    { label: "Monthly AI cost and quality summary", lead: true, plus: true },
    {
      label: "Architecture, vendor or design reviews",
      lead: "1 a month",
      plus: "Up to 3 a month",
    },
    { label: "Hiring help", lead: false, plus: true },
    { label: "Board and investor AI prep", lead: false, plus: true },
    { label: "Hours included", lead: "Up to 6", plus: "Up to 12" },
  ] satisfies { label: string; lead: TierCell; plus: TierCell }[],
  notIncluded:
    "Not included: production code, on-call, or managing your team. Builds are quoted separately.",
};

export interface TierCta {
  label: string;
  href: string;
  /** A Stripe payment link (same tab) or the free call (new tab). */
  kind: "pay" | "call";
  /** The label on the card when the tier takes no new client. */
  flag: string | null;
}

/**
 * What a tier's button does. Lead Plus becomes a waitlist while it is booked;
 * the argument exists so a test can check both states.
 */
export const tierCta = (tier: RetainerTier, plusAvailable: boolean = leadPlusAvailable): TierCta =>
  tier.key === "plus" && !plusAvailable
    ? { label: "Join the waitlist", href: CALENDLY_URL, kind: "call", flag: "Currently booked" }
    : { label: tier.ctaLabel, href: tier.checkoutUrl, kind: "pay", flag: null };

/** Not a "Sprint": that word belongs to the 14-day offer alone. No payment link: it starts with a call. */
export const buildProject = {
  name: "AI Build Project",
  fromPrice: 10000,
  audience: "For Sprint and retainer clients.",
  ctaLabel: "Talk to me first",
};

/** Wording: Brian, 7 Dec 2026. */
export const sprintCredit = `Your Sprint fee takes ${usd(sprint.retainerCredit)} off your first retainer month if you start within ${sprint.creditWindowDays} days.`;

export const session = {
  name: "90-minute AI Strategy Session",
  minutes: 90,
  price: 750,
  /**
   * Buyers pay first, then pick a time on the screen Stripe shows next (Brian,
   * 3 Dec 2026). The label states the price so nobody meets it by surprise.
   */
  checkoutUrl: "https://buy.stripe.com/fZu3cugQv6JQ4hf9hLbsc06",
  ctaLabel: "Pay & book a session ($750)",
  ctaNote: "Pay first, then pick your time on the next screen.",
};
