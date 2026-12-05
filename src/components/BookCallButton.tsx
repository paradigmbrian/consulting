import { FaCalendarAlt } from "react-icons/fa";
import { CALENDLY_URL, CTA_LABEL } from "../data/site";
import "./startup/startup.css";

interface BookCallButtonProps {
  size?: "default" | "large";
  /** Blue on light grounds, amber on dark ones. */
  tone?: "blue" | "amber";
  /**
   * Only for the two places where the call stands in for a buy button: the
   * Build Project ("Talk to me first") and a booked Lead Plus ("Join the
   * waitlist"). Every other button keeps CTA_LABEL.
   */
  label?: string;
}

/** The free call. The label and the URL come from data/site.ts. */
const BookCallButton = ({ size = "default", tone = "blue", label = CTA_LABEL }: BookCallButtonProps) => (
  <a
    href={CALENDLY_URL}
    className={["su-btn", size === "large" && "su-btn-large", tone === "amber" && "su-btn-amber"]
      .filter(Boolean)
      .join(" ")}
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaCalendarAlt className="su-btn-icon" aria-hidden="true" />
    {label}
  </a>
);

export default BookCallButton;
