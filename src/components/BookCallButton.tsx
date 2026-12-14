import { FaCalendarAlt } from "react-icons/fa";
import { campaigns, type Campaign } from "../data/campaign";
import "./startup/startup.css";

interface BookCallButtonProps {
  size?: "default" | "large";
  /** Blue on light grounds, amber on dark ones. */
  tone?: "blue" | "amber";
  /**
   * Only for the two places where the call stands in for a buy button: the
   * Build Project ("Talk to me first") and a booked Lead Plus ("Join the
   * waitlist"). Every other button keeps the campaign's call label.
   */
  label?: string;
  /** Whose free call this is. Startup sections leave it out. */
  campaign?: Campaign;
}

/** The free call. The label and the URL come from the campaign (data/campaign.ts). */
const BookCallButton = ({
  size = "default",
  tone = "blue",
  campaign = "startup",
  label = campaigns[campaign].callLabel,
}: BookCallButtonProps) => (
  <a
    href={campaigns[campaign].callUrl}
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
