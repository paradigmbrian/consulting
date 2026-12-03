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
 * testimonial.
 */
export const FOUNDING_SLOTS = 3;

/**
 * How many founding spots are still free. The site prints this number.
 * TODO(brian): lower it each time a founding client signs. At 0 every founding
 * line leaves the site by itself, so the claim can never be stale.
 */
export const FOUNDING_SLOTS_OPEN: number = 3;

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
  /** Days after the walkthrough call in which the client can ask for the refund. */
  guaranteeWindowDays: 7,
  guarantee:
    "If you don't think the roadmap is worth more than you paid, you get a full refund. Ask in writing within 7 days after the walkthrough call.",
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

/** Not a "Sprint": that word belongs to the 14-day offer alone. */
export const buildProject = {
  name: "AI Build Project",
  fromPrice: 8000,
};

/**
 * The founding deal as ONE package, worded the same on every page. `null` when
 * no founding spot is open.
 */
export const foundingOffer: { label: string; terms: string } | null =
  FOUNDING_SLOTS_OPEN > 0
    ? {
        label: `${FOUNDING_SLOTS_OPEN} ${FOUNDING_SLOTS_OPEN === 1 ? "spot" : "spots"} open`,
        terms: `The Sprint for ${usd(sprint.foundingPrice)}, then ${retainer.name} at ${usd(retainer.foundingMonthlyPrice)} a month for your first ${retainer.foundingMonths} months, in exchange for a testimonial.`,
      }
    : null;

/** The credit is the fee the client paid, at full or founding price. */
export const sprintCredit = `The Sprint fee you paid counts toward your first retainer month if you continue within ${sprint.creditWindowDays} days.`;

export const session = {
  name: "90-minute AI Strategy Session",
  minutes: 90,
  price: 500,
  /**
   * Buyers pay first, then pick a time on the screen Stripe shows next (Brian,
   * 3 Dec 2026). The label states the price so nobody meets it by surprise.
   */
  checkoutUrl: "https://buy.stripe.com/4gMdR86bR6JQ3db0Lfbsc04",
  ctaLabel: "Pay & book a session ($500)",
  ctaNote: "Pay first, then pick your time on the next screen.",
};

/**
 * One entry for each founding spot, taken spots first. No page uses it now: the
 * ticket's circles were removed on 3 Dec 2026 for one line of text. Kept so the
 * circles can come back without new logic. `open` is clamped, so a wrong count can never draw more
 * spots than exist.
 */
export const foundingSlotStates = (
  open: number = FOUNDING_SLOTS_OPEN,
  total: number = FOUNDING_SLOTS,
): ("taken" | "open")[] => {
  const openCount = Math.min(Math.max(Math.trunc(open), 0), total);
  return Array.from({ length: total }, (_, i) => (i < total - openCount ? "taken" : "open"));
};
