import { FaCalendarAlt } from "react-icons/fa";
import { CALENDLY_URL, CTA_LABEL } from "../data/site";
import "./startup/startup.css";

interface BookCallButtonProps {
  size?: "default" | "large";
}

/** The one call to action. The label and the URL come from data/site.ts. */
const BookCallButton = ({ size = "default" }: BookCallButtonProps) => (
  <a
    href={CALENDLY_URL}
    className={size === "large" ? "su-btn su-btn-large" : "su-btn"}
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaCalendarAlt className="su-btn-icon" aria-hidden="true" />
    {CTA_LABEL}
  </a>
);

export default BookCallButton;
