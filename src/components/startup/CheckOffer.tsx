import { FaCheck } from "react-icons/fa";
import { check, usd } from "../../data/offers";
import PayButton from "./PayButton";
import "./startup.css";

interface CheckOfferProps {
  /** The heading level of the offer's name. */
  heading?: "h2" | "h3";
}

/** The AI Cost and Observability Check: the step between the call and the Sprint. */
const CheckOffer = ({ heading: Heading = "h3" }: CheckOfferProps) => (
  <div className="su-step-card su-check">
    <div className="su-step-head">
      <Heading>{check.name}</Heading>
      <span className="su-price">
        {usd(check.price)} <span className="su-price-unit">fixed</span>
      </span>
    </div>
    <p>{check.line}</p>
    <ul className="su-checklist">
      {check.bullets.map((item) => (
        <li key={item}>
          <FaCheck aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
    <p className="su-note su-note-credit">{check.creditNote}</p>
    <PayButton href={check.checkoutUrl} label={check.ctaLabel} />
  </div>
);

export default CheckOffer;
