import Link from "next/link";
import { CAPACITY, FOUNDING_SLOTS, retainer, session, sprint, usd } from "../data/offers";
import { servicePath } from "../data/services";
import CaseStudy from "./startup/CaseStudy";
import FinalCta from "./startup/FinalCta";
import PageHero from "./startup/PageHero";
import "./startup/startup.css";

const AiStrategySprint = () => (
  <>
    <PageHero
      eyebrow={sprint.name}
      title="Two weeks to an AI plan you can show your board"
      subtitle="A fixed-fee review of what you use, what it costs and what it returns. You finish with a ranked roadmap and a recommended first build."
      note={`${usd(sprint.price)} fixed. I run ${CAPACITY.sprints} sprint at a time.`}
    />

    <section className="su-section">
      <div className="container">
        <div className="su-inner-narrow su-prose">
          <h2 className="su-title">Who it&apos;s for</h2>
          <p className="su-body">
            Founders and CTOs at pre-seed to Series B startups who already use
            AI tools, or are trying to ship AI features, and can&apos;t yet say
            what the spend returns.
          </p>
          <p>
            The trigger is usually one of four things: the board asks for an AI
            plan, a competitor ships an AI feature, the AI bill surprises you,
            or an AI feature breaks in production.
          </p>
        </div>
      </div>
    </section>

    <section className="su-section su-section-alt">
      <div className="container">
        <div className="su-inner">
          <h2 className="su-title">What you get in {sprint.days} days</h2>
          <ol className="su-deliverables su-body">
            {sprint.deliverables.map((item) => (
              <li key={item.title} className="su-deliverable">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>

    <section className="su-section">
      <div className="container">
        <div className="su-inner-narrow">
          <h2 className="su-title">Price</h2>
          <div className="su-price-card su-body">
            <p className="su-price-figure">
              {usd(sprint.price)} <span className="su-price-unit">fixed fee</span>
            </p>
            <ul className="su-terms">
              <li>
                <strong>Founding price:</strong> {usd(sprint.foundingPrice)} for
                the first {FOUNDING_SLOTS} clients, in exchange for a testimonial.
              </li>
              <li>
                <strong>Guarantee:</strong> {sprint.guarantee}
              </li>
              <li>
                <strong>Credit:</strong> if you continue to the {retainer.name}{" "}
                retainer within {sprint.creditWindowDays} days, the Sprint fee
                counts toward your first month.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="su-section su-section-alt">
      <div className="container">
        <div className="su-inner">
          <div className="su-extras">
            <div className="su-extra">
              <p className="su-extra-label">After the Sprint</p>
              <h3>Build it yourself, or keep me on</h3>
              <p>
                Your team can build from the roadmap without me. If you want me
                to stay on, the next step is the{" "}
                <Link href={servicePath("fractional-ai-lead")} className="su-text-link">
                  {retainer.name} retainer
                </Link>
                .
              </p>
            </div>
            <div className="su-extra">
              <p className="su-extra-label">Not ready yet?</p>
              <h3>
                {session.name}, {usd(session.price)}
              </h3>
              <p>
                One working session on your biggest AI question, with a written
                summary. Ask for it on the free call.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CaseStudy />

    <FinalCta
      title="Find out if the Sprint fits"
      body="The call is free and takes 20 minutes. I'll tell you what I'd look at first, and if the Sprint is the wrong tool, I'll say so."
    />
  </>
);

export default AiStrategySprint;
