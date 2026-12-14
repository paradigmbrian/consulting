import {
  FaSpa,
  FaSms,
  FaCodeBranch,
  FaStar,
  FaBell,
  FaChartLine,
} from "react-icons/fa";
import type { DemoStep } from "../shared/types";

export const steps: DemoStep[] = [
  { id: "appointment", label: "Appointment done", Icon: FaSpa },
  { id: "request", label: "Request the review", Icon: FaSms },
  { id: "route", label: "Read & route", Icon: FaCodeBranch, isAi: true },
  { id: "google", label: "Review link sent", Icon: FaStar, isAi: true },
  { id: "caught", label: "Unhappy: owner alerted", Icon: FaBell },
  { id: "results", label: "Results", Icon: FaChartLine },
];
