/**
 * The small business offers: SOURCE OF TRUTH for every price, Stripe payment
 * link and line of offer copy on the small business pages and in llms.txt.
 * Prices, links and wording: Brian, 14 Dec 2026 (vault docs
 * Consulting/marketing/offers-and-pricing.md and the campaign handoff).
 * The startup offers are in offers.ts.
 */
import { usd } from "./offers";
import { LEAD_CALL_URL } from "./site";

/** The three small business offer pages. */
export const LEAD_LEAK_CHECK_PATH = "/lead-leak-check";
export const LEAD_CATCH_SETUP_PATH = "/lead-catch-setup";
export const WATCH_PLAN_PATH = "/watch-plan";

/**
 * THE SETUP BUY SWITCH. While `false`, the Lead Catch Setup's button is
 * "Book a call to start" (the free call). Set it to `true` to sell the Setup
 * straight through its Stripe link: "Start the Setup ($1,500)".
 */
export const setupBuyEnabled: boolean = false;

/**
 * THE WATCH PLAN BUY SWITCH. While `false`, the Watch Plan's button is
 * "Ask about the Watch Plan" (the free call). Set it to `true` to sell it
 * straight through its Stripe link: "Start the Watch Plan ($297/mo)".
 */
export const watchPlanBuyEnabled: boolean = false;

export interface SmbOffer {
  key: "check" | "setup" | "watch";
  path: string;
  name: string;
  /** The short label in the header. */
  navLabel: string;
  price: number;
  /** After the price: "fixed", "/month", or nothing. */
  priceUnit: string;
  /** How the step is named in "How it works". */
  step: string;
  line: string;
  bullets: string[];
  note: string;
  checkoutUrl: string;
  /** The buy button. It states the price. */
  payLabel: string;
  /** The button while the offer is not sold online; null when it always is. */
  callLabel: string | null;
  /** May this offer be bought online right now? */
  buyEnabled: boolean;
  /** 70 to 160 characters, unique: the offer page's meta description. */
  metaDescription: string;
}

export const leakCheck: SmbOffer = {
  key: "check",
  path: LEAD_LEAK_CHECK_PATH,
  name: "Lead Leak Check",
  navLabel: "Lead Leak Check",
  price: 495,
  priceUnit: "",
  step: "Count it",
  line: "Two weeks. Your own call and lead data, counted.",
  bullets: [
    "Missed and unanswered calls",
    "Time to first reply",
    "Web leads nobody answered",
    "One-page report with your top 3 fixes",
    "Video walkthrough you keep",
  ],
  note: "Credited in full if you start a Setup within 60 days. 30-day money-back.",
  checkoutUrl: "https://buy.stripe.com/28EcN46bRb0615365zbsc09",
  payLabel: "Start the Check ($495)",
  callLabel: null,
  buyEnabled: true,
  metaDescription:
    "A two-week count of your own missed calls, slow replies and unanswered web leads, with a one-page report of your top 3 fixes. $495, credited toward a Setup.",
};

export const catchSetup: SmbOffer = {
  key: "setup",
  path: LEAD_CATCH_SETUP_PATH,
  name: "Lead Catch Setup",
  navLabel: "Setup",
  price: 1500,
  priceUnit: "fixed",
  step: "Catch it",
  line: "One install on the tools you already use. Live in 30 days, or we keep working at no charge.",
  bullets: [
    "After-hours and overflow answering that takes details and always offers a person",
    "A text back when you miss a call",
    "Instant reply to web form leads",
    "Tested against your real price list before launch",
    "Alerts and a written monthly cost cap",
    "Everything in your name",
  ],
  note: "You pay the software directly, usually $29 to $300 a month.",
  checkoutUrl: "https://buy.stripe.com/fZueVcdEj8RY9Bz3Xrbsc0a",
  payLabel: "Start the Setup ($1,500)",
  callLabel: "Book a call to start",
  buyEnabled: setupBuyEnabled,
  metaDescription:
    "One install on the tools you already use: call answering, a text back on missed calls and instant replies to web leads. $1,500 fixed, live in 30 days.",
};

export const watchPlan: SmbOffer = {
  key: "watch",
  path: WATCH_PLAN_PATH,
  name: "Watch Plan",
  navLabel: "Watch Plan",
  price: 297,
  priceUnit: "/month",
  step: "Watch it",
  line: "You'll know the same day if it stops working.",
  bullets: [
    "Weekly test call and test lead",
    "Alert if leads stop coming in",
    "Spend alert against your cap",
    "Checks when AI vendors change their models",
    "One-page monthly report",
    "Small fixes included",
  ],
  note: "Month-to-month. Fixes within 1 business day; if anything breaks, calls fall back to your voicemail or phone.",
  checkoutUrl: "https://buy.stripe.com/8x26oG7fV3xE7tr65zbsc0b",
  payLabel: "Start the Watch Plan ($297/mo)",
  callLabel: "Ask about the Watch Plan",
  buyEnabled: watchPlanBuyEnabled,
  metaDescription:
    "A weekly test call and test lead on your lead system, spend alerts against your cap and a one-page monthly report. $297 a month, month-to-month.",
};

/** In the order of the path: count it, catch it, watch it. */
export const smbOffers: SmbOffer[] = [leakCheck, catchSetup, watchPlan];

/** "$495", "$1,500 fixed", "$297/month". */
export const smbPrice = (offer: SmbOffer): string =>
  offer.priceUnit === "/month"
    ? `${usd(offer.price)}/month`
    : [usd(offer.price), offer.priceUnit].filter(Boolean).join(" ");

export interface SmbCta {
  /** A Stripe payment link (same tab) or the free call (new tab). */
  kind: "pay" | "call";
  label: string;
  href: string;
}

/**
 * What an offer's button does: the Stripe link when the offer is sold online,
 * otherwise the free call under the offer's own label. The second argument
 * exists so a test can check both states.
 */
export const smbCta = (offer: SmbOffer, enabled: boolean = offer.buyEnabled): SmbCta =>
  enabled || offer.callLabel === null
    ? { kind: "pay", label: offer.payLabel, href: offer.checkoutUrl }
    : { kind: "call", label: offer.callLabel, href: LEAD_CALL_URL };

/** The small line under the offers. Wording: Brian, 14 Dec 2026. */
export const teamSessionLine =
  "Running a team that wants to use AI day to day? We also run a 2.5-hour Team AI Session ($1,200, up to 8 people). Ask on the call.";
