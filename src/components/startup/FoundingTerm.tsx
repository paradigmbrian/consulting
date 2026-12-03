import { foundingOffer } from "../../data/offers";
import "./startup.css";

/**
 * The founding deal as one amber block, worded the same on every page. Renders
 * nothing when no spot is open.
 */
const FoundingTerm = () =>
  foundingOffer && (
    <div className="su-note su-founding-block">
      <p className="su-founding-block-title">Founding clients: {foundingOffer.label}</p>
      <p>{foundingOffer.terms}</p>
    </div>
  );

export default FoundingTerm;
