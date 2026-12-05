import type { ReactNode } from "react";
import { FaCreditCard } from "react-icons/fa";
import "./startup.css";

interface PayButtonProps {
  /** A Stripe payment link from data/offers.ts. */
  href: string;
  /** States the price, so nobody meets it by surprise. */
  label: string;
  note?: string;
  /** Blue on light grounds, amber on dark ones. */
  tone?: "blue" | "amber";
  icon?: ReactNode;
}

/**
 * A buy button: it opens a Stripe payment page in the same tab, on purpose.
 * It is NOT the free call: that one is BookCallButton.
 */
const PayButton = ({ href, label, note, tone = "blue", icon }: PayButtonProps) => (
  <div className="su-pay">
    <a href={href} className={tone === "amber" ? "su-btn su-btn-amber" : "su-btn"}>
      <span className="su-btn-icon" aria-hidden="true">
        {icon ?? <FaCreditCard />}
      </span>
      {label}
    </a>
    {note && <p className="su-btn-note">{note}</p>}
  </div>
);

export default PayButton;
