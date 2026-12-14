import type {
  Business,
  Intake,
  ScopeField,
  Quote,
  Approval,
  Acceptance,
  ResultsSummary,
  AiStep,
  AiReasoning,
} from "./types";

// A made-up plumber, and the same water heater quote that the use-case page
// shows (showcases/automatedQuoting.tsx). Keep the two in step.
export const business: Business = {
  name: "Rapid Flow Plumbing",
  service: "Residential plumbing",
  context: "Owner plus two techs. Quotes get written at night.",
};

export const intake: Intake = {
  customerName: "Marcus Webb",
  channel: "website form",
  rawText:
    "Need a quote for a water heater swap. Ours is 14 years old and just started leaking from the bottom. 50-gallon, gas. Also curious what a tankless upgrade would run.",
  receivedLabel: "Today 8:14 AM",
};

export const scope: ScopeField[] = [
  { label: "Job", value: "Water heater replacement" },
  { label: "Current unit", value: "50-gallon gas, 14 years old" },
  { label: "Problem", value: "Leaking from the bottom" },
  { label: "Urgency", value: "Soon: an active leak" },
  { label: "Also asked", value: "Price of a tankless upgrade" },
  { label: "To confirm on site", value: "Venting and gas line size" },
];

export const quote: Quote = {
  lineItems: [
    {
      label: "50-gal gas water heater",
      detail: "Unit, venting, and code-required parts",
      amount: "$1,180",
    },
    { label: "Installation labor", detail: "2 techs · approx. 3 hours", amount: "$360" },
    { label: "Old unit haul-away", detail: "Disposal and permit filing", amount: "$85" },
  ],
  total: "$1,625",
  validityNote: "Valid for 14 days · pricing locked at approval.",
};

export const approval: Approval = {
  summary: "Itemized quote ready for Marcus's water heater",
  ownerAction: "Owner taps Approve & send, or tweaks a line first.",
};

export const acceptance: Acceptance = {
  customerName: "Marcus Webb",
  replyBody: "Looks good. Can you do Thursday?",
  bookedDate: "Thursday",
  jobValue: "$1,625 accepted",
};

export const results: ResultsSummary = {
  requests: 34,
  quotesSent: 34,
  avgTurnaround: "4 min",
  jobsBooked: 19,
  winRate: "56%",
  revenueQuoted: "$38k quoted",
  takeaway:
    "34 quote requests, 34 itemized quotes out the door in minutes. 19 booked jobs and $38k quoted, without a single evening spent hand-figuring estimates.",
};

export const aiReasoning: Record<AiStep, AiReasoning> = {
  understand: {
    step: "understand",
    title: "AI: reading the request",
    lines: [
      "Reading Marcus's message the way a customer actually wrote it.",
      "Pulling the essentials: a 50-gallon gas water heater, 14 years old, leaking.",
      "Flagging the urgency: an active leak, so this one should not wait.",
      "Noting the side question: what a tankless upgrade would cost.",
      "Marking what needs on-site confirmation before it's final.",
    ],
  },
  build: {
    step: "build",
    title: "AI: building the quote",
    lines: [
      "Pricing each line from Rapid Flow's own rate card, not a guess.",
      "Sizing labor to a like-for-like swap: two techs, about three hours.",
      "Adding what this job actually needs: haul-away and the permit filing.",
      "Totaling it, itemized, then holding it for the owner. Nothing goes out unapproved.",
    ],
  },
};
