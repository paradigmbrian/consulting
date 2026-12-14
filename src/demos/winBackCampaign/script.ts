import type {
  Company,
  CustomerRecord,
  Segment,
  DroppedSummary,
  Offer,
  DraftMessage,
  Reply,
  Booking,
  ResultsSummary,
  AiStep,
  AiReasoning,
} from "./types";

// A made-up Texas contractor and a made-up spring run (AC tune-ups before
// summer). The same list gets a furnace-check run in the fall.
//
// The numbers must add up:
//   list 1,420 = 460 to contact (388 + 72) + 960 set aside
//   22 booked x $89 = $1,958
// The showcase (src/showcases/winBackCampaign.tsx) repeats these figures.

export const company: Company = {
  name: "Summit Air & Plumbing",
  services: ["AC tune-ups and repair", "Furnace checks", "Plumbing"],
  winBackWindow: "No AC tune-up in 12 months or more",
  listSource: "Job history export from the scheduling software",
  listSize: 1420,
};

export const customers: CustomerRecord[] = [
  {
    id: "wb1",
    name: "Ray Castillo",
    lastVisitLabel: "14 months ago",
    lastService: "AC tune-up",
    contact: "(•••) •••-4021",
  },
  {
    id: "wb2",
    name: "Linda Pruitt",
    lastVisitLabel: "19 months ago",
    lastService: "AC tune-up",
    contact: "l•••@•••.com",
  },
  {
    id: "wb3",
    name: "Dwayne Hollis",
    lastVisitLabel: "2 years ago",
    lastService: "New AC system install",
    contact: "(•••) •••-8842",
  },
  {
    id: "wb4",
    name: "Teresa Vance",
    lastVisitLabel: "3 months ago",
    lastService: "AC tune-up",
    contact: "(•••) •••-1190",
  },
];

export const featuredCustomerId = "wb1";

export const segments: Segment[] = [
  {
    id: "s1",
    label: "AC tune-up overdue",
    criteria: "Last tune-up 12 months ago or more. Not on a maintenance plan.",
    count: 388,
    winnable: true,
  },
  {
    id: "s2",
    label: "New system, no tune-up since",
    criteria: "We installed the system. No maintenance visit after that.",
    count: 72,
    winnable: true,
  },
];

export const droppedSummary: DroppedSummary = {
  dropped: 960,
  reasons: [
    "Had a tune-up in the last 12 months, or is on a maintenance plan",
    "No working phone number or email on file",
    "Asked not to get texts or email from us",
  ],
};

export const offer: Offer = {
  headline: "$89 AC tune-up before summer",
  detail:
    "The owner set this price and the end date, May 31. The message has no booking link. A reply goes to the office, and a person calls to set the time.",
  channel: "Text, or email when there is no mobile number",
};

export const messages: DraftMessage[] = [
  {
    customerId: "wb1",
    channel: "text",
    body: "Hi Ray, this is Summit Air & Plumbing. It has been over a year since your last AC tune-up. We have an $89 tune-up to get you ready for summer, good through May 31. Reply YES and our office will call you to set a time. Reply STOP to opt out.",
  },
];

export const reply: Reply = {
  customerId: "wb1",
  fromName: "Ray Castillo",
  channel: "Text",
  body: "Yes. The AC is already running most of the day. Can someone come Thursday afternoon?",
  receivedLabel: "About an hour later",
};

export const booking: Booking = {
  customerId: "wb1",
  service: "AC tune-up",
  when: "Thu 2:30 PM",
  value: "$89 tune-up",
  bookedBy: "Carla at the office",
  technician: "Luis",
};

export const results: ResultsSummary = {
  contacted: 460,
  delivered: 446,
  replied: 41,
  booked: 22,
  revenueRecovered: "$1,958 in tune-ups booked",
  takeaway:
    "22 past customers booked an $89 tune-up from one spring run. The office booked every visit. These are example numbers for a made-up business, not a client result.",
};

export const aiReasoning: Record<AiStep, AiReasoning> = {
  segment: {
    step: "segment",
    title: "AI: sorting the list",
    lines: [
      "Reading 1,420 customer records from the job history…",
      "Finding customers with no AC tune-up in 12 months or more.",
      "Keeping new-system customers with no tune-up in their own group.",
      "Setting aside recent tune-ups, plan members and opt-outs.",
      "2 groups, 460 customers to contact.",
    ],
  },
  offer: {
    step: "offer",
    title: "AI: drafting the message",
    lines: [
      "Using the offer the owner set: $89 AC tune-up, good through May 31.",
      "Writing a short text: first name, company name, one clear ask.",
      "Adding who it is from and how to opt out.",
      "No booking link. A reply goes to the office.",
      "Draft ready. Nothing goes out until the owner approves it.",
    ],
  },
};
