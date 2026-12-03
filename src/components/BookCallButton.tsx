import { FaCalendarAlt } from "react-icons/fa";
import { CALENDLY_URL, CTA_LABEL } from "../data/site";
import "./startup/startup.css";

interface BookCallButtonProps {
  size?: "default" | "large";
  /** Blue on light grounds, amber on dark ones. */
  tone?: "blue" | "amber";
  /**
   * Only for the 90-minute session ("Book a session"). Every other button keeps
   * the one label, CTA_LABEL. The link is always the same 20-minute call.
   */
  label?: string;
}

/** The call to action. The label and the URL come from data/site.ts. */
const BookCallButton = ({ size = "default", tone = "blue", label }: BookCallButtonProps) => (
  <a
    href={CALENDLY_URL}
    className={["su-btn", size === "large" && "su-btn-large", tone === "amber" && "su-btn-amber"]
      .filter(Boolean)
      .join(" ")}
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaCalendarAlt className="su-btn-icon" aria-hidden="true" />
    {label ?? CTA_LABEL}
  </a>
);

export default BookCallButton;
