import {
  FaBolt,
  FaCopy,
  FaFlag,
  FaFileInvoiceDollar,
  FaChartLine,
} from "react-icons/fa";
import type { DemoStep } from "../shared/types";

export const steps: DemoStep[] = [
  { id: "intake", label: "The job is entered once", Icon: FaBolt },
  { id: "map", label: "Copy it for QuickBooks", Icon: FaCopy, isAi: true },
  { id: "reconcile", label: "Flag the double customer", Icon: FaFlag, isAi: true },
  { id: "push", label: "Save customer and invoice", Icon: FaFileInvoiceDollar },
  { id: "results", label: "Results", Icon: FaChartLine },
];
