import {
  FaDatabase,
  FaBrain,
  FaPenFancy,
  FaEnvelope,
  FaThumbtack,
  FaChartLine,
} from "react-icons/fa";
import type { DemoStep } from "../shared/types";

export const steps: DemoStep[] = [
  { id: "data", label: "The week's raw numbers", Icon: FaDatabase },
  { id: "analyze", label: "Read the week", Icon: FaBrain, isAi: true },
  { id: "write", label: "Write the report", Icon: FaPenFancy, isAi: true },
  { id: "deliver", label: "Email the owner", Icon: FaEnvelope },
  { id: "act", label: "Keep it in view", Icon: FaThumbtack },
  { id: "results", label: "After twelve Mondays", Icon: FaChartLine },
];
