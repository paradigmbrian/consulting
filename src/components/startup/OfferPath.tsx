import Link from "next/link";
import { FaCheck, FaShieldAlt } from "react-icons/fa";
import {
  buildProject,
  retainer,
  session,
  sprint,
  sprintCredit,
  usd,
} from "../../data/offers";
import { servicePath } from "../../data/services";
import BookCallButton from "../BookCallButton";
import FoundingTerm from "./FoundingTerm";
import { shortTitle } from "./shortTitle";
import "./startup.css";

const Pills = ({ items }: { items: string[] }) => (
  <ul className="su-pills">
    {items.map((item) => (
      <li key={item} className="su-pill">
        <FaCheck aria-hidden="true" />
        {item}
      </li>
    ))}
  </ul>
);

const OfferPath = () => (
  <section id="path" className="su-section su-anchor">
    <div className="container">
      <div className="su-inner">
        <div className="su-head">
          <h2 className="su-title">One path</h2>
          <p className="su-lede">
            Start with a free call. If there is a fit, the Sprint gives you the
            plan. If you want me to stay on after that, the retainer is the next
            step.
          </p>
        </div>

        <ol className="su-path">
          <li className="su-step">
            <div className="su-step-rail" aria-hidden="true">
              <span className="su-step-number">1</span>
            </div>
            <div className="su-step-body">
              <div className="su-step-card">
                <div className="su-step-head">
                  <h3>Free 20-minute AI strategy call</h3>
                  <span className="su-price">Free</span>
                </div>
                <p>Tell me where you are. I&apos;ll tell you what I&apos;d look at first.</p>
              </div>
            </div>
          </li>

          <li className="su-step">
            <div className="su-step-rail" aria-hidden="true">
              <span className="su-step-number su-step-number-key">2</span>
            </div>
            <div className="su-step-body">
              {/* The Sprint is the offer the page sells: the dark feature panel. */}
              <div className="su-step-card su-step-feature su-band">
                <div className="su-step-head">
                  <h3>{sprint.name}</h3>
                  <span className="su-price">
                    {usd(sprint.price)} <span className="su-price-unit">fixed</span>
                  </span>
                </div>
                <p>
                  Two weeks. You finish with a plan you can show your board and
                  your team can build from.
                </p>
                <Pills items={sprint.deliverables.map((item) => shortTitle(item.title))} />
                <div className="su-notes">
                  <div className="su-note su-note-guarantee">
                    <FaShieldAlt aria-hidden="true" />
                    <p>
                      <strong>Guarantee:</strong> if the roadmap isn&apos;t worth
                      more than you paid, you get a full refund. Ask in writing
                      within {sprint.guaranteeWindowDays} days after the
                      walkthrough call.
                    </p>
                  </div>
                  <FoundingTerm />
                </div>
                <Link href={servicePath("ai-strategy-sprint")} className="su-step-link">
                  See what the Sprint covers →
                </Link>
              </div>
            </div>
          </li>

          <li className="su-step">
            <div className="su-step-rail" aria-hidden="true">
              <span className="su-step-number">3</span>
            </div>
            <div className="su-step-body">
              <div className="su-step-card su-step-outline">
                <div className="su-step-head">
                  <h3>{retainer.name}</h3>
                  <span className="su-price">
                    {usd(retainer.monthlyPrice)} <span className="su-price-unit">/ month</span>
                  </span>
                </div>
                <p>
                  Hands-on AI help on call for the decisions that are too big to
                  guess on.
                </p>
                <Pills items={retainer.includes.map((item) => item.title)} />
                <p className="su-note su-note-credit">
                  <strong>Sprint credit:</strong> {sprintCredit}
                </p>
                <Link href={servicePath("fractional-ai-lead")} className="su-step-link">
                  See how the retainer works →
                </Link>
              </div>
            </div>
          </li>
        </ol>

        <div className="su-extras">
          <div className="su-extra">
            <p className="su-extra-label">For retainer clients</p>
            <h3>
              {buildProject.name}, from {usd(buildProject.fromPrice)}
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
            <BookCallButton label={session.ctaLabel} />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default OfferPath;
