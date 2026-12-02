/**
 * The startup offer ladder — SOURCE OF TRUTH for every price and capacity
 * figure on the site. Approved in the vault doc
 * Consulting/marketing/ideal-customer-and-offers.md (2 Dec 2026). Change a
 * number here and every page, the JSON-LD and llms.txt follow.
 *
 * Scarcity must stay true: capacity and founding slots below are real limits.
 */

export const usd = (amount: number): string => `$${amount.toLocaleString("en-US")}`;

/** How much work Brian takes on at once (about 10 hours a week). */
export const CAPACITY = { retainers: 3, sprints: 1 } as const;

/**
 * Founding prices go to the first FOUNDING_SLOTS clients, in exchange for a
 * testimonial. TODO(brian): the copy says "the first 3 clients". When all three
 * slots are taken, remove the founding-price copy rather than leave a claim
 * that is no longer true.
 */
export const FOUNDING_SLOTS = 3;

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
  price: 3000,
  foundingPrice: 1500,
  deliverables: sprintDeliverables,
  guarantee:
    "If you don't think the roadmap is worth more than you paid, you get a full refund.",
  /** Days after the Sprint in which the fee still counts toward the retainer. */
  creditWindowDays: 30,
};

const retainerIncludes: Deliverable[] = [
  {
    title: "Monthly strategy call",
    detail:
      "We review what shipped, what changed in AI that matters to you, and what comes next.",
  },
  {
    title: "Async Slack access",
    detail: "Ask the question when you have it. You don't wait for the next meeting.",
  },
  {
    title: "Roadmap and spend reviews",
    detail: "The roadmap stays current, and you can say what your AI spend returns.",
  },
  {
    title: "Architecture reviews",
    detail:
      "I review the design before your team builds it, so the expensive mistakes stay on paper.",
  },
];

export const retainer = {
  name: "Fractional AI Lead",
  monthlyPrice: 3000,
  foundingMonthlyPrice: 2000,
  /** The founding monthly price holds for this many months. */
  foundingMonths: 3,
  includes: retainerIncludes,
};

export const buildSprint = {
  name: "AI Build Sprint",
  fromPrice: 8000,
};

export const session = {
  name: "90-minute AI Strategy Session",
  minutes: 90,
  price: 500,
};
