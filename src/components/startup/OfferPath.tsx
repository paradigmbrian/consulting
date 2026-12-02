import Link from "next/link";
import {
  buildSprint,
  FOUNDING_SLOTS,
  retainer,
  session,
  sprint,
  usd,
} from "../../data/offers";
import { servicePath } from "../../data/services";
import "./startup.css";

/** "Kickoff call (60 minutes)" → "Kickoff call": the home page keeps it short. */
const short = (title: string): string => title.replace(/ \(.*\)$/, "");

const OfferPath = () => (
  <section id="path" className="su-section su-anchor">
    <div className="container">
      <div className="su-inner">
        <h2 className="su-title">One path</h2>
        <p className="su-lede">
          Start with a free call. If there is a fit, the Sprint gives you the
          plan. If you want me to stay on after that, the retainer is the next
          step.
        </p>

        <ol className="su-path su-body">
          <li className="su-step">
            <span className="su-step-number" aria-hidden="true">1</span>
            <div className="su-step-body">
              <div className="su-step-head">
                <h3>Free 20-minute AI strategy call</h3>
                <span className="su-price">Free</span>
              </div>
              <p>Tell me where you are. I&apos;ll tell you what I&apos;d look at first.</p>
            </div>
          </li>

          <li className="su-step">
            <span className="su-step-number" aria-hidden="true">2</span>
            <div className="su-step-body">
              <div className="su-step-head">
                <h3>{sprint.name}</h3>
                <span className="su-price">{usd(sprint.price)} fixed</span>
              </div>
              <p>
                Two weeks. You finish with a plan you can show your board and
                your team can build from.
              </p>
              <ul className="su-checklist">
                {sprint.deliverables.map((item) => (
                  <li key={item.title}>{short(item.title)}</li>
                ))}
              </ul>
              <ul className="su-terms">
                <li>
                  <strong>Guarantee:</strong> if the roadmap isn&apos;t worth more
                  than you paid, you get a full refund.
                </li>
                <li>
                  <strong>Founding price:</strong> {usd(sprint.foundingPrice)} for
                  the first {FOUNDING_SLOTS} clients, in exchange for a
                  testimonial.
                </li>
              </ul>
              <Link href={servicePath("ai-strategy-sprint")} className="su-step-link">
                See what the Sprint covers →
              </Link>
            </div>
          </li>

          <li className="su-step">
            <span className="su-step-number" aria-hidden="true">3</span>
            <div className="su-step-body">
              <div className="su-step-head">
                <h3>{retainer.name}</h3>
                <span className="su-price">{usd(retainer.monthlyPrice)} / month</span>
              </div>
              <p>
                A staff AI engineer on call for the decisions that are too big
                to guess on.
              </p>
              <ul className="su-checklist">
                {retainer.includes.map((item) => (
                  <li key={item.title}>{item.title}</li>
                ))}
              </ul>
              <ul className="su-terms">
                <li>
                  <strong>Sprint credit:</strong> the Sprint fee counts toward
                  your first month if you continue within{" "}
                  {sprint.creditWindowDays} days.
                </li>
              </ul>
              <Link href={servicePath("fractional-ai-lead")} className="su-step-link">
                See how the retainer works →
              </Link>
            </div>
          </li>
        </ol>

        <div className="su-extras">
          <div className="su-extra">
            <p className="su-extra-label">For retainer clients</p>
            <h3>
              {buildSprint.name}, from {usd(buildSprint.fromPrice)}
            </h3>
            <p>
              I ship one AI feature or your observability setup. One build at a
              time.
            </p>
          </div>
          <div className="su-extra">
            <p className="su-extra-label">Not ready yet?</p>
            <h3>
              {session.name}, {usd(session.price)}
            </h3>
            <p>One working session on your biggest AI question, with a written summary.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default OfferPath;
