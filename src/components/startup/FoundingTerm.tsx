import { foundingOffer } from "../../data/offers";

/** The founding deal as one line of a `.su-terms` list. Renders nothing when no spot is open. */
const FoundingTerm = () =>
  foundingOffer && (
    <li>
      <strong>Founding clients ({foundingOffer.label}):</strong> {foundingOffer.terms}
    </li>
  );

export default FoundingTerm;
