import {
  FaBolt,
  FaPenFancy,
  FaClipboardList,
  FaPaperPlane,
  FaCalendarCheck,
  FaChartLine,
} from "react-icons/fa";
import type { DemoStep } from "../shared/types";

export const steps: DemoStep[] = [
  { id: "signup", label: "New job agreed", Icon: FaBolt },
  { id: "compose", label: "Fill in the welcome", Icon: FaPenFancy, isAi: true },
  {
    id: "packet",
    label: "Permit and access details",
    Icon: FaClipboardList,
    isAi: true,
  },
  { id: "deliver", label: "Send to the customer", Icon: FaPaperPlane },
  { id: "schedule", label: "Confirm the visit window", Icon: FaCalendarCheck },
  { id: "results", label: "Results", Icon: FaChartLine },
];
