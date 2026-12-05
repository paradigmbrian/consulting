import Link from "next/link";
import { buildProject, CAPACITY, retainer, sprint, sprintCredit, usd } from "../data/offers";
import { servicePath } from "../data/services";
import BookCallButton from "./BookCallButton";
import CaseStudy from "./startup/CaseStudy";
import FinalCta from "./startup/FinalCta";
import HeroCard from "./startup/HeroCard";
import PageHero from "./startup/PageHero";
import RetainerTiers from "./startup/RetainerTiers";
import "./startup/startup.css";

const FractionalAiLead = () => (
  <>
    <PageHero
      eyebrow={retainer.name}
      title="An AI lead on your side, without the full-time hire"
      subtitle="For startups that need someone to think through AI with every month, and can't justify a $200K+ hire yet."
      note={`From ${usd(retainer.monthlyPrice)} a month. I take at most ${CAPACITY.retainers} retainer clients at a time.`}
      aside={
        <HeroCard
          label={retainer.name}
          title="What you get each month"
          items={retainer.rows.filter((row) => row.lead !== false).map((row) => row.label)}
          figure={`From ${usd(retainer.monthlyPrice)}`}
          figureUnit="/ month"
        />
      }
    />

    <section className="su-section">
      <div className="container">
        <div className="su-inner">
          <div className="su-head">
            <h2 className="su-title">Two tiers</h2>
            <p className="su-lede">
              Lead is the standing retainer. Lead Plus adds weekly calls, hiring
              help and board prep, for one client at a time.
            </p>
          </div>
          <RetainerTiers heading="h3" />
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
                do hire, Lead Plus includes help writing the role and running
                interviews.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="su-section">
      <div className="container">
        <div className="su-inner">
          <h2 className="su-title">How it starts</h2>
          <div className="su-price-panel su-band su-body">
            <ul className="su-terms">
              <li>
                <strong>Start with the Sprint:</strong> the{" "}
                <Link href={servicePath("ai-strategy-sprint")} className="su-text-link">
                  {sprint.name}
                </Link>{" "}
                gives us both the plan.
              </li>
              <li>
                <strong>Sprint credit:</strong> {sprintCredit}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="su-section su-section-alt">
      <div className="container">
        <div className="su-inner su-prose">
          <p className="su-eyebrow">{buildProject.audience}</p>
          <h2 className="su-title">
            {buildProject.name}, from {usd(buildProject.fromPrice)}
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
          <div className="su-pay">
            <BookCallButton label={buildProject.ctaLabel} />
          </div>
        </div>
      </div>
    </section>

    <CaseStudy tone="light" />

    <FinalCta
      title="Start with 20 minutes"
      body="Tell me where your AI work stands. I'll tell you if a retainer makes sense, or if the Sprint alone is enough."
    />
  </>
);

export default FractionalAiLead;
