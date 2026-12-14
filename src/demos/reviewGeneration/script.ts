import type {
  Business,
  Appointment,
  ReviewRequest,
  ClientReply,
  Routing,
  GoogleReview,
  PrivateCatch,
  ResultsSummary,
  ReplyKind,
  AiStep,
  AiReasoning,
} from "./types";

export const business: Business = {
  name: "Tall Pine Heating & Air",
  category: "HVAC repair and install",
  ratingContext: "4.6★ on Google, and new calls track that rating",
};

export const appointment: Appointment = {
  client: "Jenna Alvarez",
  service: "AC repair",
  provider: "Luis",
  timeLabel: "Today 1:30 PM",
};

export const request: ReviewRequest = {
  body: "Hi Jenna, this is Tall Pine Heating & Air. Luis finished your AC repair today. How did it go?",
  delayLabel: "~2 hours later",
};

export const replies: Record<ReplyKind, ClientReply> = {
  happy: {
    kind: "happy",
    name: "Jenna Alvarez",
    service: "AC repair",
    body: "Great. Luis was on time, found the bad part fast and the house was cool again in an hour.",
    sentiment: "positive",
    receivedLabel: "Replied 2h later",
  },
  unhappy: {
    kind: "unhappy",
    name: "Rachel K.",
    service: "Furnace tune-up",
    body: "It works. But the tech showed up almost 2 hours after the window you gave me.",
    sentiment: "negative",
    receivedLabel: "Replied 40m later",
  },
};

export const routing: Record<ReplyKind, Routing> = {
  happy: {
    kind: "happy",
    sentiment: "positive",
    decision: "Reply received. Send her the Google review link, with a draft in her own words.",
    destination: "Google review link (one tap)",
  },
  unhappy: {
    kind: "unhappy",
    sentiment: "negative",
    decision: "Reply received. Send her the same Google review link, and alert the owner today.",
    destination: "Google review link + owner alert",
  },
};

export const googleReview: GoogleReview = {
  clientName: "Jenna Alvarez",
  stars: 5,
  suggestedBody:
    "Tall Pine fixed our AC the same day. Luis was on time, found the bad part fast and the house was cool again in an hour. Clear about the work and tidy. Would call them again.",
};

export const privateCatch: PrivateCatch = {
  clientName: "Rachel K.",
  concern: "Tech arrived almost 2 hours after the window",
  ownerAction: "Owner calls her personally to apologize",
  alertLines: [
    "Rachel K. wasn't fully happy today",
    "Issue: tech arrived almost 2 hours late",
    "She got the same review link as everyone",
    "Suggested: a personal call today",
  ],
};

export const results: ResultsSummary = {
  requestsSent: 42,
  reviewsGained: 9,
  ratingBefore: "4.6",
  ratingAfter: "4.7",
  ownerAlerts: 5,
  takeaway:
    "42 customers asked, 9 new reviews in a month. The owner heard from 5 unhappy customers the same day, while there was still time to make it right.",
};

export const aiReasoning: Record<AiStep, AiReasoning> = {
  route: {
    step: "route",
    title: "AI: reading the reply",
    lines: [
      "Reading Jenna's reply for tone and specifics.",
      "Sentiment: clearly positive. 'Great', 'on time', names her tech.",
      "Rule: every customer who replies gets the Google review link.",
      "Sending Jenna the one-tap link, with a draft in her own words.",
      "(A lukewarm or negative reply gets the same link, and also alerts the owner.)",
    ],
  },
  draft: {
    step: "draft",
    title: "AI: drafting the review",
    lines: [
      "Writing a short review in Jenna's own voice, not a template.",
      "Working in the specifics she mentioned: on time, the bad part, cool in an hour.",
      "Keeping it honest and natural, no exaggeration.",
      "Attaching a one-tap link so posting takes five seconds.",
    ],
  },
};
