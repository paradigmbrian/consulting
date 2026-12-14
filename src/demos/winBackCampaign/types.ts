export interface Company {
  name: string;
  services: string[];
  winBackWindow: string;
  listSource: string;
  listSize: number;
}

export interface CustomerRecord {
  id: string;
  name: string;
  lastVisitLabel: string;
  lastService: string;
  contact: string;
}

export interface Segment {
  id: string;
  label: string;
  criteria: string;
  count: number;
  winnable: boolean;
}

export interface DroppedSummary {
  dropped: number;
  reasons: string[];
}

export interface Offer {
  headline: string;
  detail: string;
  channel: string;
}

export interface DraftMessage {
  customerId: string;
  channel: string;
  body: string;
}

export interface Reply {
  customerId: string;
  fromName: string;
  channel: string;
  body: string;
  receivedLabel: string;
}

export interface Booking {
  customerId: string;
  service: string;
  when: string;
  value: string;
  /** The person at the office who called the customer and booked the visit. */
  bookedBy: string;
  technician: string;
}

export interface ResultsSummary {
  contacted: number;
  delivered: number;
  replied: number;
  booked: number;
  revenueRecovered: string;
  takeaway: string;
}

export type AiStep = "segment" | "offer";

export interface AiReasoning {
  step: AiStep;
  title: string;
  lines: string[];
}

export interface WorkflowProvider {
  getCompany(): Company;
  getCustomers(): CustomerRecord[];
  getSegments(): Segment[];
  getDroppedSummary(): DroppedSummary;
  getOffer(): Offer;
  getMessage(customerId: string): DraftMessage;
  getReply(customerId: string): Reply;
  getBooking(customerId: string): Booking;
  getResults(): ResultsSummary;
  getFeaturedCustomerId(): string;
  getAiReasoning(step: AiStep): AiReasoning;
}
