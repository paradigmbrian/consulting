import { FOUNDING_SLOTS, sprint, usd } from "../../data/offers";
import "./startup.css";

/**
 * Stands where testimonials will go. TODO(brian): replace the second paragraph
 * with real founding-client testimonials as they arrive. Never add a quote, a
 * name or a result that a client did not give.
 */
const FoundingClients = () => (
  <section className="su-section su-section-alt">
    <div className="container">
      <div className="su-inner-narrow">
        <h2 className="su-title">Founding clients</h2>
        <div className="su-founding su-body">
          <p>
            I&apos;m taking {FOUNDING_SLOTS} founding clients. Each gets the Sprint
            for {usd(sprint.foundingPrice)} instead of {usd(sprint.price)}, in
            exchange for a testimonial.
          </p>
          <p>Their words will go here.</p>
        </div>
      </div>
    </div>
  </section>
);

export default FoundingClients;
