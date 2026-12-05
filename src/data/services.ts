import { retainer, sprint } from "./offers";

export interface Service {
  slug: string;
  label: string; // short label, used in the header
  name: string; // full offer name
  eyebrow: string; // who it is for
  line: string; // one-line pitch
  metaTitle: string; // <title>, before the site suffix
  metaDescription: string; // 70–160 characters
  /** Price in USD, emitted in the Service JSON-LD. The retainer gives its lower tier. */
  price: number;
  /** Set when the price recurs. */
  billing?: "month";
  published: boolean;
}

/**
 * The startup path, in order: the Sprint, then the retainer. The small-business
 * automations are not a service line here; they live in data/smallBusiness.ts.
 */
export const services: Service[] = [
  {
    slug: "ai-strategy-sprint",
    label: "Sprint",
    name: sprint.name,
    eyebrow: "For founders and CTOs",
    line: "Two weeks, one fixed fee. You finish with a ranked AI roadmap, a production readiness check and a one-pager for your board.",
    metaTitle: "14-Day AI Strategy Sprint",
    metaDescription:
      "A fixed-fee 14-day sprint for startups: AI spend review, a ranked roadmap of 3 to 5 opportunities, a production readiness check and a board-ready one-pager.",
    price: sprint.price,
    published: true,
  },
  {
    slug: "fractional-ai-lead",
    label: "Fractional AI Lead",
    name: retainer.name,
    eyebrow: "For startups without an AI lead",
    line: "Hands-on AI leadership on retainer, in two tiers: strategy calls, async answers on Slack or email, a monthly AI cost and quality summary, and design reviews.",
    metaTitle: "Fractional AI Lead for Startups",
    metaDescription:
      "AI leadership on retainer for your startup, in two tiers: strategy calls, async answers, a monthly AI cost and quality summary, and architecture reviews.",
    price: retainer.monthlyPrice,
    billing: "month",
    published: true,
  },
];

export const publishedServices: Service[] = services.filter((s) => s.published);

export const servicePath = (slug: string): string => `/services/${slug}`;

export const getService = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);

/** For call sites where a missing service is a programming error. */
export const requireService = (slug: string): Service => {
  const service = getService(slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
};
