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
  WorkflowProvider,
} from "./types";
import {
  company,
  customers,
  segments,
  droppedSummary,
  offer,
  messages,
  reply,
  booking,
  results,
  featuredCustomerId,
  aiReasoning,
} from "./script";

class ScriptedWorkflowProvider implements WorkflowProvider {
  getCompany(): Company {
    return company;
  }

  getCustomers(): CustomerRecord[] {
    return customers;
  }

  getSegments(): Segment[] {
    return segments;
  }

  getDroppedSummary(): DroppedSummary {
    return droppedSummary;
  }

  getOffer(): Offer {
    return offer;
  }

  getMessage(customerId: string): DraftMessage {
    const found = messages.find((m) => m.customerId === customerId);
    if (!found) {
      throw new Error(`No message for customer ${customerId}`);
    }
    return found;
  }

  getReply(customerId: string): Reply {
    if (reply.customerId !== customerId) {
      throw new Error(`No reply for customer ${customerId}`);
    }
    return reply;
  }

  getBooking(customerId: string): Booking {
    if (booking.customerId !== customerId) {
      throw new Error(`No booking for customer ${customerId}`);
    }
    return booking;
  }

  getResults(): ResultsSummary {
    return results;
  }

  getFeaturedCustomerId(): string {
    return featuredCustomerId;
  }

  getAiReasoning(step: AiStep): AiReasoning {
    return aiReasoning[step];
  }
}

export const scriptedWorkflowProvider: WorkflowProvider =
  new ScriptedWorkflowProvider();
