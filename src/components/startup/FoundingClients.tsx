import { foundingOffer, sprintCredit } from "../../data/offers";
import "./startup.css";

/**
 * Stands where testimonials will go. TODO(brian): add real founding-client
 * testimonials here as they arrive. Never add a quote, a name or a result that
 * a client did not give. The section leaves the page when no spot is open.
 */
const FoundingClients = () =>
  foundingOffer && (
    <section className="su-section su-section-alt">
      <div className="container">
        <div className="su-inner-narrow">
          <h2 className="su-title">Founding clients</h2>
          <div className="su-founding su-body">
            <p>
              <strong>{foundingOffer.label}.</strong>
            </p>
            <p>{foundingOffer.terms}</p>
            <p>{sprintCredit}</p>
          </div>
        </div>
      </div>
    </section>
  );

export default FoundingClients;
