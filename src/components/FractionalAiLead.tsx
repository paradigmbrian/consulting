import Link from "next/link";
import { buildSprint, CAPACITY, FOUNDING_SLOTS, retainer, sprint, usd } from "../data/offers";
import { servicePath } from "../data/services";
import CaseStudy from "./startup/CaseStudy";
import FinalCta from "./startup/FinalCta";
import PageHero from "./startup/PageHero";
import "./startup/startup.css";

const FractionalAiLead = () => (
  <>
    <PageHero
      eyebrow={retainer.name}
      title="A staff AI engineer on your side, without the full-time hire"
      subtitle="For startups that need someone to think through AI with every month, and can't justify a $200K+ hire yet."
      note={`${usd(retainer.monthlyPrice)} a month. I take at most ${CAPACITY.retainers} retainer clients at a time.`}
    />

    <section className="su-section">
      <div className="container">
        <div className="su-inner">
          <h2 className="su-title">What&apos;s included</h2>
          <ul className="su-deliverables su-body">
            {retainer.includes.map((item) => (
              <li key={item.title} className="su-deliverable">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="su-section su-section-alt">
      <div className="container">
        <div className="su-inner">
          <div className="su-extras">
            <div className="su-extra">
              <p className="su-extra-label">If you have a CTO</p>
              <h3>I work for the CTO</h3>
              <p>
                I&apos;m a sparring partner and an extra senior pair of hands. The
                CTO owns every decision.
              </p>
            </div>
            <div className="su-extra">
              <p className="su-extra-label">If you plan to hire</p>
              <h3>Get the plan now</h3>
              <p>
                A senior AI hire costs $200K+ and takes months to find. If you
                do hire, I&apos;ll write the job description.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="su-section">
      <div className="container">
        <div className="su-inner-narrow">
          <h2 className="su-title">Price</h2>
          <div className="su-price-card su-body">
            <p className="su-price-figure">
              {usd(retainer.monthlyPrice)} <span className="su-price-unit">per month</span>
            </p>
            <ul className="su-terms">
              <li>
                <strong>Founding price:</strong> {usd(retainer.foundingMonthlyPrice)}{" "}
                a month for the first {FOUNDING_SLOTS} clients, for their first{" "}
                {retainer.foundingMonths} months.
              </li>
              <li>
                <strong>Start with the Sprint:</strong> the{" "}
                <Link href={servicePath("ai-strategy-sprint")} className="su-text-link">
                  {sprint.name}
                </Link>{" "}
                gives us both the plan. Its fee counts toward your first month
                if you continue within {sprint.creditWindowDays} days.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="su-section su-section-alt">
      <div className="container">
        <div className="su-inner-narrow su-prose">
          <p className="wf-eyebrow su-title">For retainer clients</p>
          <h2 className="su-title">
            {buildSprint.name}, from {usd(buildSprint.fromPrice)}
          </h2>
          <p className="su-body">
            When the roadmap calls for a build your team has no room for, I ship
            it. One AI feature, or your observability setup: telemetry, cost
            tracking and alerting.
          </p>
          <p>
            Each build is scoped to fit my hours and has a fixed price. I take
            one build at a time.
          </p>
        </div>
      </div>
    </section>

    <CaseStudy />

    <FinalCta
      title="Start with 20 minutes"
      body="Tell me where your AI work stands. I'll tell you if a retainer makes sense, or if the Sprint alone is enough."
    />
  </>
);

export default FractionalAiLead;
