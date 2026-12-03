import {
  FOUNDING_SLOTS_OPEN,
  foundingOffer,
  foundingSlotStates,
  sprintCredit,
} from "../../data/offers";
import "./startup.css";

/**
 * Stands where testimonials will go. TODO(brian): add real founding-client
 * testimonials here as they arrive. Never add a quote, a name or a result that
 * a client did not give. The section leaves the page when no spot is open.
 */
const FoundingClients = () =>
  foundingOffer && (
    <section className="su-section">
      <div className="container">
        <div className="su-inner su-ticket">
          <div className="su-ticket-side">
            <h2 className="su-title">Founding clients</h2>
            <div>
              {/* One circle for each founding spot: dashed while it is open.
                  The circles are decoration; the one line under them says it. */}
              <div className="su-slots" aria-hidden="true">
                {foundingSlotStates().map((state, i) => (
                  <span
                    key={i}
                    className={state === "taken" ? "su-slot su-slot-taken" : "su-slot"}
                  >
                    {i + 1}
                  </span>
                ))}
              </div>
              <p className="su-ticket-label">
                <strong>
                  {FOUNDING_SLOTS_OPEN} founding {FOUNDING_SLOTS_OPEN === 1 ? "spot" : "spots"}{" "}
                  open.
                </strong>
              </p>
            </div>
          </div>
          <div className="su-ticket-main">
            <p className="su-ticket-terms">{foundingOffer.terms}</p>
            <p>{sprintCredit}</p>
          </div>
        </div>
      </div>
    </section>
  );

export default FoundingClients;
