import type {
  Business,
  RawMetric,
  Finding,
  Digest,
  Delivery,
  ActionResult,
  ResultsSummary,
  AiStep,
  AiReasoning,
} from "./types";

export const business: Business = {
  name: "Rapid Flow Plumbing",
  service: "Water heaters, drain cleaning and leak repair",
  context:
    "The owner and two techs are on jobs all week. The numbers sit in three tools and nobody adds them up.",
};

// A made-up week for a made-up shop. The figures must agree:
// 39 answered + 7 missed = 46 calls; 12 paid + 5 unpaid = 17 invoices sent;
// $6,910 paid + $2,930 unpaid = $9,840 invoiced; 9 + 6 + 4 = 19 jobs = 10 + 9.
export const rawData: RawMetric[] = [
  { source: "Phone", label: "Calls in", value: "46" },
  { source: "Phone", label: "Calls answered", value: "39" },
  { source: "Phone", label: "Calls missed", value: "7" },
  { source: "Jobs", label: "Jobs booked", value: "19" },
  { source: "Invoices", label: "Invoices sent", value: "17" },
  { source: "Invoices", label: "Invoices paid", value: "12" },
  { source: "Invoices", label: "Invoices unpaid", value: "5" },
  { source: "Invoices", label: "Unpaid amount", value: "$2,930" },
];

export const findings: Finding[] = [
  {
    label: "Calls answered",
    value: "39",
    delta: "of 46 calls",
    trend: "good",
  },
  {
    label: "Calls missed",
    value: "7",
    delta: "5 came in after 5 PM",
    trend: "watch",
  },
  {
    label: "Jobs booked",
    value: "19",
    delta: "Priya 10 · Luis 9",
    trend: "good",
  },
  {
    label: "Invoices sent",
    value: "17",
    delta: "$9,840 in all",
    trend: "flat",
  },
  {
    label: "Invoices paid",
    value: "12",
    delta: "$6,910 in",
    trend: "good",
  },
  {
    label: "Invoices unpaid",
    value: "5",
    delta: "$2,930 still open",
    trend: "watch",
  },
];

export const digest: Digest = {
  headline:
    "Last week: 39 of 46 calls answered, 19 jobs booked, 12 of 17 invoices paid. Two things to look at.",
  highlights: [
    "Calls: 46 came in. The shop answered 39 and missed 7.",
    "Jobs: 19 booked. 9 drain cleanings, 6 leak repairs and 4 water heaters. Priya has 10 and Luis has 9.",
    "Invoices: 17 sent for $9,840. 12 are paid, so $6,910 is in.",
  ],
  watchOut:
    "5 invoices are still unpaid, $2,930 in all. The biggest is the Okafor water heater at $1,650. And 5 of the 7 missed calls came in after 5 PM.",
  recommendedAction: {
    summary:
      "Keep both on next Monday's report, so you can see if they moved.",
    actionLabel: "Keep both on next week's report",
  },
};

export const delivery: Delivery = {
  recipientName: "Ray",
  channel: "Email",
  sentLabel: "Monday 6:30 AM",
};

export const actionResult: ActionResult = {
  confirmation: "Done. Both stay at the top of next Monday's report.",
  detail:
    "The 5 unpaid invoices and the after-hours calls will show first next week, with what changed. Nothing goes to a customer.",
};

export const results: ResultsSummary = {
  reportsDelivered: 12,
  avgReadTime: "About 1 min",
  actionsTaken: 21,
  toolsRead: "3",
  takeaway:
    "Twelve Monday reports for one made-up shop. Each one is a one-minute read with the calls, the jobs and the invoices in one place. The owner sees the week without opening three tools. These are example figures, not a client result.",
};

export const aiReasoning: Record<AiStep, AiReasoning> = {
  analyze: {
    step: "analyze",
    title: "AI: reading the week",
    lines: [
      "Reading the call log from the phone system: 46 calls, 39 answered, 7 missed.",
      "Reading the job software: 19 jobs booked. 9 drain cleanings, 6 leak repairs, 4 water heaters.",
      "Reading the invoicing tool: 17 invoices sent, 12 paid, 5 unpaid.",
      "Checking that the totals agree. 39 + 7 = 46 calls. 12 + 5 = 17 invoices.",
      "Two things stand out: $2,930 is still unpaid, and 5 of the 7 missed calls came in after 5 PM.",
    ],
  },
  write: {
    step: "write",
    title: "AI: writing the report",
    lines: [
      "Starting with the three counts the owner asks for: calls, jobs, invoices.",
      "One short line for each, with the number from the tool it came from.",
      "Listing the two things to look at. Plain facts, no advice on money.",
      "Naming the biggest unpaid invoice, so the owner knows which one it is.",
      "Keeping it to a one-minute read. It goes to the owner only.",
    ],
  },
};
