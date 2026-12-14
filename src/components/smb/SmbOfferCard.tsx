import { FaCheck } from "react-icons/fa";
import { usd } from "../../data/offers";
import { smbCta, type SmbOffer } from "../../data/smbOffers";
import BookCallButton from "../BookCallButton";
import PayButton from "../startup/PayButton";
import "../startup/startup.css";
import "./smb.css";

interface SmbOfferCardProps {
  offer: SmbOffer;
  /** The heading level of the offer's name. */
  heading?: "h2" | "h3";
  /** Is the offer sold online? Defaults to its flag in smbOffers.ts; a test passes both. */
  enabled?: boolean;
}

/** The button of an offer: its Stripe link when it is sold online, otherwise the free call. */
export const SmbOfferButton = ({
  offer,
  enabled,
  tone = "blue",
}: {
  offer: SmbOffer;
  enabled?: boolean;
  tone?: "blue" | "amber";
}) => {
  const cta = smbCta(offer, enabled);
  return cta.kind === "pay" ? (
    <PayButton href={cta.href} label={cta.label} tone={tone} />
  ) : (
    <div className="su-pay">
      <BookCallButton campaign="smb" label={cta.label} tone={tone} />
    </div>
  );
};

/** One offer: name, price, what you get, the note and the button. */
const SmbOfferCard = ({ offer, heading: Heading = "h3", enabled }: SmbOfferCardProps) => (
  <div className="su-step-card smb-offer" id={offer.key === "check" ? "lead-leak-check" : undefined}>
    <div className="su-step-head">
      <Heading>{offer.name}</Heading>
      <span className="su-price">
        {usd(offer.price)}
        {offer.priceUnit && (
          <span className="su-price-unit">
            {offer.priceUnit.startsWith("/") ? offer.priceUnit : ` ${offer.priceUnit}`}
          </span>
        )}
      </span>
    </div>
    <p>{offer.line}</p>
    <ul className="su-checklist">
      {offer.bullets.map((item) => (
        <li key={item}>
          <FaCheck aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
    <p className="su-note su-note-credit">{offer.note}</p>
    <SmbOfferButton offer={offer} enabled={enabled} />
  </div>
);

export default SmbOfferCard;
