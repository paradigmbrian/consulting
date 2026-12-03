import type { ReactNode } from "react";
import Link from "next/link";
import {
  FaCalendarCheck,
  FaChartLine,
  FaCheck,
  FaComments,
  FaProjectDiagram,
} from "react-icons/fa";
import { buildProject, CAPACITY, retainer, sprint, sprintCredit, usd } from "../data/offers";
import { servicePath } from "../data/services";
import CaseStudy from "./startup/CaseStudy";
import FinalCta from "./startup/FinalCta";
import FoundingTerm from "./startup/FoundingTerm";
import HeroCard from "./startup/HeroCard";
import IconCard from "./startup/IconCard";
import PageHero from "./startup/PageHero";
import "./startup/startup.css";

/** One icon for each thing the retainer includes, in the order of offers.ts. */
const includeIcons: ReactNode[] = [
  <FaCalendarCheck key="call" />,
  <FaComments key="slack" />,
  <FaChartLine key="reviews" />,
  <FaProjectDiagram key="architecture" />,
];

const FractionalAiLead = () => (
  <>
    <PageHero
      eyebrow={retainer.name}
      title="An AI lead on your side, without the full-time hire"
      subtitle="For startups that need someone to think through AI with every month, and can't justify a $200K+ hire yet."
      note={`${usd(retainer.monthlyPrice)} a month. I take at most ${CAPACITY.retainers} retainer clients at a time.`}
      aside={
        <HeroCard
          label={retainer.name}
          title="What you get each month"
          items={retainer.includes.map((item) => item.title)}
          figure={usd(retainer.monthlyPrice)}
          figureUnit="/ month"
        />
      }
    />

    <section className="su-section">
      <div className="container">
        <div className="su-inner">
          <h2 className="su-title">What&apos;s included</h2>
          <ul className="su-cards su-body">
            {retainer.includes.map((item, i) => (
              <IconCard
                key={item.title}
                icon={includeIcons[i] ?? <FaCheck />}
                index={i}
                title={item.title}
              >
                {item.detail}
              </IconCard>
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
        <div className="su-inner">
          <h2 className="su-title">Price</h2>
          <div className="su-price-panel su-band su-body">
            <p className="su-price-figure">
              {usd(retainer.monthlyPrice)} <span className="su-price-unit">per month</span>
            </p>
            <FoundingTerm />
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
          <p className="su-eyebrow">For retainer clients</p>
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
