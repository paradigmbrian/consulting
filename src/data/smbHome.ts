/**
 * The copy of the small business home page. Wording: Brian, 14 Dec 2026 (the
 * campaign handoff). Change a line only when he gives it. Offer copy is in
 * smbOffers.ts; the nine use cases are in workflows.ts.
 */

export const hero = {
  eyebrow: "For Texas HVAC, plumbing and electrical contractors",
  title: "Catch the calls and leads you miss while you're on a job",
  highlight: "calls and leads",
  subtitle:
    "We count what's slipping through the cracks, set up a fix on the tools you already use, and watch it so it doesn't quietly break. Everything stays in your accounts.",
  secondaryLabel: "See the $500 Lead Leak Check",
};

/** The card beside the hero text. Its name, price and button come from smbOffers.ts. */
/**
 * The card beside the hero. The big line says what the buyer gets, not the
 * price (Brian, 14 Dec 2026): the button under it states the price.
 */
export const heroCard = {
  headline: "Your own numbers in two weeks",
  body: "Missed calls, slow replies, leads nobody answered. Credited if you go ahead. 30-day money-back.",
};

export const pains: string[] = [
  "You're under a house when the phone rings. By the time you call back, they've called the next company on Google.",
  "Web form leads sit in an inbox until tonight.",
  "The answering service takes a message, and you still make the callback at 8 p.m.",
  "You tried an AI answering thing, and it said something you'd never say to a customer.",
];

export const wontDo: string[] = [
  "No AI calling your customers out of the blue.",
  "On calls and texts, the AI never quotes a price or books a job. You or your office do.",
  "No taking card numbers by phone.",
  "No accounts in our name that you can't get back.",
];

/** First person, and it names Brian: his decision for this page (14 Dec 2026). No photo. */
export const about = {
  paragraph:
    "I'm Brian. I've spent 10 years building software at startups, and these days a lot of it is AI that has to work in production, not just in a demo. What I've learned is that the build is the easy part. The hard part is knowing it still works next month, what it's costing you, and what it said to your customers. That's what I set up for small businesses: something simple on the tools you already use, tested before it goes live, watched after, and always in your name. I work remotely, mostly by video and email, so you're not waiting on a site visit.",
  proofTitle: "Engineering proof",
  /**
   * Brian's wording, 14 Dec 2026. No link: contractors are not sent to the
   * startup case study. The figure is the case study's (startup/CaseStudy.tsx):
   * never change it here alone.
   */
  proof:
    "I track every call an AI makes. On one build, that found a change that cut cost per question by 76%.",
};

/** Rendered on the home page and emitted as FAQPage JSON-LD. Offer pages show a subset. */
export const smbFaq: { q: string; a: string }[] = [
  {
    // Kept from the old automations page, with its dashes removed.
    q: "Is this just ChatGPT with extra steps?",
    a: "No. It's an AI model doing a specific job inside the tools you already use: reading a message, deciding what to do, drafting a reply, updating a record. It isn't a chatbot you have to go and talk to. You don't change how you work. The work just gets done.",
  },
  {
    q: "Will my customers know it's AI?",
    a: "Yes. Every call starts by saying so, and it always offers a person.",
  },
  {
    q: "What if it gets something wrong?",
    a: "It only takes details. It doesn't quote prices or book jobs. We test it against your price list before launch, and the Watch Plan tests it every week.",
  },
  {
    q: "Do I have to switch software?",
    a: "No. We set it up on what you already use, like Jobber or Housecall Pro, in your accounts.",
  },
  {
    q: "What does it cost each month?",
    a: "You pay the software directly, usually $29 to $300 a month, with a written cap. The Watch Plan is $300 a month if you want us watching it.",
  },
  {
    q: "You're not local. How does this work?",
    a: "Everything is done remotely in your accounts. One short video call to get started, then updates by email and short videos.",
  },
  {
    q: "Is my data safe?",
    a: "Your calls and texts stay in your accounts. We only access them to set up and check the system, and we never use them to train AI.",
  },
];

export const finalCta = {
  title: "Find out how many leads you're missing.",
  highlight: "leads you're missing",
};
