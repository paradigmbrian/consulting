import Link from "next/link";
import { FaCheck, FaReceipt, FaShieldAlt } from "react-icons/fa";
import {
  buildProject,
  checkCredit,
  retainer,
  session,
  sprint,
  sprintCredit,
  usd,
} from "../../data/offers";
import { servicePath } from "../../data/services";
import BookCallButton from "../BookCallButton";
import { CASE_STUDY_ID } from "./CaseStudy";
import CheckOffer from "./CheckOffer";
import PayButton from "./PayButton";
import RetainerTiers from "./RetainerTiers";
import SessionButton from "./SessionButton";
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
            Start with a free call. The Check shows what your AI costs. The
            Sprint gives you the plan. If you want me to stay on after that, the
            retainer is the next step.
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
              <span className="su-step-number">2</span>
            </div>
            <div className="su-step-body">
              <CheckOffer />
            </div>
          </li>

          <li className="su-step">
            <div className="su-step-rail" aria-hidden="true">
              <span className="su-step-number su-step-number-key">3</span>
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
                <p>{sprint.headline}</p>
                <p className="su-proof">
                  {sprint.proof}{" "}
                  <a href={`#${CASE_STUDY_ID}`} className="su-text-link">
                    Read the case study
                  </a>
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
                  <div className="su-note su-note-guarantee">
                    <FaReceipt aria-hidden="true" />
                    <p>{checkCredit}</p>
                  </div>
                </div>
                <PayButton href={sprint.checkoutUrl} label={sprint.ctaLabel} tone="amber" />
                <Link href={servicePath("ai-strategy-sprint")} className="su-step-link">
                  See what the Sprint covers →
                </Link>
              </div>
            </div>
          </li>

          <li className="su-step">
            <div className="su-step-rail" aria-hidden="true">
              <span className="su-step-number">4</span>
            </div>
            <div className="su-step-body">
              <div className="su-step-card su-step-outline">
                <div className="su-step-head">
                  <h3>{retainer.name}</h3>
                  <span className="su-price">
                    <span className="su-price-unit">from</span> {usd(retainer.monthlyPrice)}{" "}
                    <span className="su-price-unit">/ month</span>
                  </span>
                </div>
                <p>
                  Hands-on AI help on call for the decisions that are too big to
                  guess on. Two tiers.
                </p>
                <RetainerTiers heading="h4" />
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
            <p className="su-extra-label">{buildProject.audience}</p>
            <h3>
              {buildProject.name}, from {usd(buildProject.fromPrice)}
            </h3>
            <p>
              I ship one AI feature or your observability setup. One build at a
              time.
            </p>
            <div className="su-pay">
              <BookCallButton label={buildProject.ctaLabel} />
            </div>
          </div>
          <div className="su-extra">
            <p className="su-extra-label">Not ready yet?</p>
            <h3>
              {session.name}, {usd(session.price)}
            </h3>
            <p>One working session on your biggest AI question, with a written summary.</p>
            <SessionButton />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default OfferPath;
