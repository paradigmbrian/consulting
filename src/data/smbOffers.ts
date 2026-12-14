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
 * straight through its Stripe link: "Start the Watch Plan ($300/mo)".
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
  /** The first step on the offer page when the buyer pays online. */
  afterPayFirst: string;
  /** The first step while the offer starts with the free call instead. */
  callFirst: string;
  /**
   * The steps after that. Each one restates the client agreement in the vault
   * (Consulting/contracts/): add no promise that the agreement does not make.
   */
  nextSteps: string[];
  /** The questions from the home FAQ (data/smbHome.ts) that the offer page repeats. */
  faqQuestions: string[];
}

export const leakCheck: SmbOffer = {
  key: "check",
  path: LEAD_LEAK_CHECK_PATH,
  name: "Lead Leak Check",
  navLabel: "Lead Leak Check",
  price: 500,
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
  payLabel: "Start the Check ($500)",
  callLabel: null,
  buyEnabled: true,
  metaDescription:
    "A two-week count of your own missed calls, slow replies and unanswered web leads, with a one-page report of your top 3 fixes. $500, credited toward a Setup.",
  afterPayFirst: "After you pay, you'll pick a time for a 30-minute kickoff.",
  callFirst: "After you pay, you'll pick a time for a 30-minute kickoff.",
  nextSteps: [
    "On the kickoff we go through where your calls and leads come in, which tools you use, and what data you can share.",
    "We count two weeks of your own records. That needs one of three things: call history from your phone carrier or phone system, read-only access or an export from your job software, or a temporary tracking number set up in your own account.",
    "You get a one-page report with your numbers and your top 3 fixes, and a recorded video walkthrough. Both are yours to keep.",
    "If you sign a Lead Catch Setup within 60 days, the full $500 comes off the Setup fee. If you ask in writing within 30 days of paying, you get a full refund.",
  ],
  faqQuestions: [
    "What if it gets something wrong?",
    "You're not local. How does this work?",
    "Is my data safe?",
  ],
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
  afterPayFirst: "After you pay, you'll book a 20-minute call that we use as the kickoff.",
  callFirst:
    "Book a free 20-minute call. If the Setup fits your business, we send you a short agreement and the fixed price.",
  nextSteps: [
    "You sign the agreement and pay the fee before kickoff. If you paid for a Lead Leak Check in the last 60 days, its $500 comes off the fee.",
    "We set everything up in accounts in your name. You pay the software directly, and you can remove our access at any time.",
    "Before launch we run a written test script against your real services and price list, and show you the results.",
    "It goes live within 30 days of kickoff. If it isn't live by then for reasons on our side, we keep working at no extra charge until it is.",
    "You get a handover document: what was set up, where, how to turn it off, and every login.",
  ],
  faqQuestions: [
    "Will my customers know it's AI?",
    "What if it gets something wrong?",
    "Do I have to switch software?",
    "What does it cost each month?",
  ],
};

export const watchPlan: SmbOffer = {
  key: "watch",
  path: WATCH_PLAN_PATH,
  name: "Watch Plan",
  navLabel: "Watch Plan",
  price: 300,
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
  payLabel: "Start the Watch Plan ($300/mo)",
  callLabel: "Ask about the Watch Plan",
  buyEnabled: watchPlanBuyEnabled,
  metaDescription:
    "A weekly test call and test lead on your lead system, spend alerts against your cap and a one-page monthly report. $300 a month, month-to-month.",
  afterPayFirst: "After you pay, you'll book a 20-minute call to get the plan started.",
  callFirst:
    "Ask about the Watch Plan on a free 20-minute call. It starts once your Setup is accepted.",
  nextSteps: [
    "Billing is monthly and month-to-month. You can cancel before the next billing date.",
    "Each week we place a test call and a test lead. Each month you get a one-page report: calls answered, leads captured, failures caught.",
    "If something breaks, we tell you the same business day we learn of it, and we fix it within 1 business day. Until then, calls fall back to your voicemail or phone.",
    "The Watch Plan is not an on-call or emergency service, and it is not a phone line for your customers.",
    "If you end the plan, we remove our access and you keep everything running in your own accounts.",
  ],
  faqQuestions: [
    "What does it cost each month?",
    "What if it gets something wrong?",
    "Is my data safe?",
  ],
};

/** In the order of the path: count it, catch it, watch it. */
export const smbOffers: SmbOffer[] = [leakCheck, catchSetup, watchPlan];

/** "$500", "$1,500 fixed", "$300/month". */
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

/** Sold on request and by invoice: no page, no Stripe link. */
export const teamSession = { name: "Team AI Session", price: 1200 };

/** The small line under the offers. Wording: Brian, 14 Dec 2026. */
export const teamSessionLine =
  "Running a team that wants to use AI day to day? We also run a 2.5-hour Team AI Session ($1,200, up to 8 people). Ask on the call.";

export interface SmbStart {
  title: string;
  steps: string[];
}

/**
 * The "what happens next" section of an offer page. Sold online: "What
 * happens after you pay". Started with the free call: "How to start". The
 * second argument exists so a test can check both states.
 */
export const smbStart = (offer: SmbOffer, enabled: boolean = offer.buyEnabled): SmbStart => {
  const pays = smbCta(offer, enabled).kind === "pay";
  return {
    title: pays ? "What happens after you pay" : "How to start",
    steps: [pays ? offer.afterPayFirst : offer.callFirst, ...offer.nextSteps],
  };
};
