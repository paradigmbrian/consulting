export interface Business {
  name: string;
  trades: string[];
  phone: string;
  context: string;
}

export interface MissedCall {
  callerName: string;
  number: string;
  timeLabel: string;
  ringNote: string;
}

export interface AutoText {
  body: string;
  responseSeconds: number;
}

export interface SmsTurn {
  id: string;
  from: "business" | "caller";
  body: string;
  timeLabel: string;
}

export interface QualifiedLead {
  problem: string;
  urgency: string;
  address: string;
  callbackNumber: string;
}

export interface Handoff {
  summary: string;
  sentTo: string;
  callbackWithin: string;
  note: string;
}

export interface OwnerAlert {
  title: string;
  lines: string[];
}

export interface ResultsSummary {
  missedCalls: number;
  textedBack: number;
  leftDetails: number;
  takeaway: string;
}

export type AiStep = "conversation" | "handoff";

export interface AiReasoning {
  step: AiStep;
  title: string;
  lines: string[];
}

export interface WorkflowProvider {
  getBusiness(): Business;
  getMissedCall(): MissedCall;
  getAutoText(): AutoText;
  getConversation(): SmsTurn[];
  getQualified(): QualifiedLead;
  getHandoff(): Handoff;
  getOwnerAlert(): OwnerAlert;
  getResults(): ResultsSummary;
  getAiReasoning(step: AiStep): AiReasoning;
}
