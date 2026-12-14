import type {
  Business,
  Signup,
  Welcome,
  PacketItem,
  Delivery,
  FirstVisit,
  ResultsSummary,
  AiStep,
  AiReasoning,
} from "./types";

export const business: Business = {
  name: "Voltline Electric",
  service: "Panel upgrades, rewiring and electrical repairs",
  context:
    "Every new job used to mean 20 minutes of typing a welcome, explaining the permit and the power shutoff, and chasing a gate code before the electrician showed up.",
};

export const signup: Signup = {
  customerName: "Dana Whitfield",
  address: "2217 Pecan Hollow Ln",
  serviceBooked: "Panel upgrade, 100 amp to 200 amp",
  bookedVia: "Estimate accepted with Ray · Tue 4:12 PM",
  intakeFacts: [
    "Price agreed with Ray in person",
    "Panel is in the garage",
    "City permit needed",
    "Office set the visit: Thu, Jan 14",
  ],
};

export const welcome: Welcome = {
  greeting: "Welcome to Voltline Electric, Dana.",
  body: [
    "Thanks for choosing us for your panel upgrade. This is the job you and Ray agreed on at the estimate: a new 200 amp panel in the garage.",
    "Marco is your electrician. The office has set your visit for Thursday, Jan 14. Marco will arrive between 8:00 and 10:00 AM.",
  ],
  whatToExpect: [
    "We file the city permit. It covers the panel replacement and the city inspection after the work.",
    "Power to the house will be off for about 6 to 8 hours that day. Please plan ahead for anything that needs power.",
    "Please keep about 3 feet clear in front of the panel. Reply with your gate code and tell us about any pets.",
  ],
};

export const packet: PacketItem[] = [
  {
    label: "Signed estimate",
    detail: "Scope and price agreed with Ray in person. Signed copy on file.",
    status: "collected",
  },
  {
    label: "City permit",
    detail: "Covers the panel replacement and the city inspection. Voltline files it.",
    status: "ready",
  },
  {
    label: "Power shutoff notice",
    detail: "Power off for about 6 to 8 hours. Dana confirms she has read it.",
    status: "requested",
  },
  {
    label: "Panel access, pets, gate code",
    detail: "3 feet clear at the garage panel, any pets at home, and the gate code for Marco",
    status: "requested",
  },
  {
    label: "Visit window",
    detail: "Set by the office: Thursday, Jan 14, 8:00 to 10:00 AM",
    status: "ready",
  },
];

export const delivery: Delivery = {
  recipientName: "Dana",
  channel: "Text + email",
  sentLabel: "Tue 4:14 PM",
};

export const firstVisit: FirstVisit = {
  slotLabel: "Thursday, Jan 14 · 8:00 to 10:00 AM",
  tech: "Marco D.",
  confirmation: "Visit window confirmed with Dana: Thursday, 8:00 to 10:00 AM.",
  detail:
    "The office set this window when Dana accepted the estimate. Dana replied with the gate code and a note about her dog. Both are on Marco's job sheet, and Dana gets a reminder the day before.",
};

export const results: ResultsSummary = {
  customersOnboarded: 12,
  welcomeSent: "Same day",
  accessDetailsReceived: "10 of 12",
  hoursSaved: "About 4 hrs",
  takeaway:
    "In this sample month, Voltline agreed 12 new jobs. Each customer got the approved welcome the same day. Ten sent their access details before the visit, and the office called the other two. At about 20 minutes a job, that is about 4 hours the office did not spend typing. Voltline Electric is a made-up company, and these are sample numbers, not a client result.",
};

export const aiReasoning: Record<AiStep, AiReasoning> = {
  compose: {
    step: "compose",
    title: "AI: filling in Dana's welcome",
    lines: [
      "Reading the accepted estimate: panel upgrade, 100 amp to 200 amp, panel in the garage.",
      "Starting from the welcome message Ray wrote and approved.",
      "Adding Dana's name, the job, and her electrician, Marco.",
      "Adding the visit window the office set: Thursday, Jan 14, 8:00 to 10:00 AM.",
      "Leaving the price out. Ray and Dana already agreed it in person.",
    ],
  },
  packet: {
    step: "packet",
    title: "AI: listing the permit and access details",
    lines: [
      "Listing what a panel upgrade needs before the electrician arrives.",
      "Marking what the office already has: the signed estimate and the visit window.",
      "Adding the permit note from the office: what it covers and who files it.",
      "Flagging what only Dana can give: the shutoff notice read, panel access, pets, gate code.",
      "Putting those questions in the same approved message, so the office does not chase them by hand.",
    ],
  },
};
