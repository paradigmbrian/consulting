import { FaCalendarAlt } from "react-icons/fa";
import { session } from "../../data/offers";
import "./startup.css";

/**
 * The paid 90-minute session: pay on Stripe first, then pick a time there.
 * It opens in the same tab, on purpose. It is NOT the free call: that one is
 * BookCallButton.
 */
const SessionButton = () => (
  <>
    <a href={session.checkoutUrl} className="su-btn">
      <FaCalendarAlt className="su-btn-icon" aria-hidden="true" />
      {session.ctaLabel}
    </a>
    <p className="su-btn-note">{session.ctaNote}</p>
  </>
);

export default SessionButton;
