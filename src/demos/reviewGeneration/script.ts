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
  name: "Lumière Med Spa",
  category: "Aesthetics & skincare",
  ratingContext: "4.6★ on Google, and new bookings track that rating",
};

export const appointment: Appointment = {
  client: "Jenna Alvarez",
  service: "HydraFacial",
  provider: "Maya",
  timeLabel: "Today 1:30 PM",
};

export const request: ReviewRequest = {
  body: "Hi Jenna! It was so lovely seeing you at Lumière today. How was your visit?",
  delayLabel: "~2 hours later",
};

export const replies: Record<ReplyKind, ClientReply> = {
  happy: {
    kind: "happy",
    name: "Jenna Alvarez",
    service: "HydraFacial",
    body: "Obsessed!! My skin is glowing and Maya was amazing",
    sentiment: "positive",
    receivedLabel: "Replied 2h later",
  },
  unhappy: {
    kind: "unhappy",
    name: "Rachel K.",
    service: "Dermal filler",
    body: "It was fine. Front desk kept me waiting like 25 min though.",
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
    "Had the best HydraFacial with Maya at Lumière. My skin has never looked this good. Warm team, spotless space, and I already booked my next visit. Highly recommend!",
};

export const privateCatch: PrivateCatch = {
  clientName: "Rachel K.",
  concern: "Long front-desk wait (~25 min)",
  ownerAction: "Owner reaches out personally to apologize and comp her next visit",
  alertLines: [
    "Rachel K. wasn't fully happy today",
    "Issue: ~25-min front-desk wait",
    "She got the same review link as everyone",
    "Suggested: personal text + a comp to make it right",
  ],
};

export const results: ResultsSummary = {
  requestsSent: 42,
  reviewsGained: 27,
  ratingBefore: "4.6",
  ratingAfter: "4.8",
  ownerAlerts: 5,
  takeaway:
    "27 new reviews in a month and the rating up to 4.8. The owner heard from 5 unhappy clients the same day, while there was still time to make it right.",
};

export const aiReasoning: Record<AiStep, AiReasoning> = {
  route: {
    step: "route",
    title: "AI: reading the reply",
    lines: [
      "Reading Jenna's reply for tone and specifics.",
      "Sentiment: clearly positive. 'Obsessed', 'glowing', names her provider.",
      "Rule: every client who replies gets the Google review link.",
      "Sending Jenna the one-tap link, with a draft in her own words.",
      "(A lukewarm or negative reply gets the same link, and also alerts the owner.)",
    ],
  },
  draft: {
    step: "draft",
    title: "AI: drafting the review",
    lines: [
      "Writing a short review in Jenna's own voice, not a template.",
      "Working in the specifics she mentioned: HydraFacial, Maya, glowing skin.",
      "Keeping it honest and natural, no exaggeration.",
      "Attaching a one-tap link so posting takes five seconds.",
    ],
  },
};
