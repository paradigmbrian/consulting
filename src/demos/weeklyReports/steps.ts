import {
  FaDatabase,
  FaBrain,
  FaPenFancy,
  FaEnvelope,
  FaFlag,
  FaChartLine,
} from "react-icons/fa";
import type { DemoStep } from "../shared/types";

export const steps: DemoStep[] = [
  { id: "data", label: "The week's raw numbers", Icon: FaDatabase },
  { id: "analyze", label: "Read the week", Icon: FaBrain, isAi: true },
  { id: "write", label: "Write the report", Icon: FaPenFancy, isAi: true },
  { id: "deliver", label: "Email the owner", Icon: FaEnvelope },
  { id: "act", label: "Flag it for the owner", Icon: FaFlag },
  { id: "results", label: "After twelve Mondays", Icon: FaChartLine },
];
