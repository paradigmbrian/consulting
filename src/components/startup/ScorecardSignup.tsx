import { SCORECARD_FORM_ACTION, SCORECARD_SIGNUP_ENABLED } from "../../data/site";
import "./startup.css";

/**
 * The Startup AI Scorecard signup. Renders nothing until
 * SCORECARD_SIGNUP_ENABLED is true, so the live site never shows a form that
 * goes nowhere. TODO(brian): choose a form provider and set
 * SCORECARD_FORM_ACTION in data/site.ts. A plain HTML form post keeps this a
 * server component; the provider handles delivery of the scorecard.
 */
const ScorecardSignup = () => {
  if (!SCORECARD_SIGNUP_ENABLED) return null;

  return (
    <section id="scorecard" className="su-section su-anchor">
      <div className="container">
        <div className="su-inner-narrow su-center">
          <h2 className="su-title">Free: the Startup AI Scorecard</h2>
          <p className="su-lede">
            20 yes/no questions on strategy, spend and observability. It takes
            about five minutes, and you see where the gaps are.
          </p>
          <form className="su-scorecard-form" action={SCORECARD_FORM_ACTION} method="post">
            <label htmlFor="scorecard-email">Work email</label>
            <input
              id="scorecard-email"
              name="email"
              type="email"
              placeholder="you@yourstartup.com"
              autoComplete="email"
              required
            />
            <button type="submit" className="su-btn">
              Send me the scorecard
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ScorecardSignup;
