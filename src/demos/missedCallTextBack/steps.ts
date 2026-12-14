import {
  FaPhoneSlash,
  FaSms,
  FaComments,
  FaUserCheck,
  FaBell,
  FaChartLine,
} from "react-icons/fa";
import type { DemoStep } from "../shared/types";

export const steps: DemoStep[] = [
  { id: "missed-call", label: "Missed call", Icon: FaPhoneSlash },
  { id: "text-back", label: "Instant text-back", Icon: FaSms },
  { id: "conversation", label: "Get the details", Icon: FaComments, isAi: true },
  { id: "handoff", label: "Hand to a person", Icon: FaUserCheck, isAi: true },
  { id: "owner-alert", label: "Owner alert", Icon: FaBell },
  { id: "results", label: "Results", Icon: FaChartLine },
];
