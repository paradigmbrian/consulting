import { FOUNDING_SLOTS_OPEN, sprint, usd } from "./offers";

const foundingLine =
  FOUNDING_SLOTS_OPEN > 0
    ? ` Founding clients pay ${usd(sprint.foundingPrice)} in exchange for a testimonial.`
    : "";

/**
 * The four objections a founder raises before the Sprint. Rendered on the home
 * page and emitted as FAQPage JSON-LD, so the answers are plain text.
 */
export const objections: { q: string; a: string }[] = [
  {
    q: "We don't have budget for this.",
    a: `The Sprint is a fixed fee, well under one month of an engineer's salary.${foundingLine} If the roadmap isn't worth more than you paid, you get a full refund.`,
  },
  {
    q: "We'll hire someone full-time.",
    a: "A senior AI hire costs $200K+ and takes months to find. Get the plan now. If you do hire, I'll write the job description.",
  },
  {
    q: "My team can figure it out.",
    a: "They can, eventually. I've already made these mistakes at startups from pre-seed through Series B. The Sprint saves months, and your team still builds it.",
  },
  {
    q: "You'll step on my CTO's toes.",
    a: "I work for the CTO, as a sparring partner and an extra senior pair of hands. The CTO owns every decision.",
  },
];
