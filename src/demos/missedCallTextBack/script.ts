import type {
  Business,
  MissedCall,
  AutoText,
  SmsTurn,
  QualifiedLead,
  Handoff,
  OwnerAlert,
  ResultsSummary,
  AiStep,
  AiReasoning,
} from "./types";

export const business: Business = {
  name: "Summit Air & Plumbing",
  trades: ["HVAC", "Plumbing"],
  phone: "(•••) •••-7788",
  context: "owner plus two techs, usually out on jobs",
};

export const missedCall: MissedCall = {
  callerName: "Marcus Bell",
  number: "(•••) •••-3162",
  timeLabel: "Today 2:14 PM",
  ringNote: "2 rings → voicemail",
};

// Capture only (Brian, 14 Dec 2026): the text-back takes the caller's details
// and hands them to a person. It never quotes a price or sets a time, and the
// results claim no revenue. script.test.ts pins this.
export const autoText: AutoText = {
  body: "Hi, this is Summit Air & Plumbing's automatic text line. Sorry we missed your call. Text us what you need and a person will call you back.",
  responseSeconds: 14,
};

export const conversation: SmsTurn[] = [
  {
    id: "t1",
    from: "caller",
    body: "My AC quit and the house is 84 and climbing. Can someone come out today?",
    timeLabel: "2:15 PM",
  },
  {
    id: "t2",
    from: "business",
    body: "Sorry to hear that. What's the service address, and is this the best number to call you back on?",
    timeLabel: "2:15 PM",
  },
  {
    id: "t3",
    from: "caller",
    body: "412 Marigold Ln. Yes, this number. It's an emergency, it's brutal in here.",
    timeLabel: "2:16 PM",
  },
  {
    id: "t4",
    from: "business",
    body: "Got it. I've marked this urgent and sent it to the owner. A person from Summit will call you back shortly. I can't quote a price or set a time by text.",
    timeLabel: "2:16 PM",
  },
  {
    id: "t5",
    from: "caller",
    body: "Thanks, I'll keep my phone on me.",
    timeLabel: "2:17 PM",
  },
];

export const qualified: QualifiedLead = {
  problem: "AC not cooling (84°F indoors)",
  urgency: "Same-day / emergency",
  address: "412 Marigold Ln",
  callbackNumber: "The number they called from",
};

export const handoff: Handoff = {
  summary: "AC not cooling, 84°F indoors, wants someone today",
  sentTo: "The owner's phone and the office inbox",
  callbackWithin: "11 minutes",
  note: "The owner called back from the truck. Price and time were settled by a person, on the phone.",
};

export const ownerAlert: OwnerAlert = {
  title: "Call back: Marcus Bell",
  lines: [
    "Urgent: AC not cooling, 84°F indoors",
    "412 Marigold Ln",
    "Call (•••) •••-3162",
    "Texted back 14 seconds after the missed call",
  ],
};

export const results: ResultsSummary = {
  missedCalls: 18,
  textedBack: 18,
  leftDetails: 13,
  takeaway:
    "18 missed calls, 18 texts back, and 13 callers who left their details. Each one reached the owner's phone the same minute, so a person could call back before the caller tried the next shop on Google.",
};

export const aiReasoning: Record<AiStep, AiReasoning> = {
  conversation: {
    step: "conversation",
    title: "AI: getting the details",
    lines: [
      "Reading the caller's first text: 'AC quit, house is 84.'",
      "Flagging this as a same-day emergency, not a routine request.",
      "Asking for the two things a person needs to call back: the address and the best number.",
      "Confirming 412 Marigold Ln and the callback number.",
      "Not quoting a price. Not offering a time. That's the owner's call.",
    ],
  },
  handoff: {
    step: "handoff",
    title: "AI: handing it to a person",
    lines: [
      "Writing a short summary of what the caller needs.",
      "Marking it urgent, so it goes to the top.",
      "Sending it to the owner's phone and the office inbox.",
      "Telling the caller that a person will call back.",
      "Done. The rest is a phone call between two people.",
    ],
  },
};
