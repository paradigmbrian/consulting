import {
  FaFileImport,
  FaFilter,
  FaFan,
  FaPaperPlane,
  FaInbox,
  FaChartLine,
} from "react-icons/fa";
import type { DemoStep } from "../shared/types";

export const steps: DemoStep[] = [
  { id: "import", label: "Customer list", Icon: FaFileImport },
  { id: "segment", label: "Who is overdue", Icon: FaFilter, isAi: true },
  { id: "offer", label: "Offer and message", Icon: FaFan, isAi: true },
  { id: "send", label: "Send", Icon: FaPaperPlane },
  { id: "replies", label: "Replies to the office", Icon: FaInbox },
  { id: "results", label: "Results", Icon: FaChartLine },
];
