import { FaCalendarAlt } from "react-icons/fa";
import { session } from "../../data/offers";
import PayButton from "./PayButton";

/** The paid 90-minute session: pay on Stripe first, then pick a time there. */
const SessionButton = () => (
  <PayButton
    href={session.checkoutUrl}
    label={session.ctaLabel}
    note={session.ctaNote}
    icon={<FaCalendarAlt />}
  />
);

export default SessionButton;
