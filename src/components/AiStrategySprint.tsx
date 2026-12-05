import type { ReactNode } from "react";
import Link from "next/link";
import {
  FaChalkboardTeacher,
  FaChartPie,
  FaCheck,
  FaFileAlt,
  FaListOl,
  FaPhoneAlt,
  FaShieldAlt,
} from "react-icons/fa";
import {
  CAPACITY,
  checkCredit,
  retainer,
  session,
  sprint,
  sprintCredit,
  usd,
} from "../data/offers";
import { SCORECARD_PATH } from "../data/scorecard";
import { servicePath } from "../data/services";
import SessionButton from "./startup/SessionButton";
import CaseStudy, { CASE_STUDY_ID } from "./startup/CaseStudy";
import CheckOffer from "./startup/CheckOffer";
import FinalCta from "./startup/FinalCta";
import HeroCard from "./startup/HeroCard";
import IconCard from "./startup/IconCard";
import { shortTitle } from "./startup/shortTitle";
import PageHero from "./startup/PageHero";
import PayButton from "./startup/PayButton";
import "./startup/startup.css";

/** One icon for each Sprint deliverable, in the order of offers.ts. */
const deliverableIcons: ReactNode[] = [
  <FaPhoneAlt key="kickoff" />,
  <FaChartPie key="spend" />,
  <FaListOl key="roadmap" />,
  <FaShieldAlt key="readiness" />,
  <FaFileAlt key="one-pager" />,
  <FaChalkboardTeacher key="walkthrough" />,
];

const AiStrategySprint = () => (
  <>
    <PageHero
      eyebrow={sprint.name}
      title={sprint.headline}
      subtitle="Two weeks, one fixed fee. A review of what you use, what it costs and what it returns. You finish with a ranked roadmap and a recommended first build."
      note={`${usd(sprint.price)} fixed. I run ${CAPACITY.sprints} sprint at a time.`}
      aside={
        <HeroCard
          label={sprint.name}
          title="What you finish with"
          items={sprint.deliverables.map((item) => shortTitle(item.title))}
          figure={usd(sprint.price)}
          figureUnit="fixed"
          note="Full refund guarantee"
        />
      }
    />

    <section className="su-section">
      <div className="container">
        <div className="su-inner su-prose">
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
          <p className="su-lede su-proof">
            {sprint.proof}{" "}
            <a href={`#${CASE_STUDY_ID}`} className="su-text-link">
              Read the case study
            </a>
          </p>
          <ol className="su-cards su-cards-3 su-body">
            {sprint.deliverables.map((item, i) => (
              <IconCard
                key={item.title}
                icon={deliverableIcons[i] ?? <FaCheck />}
                index={i}
                title={item.title}
              >
                {item.detail}
              </IconCard>
            ))}
          </ol>
        </div>
      </div>
    </section>

    <section className="su-section">
      <div className="container">
        <div className="su-inner">
          <h2 className="su-title">Price</h2>
          <div className="su-price-panel su-band su-body">
            <p className="su-price-figure">
              {usd(sprint.price)} <span className="su-price-unit">fixed fee</span>
            </p>
            <ul className="su-terms">
              <li>
                <strong>Guarantee:</strong> {sprint.guarantee}
              </li>
              <li>{checkCredit}</li>
              <li>
                <strong>Sprint credit:</strong> {sprintCredit}
              </li>
            </ul>
            <PayButton href={sprint.checkoutUrl} label={sprint.ctaLabel} tone="amber" />
          </div>
        </div>
      </div>
    </section>

    <section className="su-section su-section-alt">
      <div className="container">
        <div className="su-inner">
          <p className="su-eyebrow">A smaller first step</p>
          <CheckOffer heading="h2" />
          <div className="su-extras su-extras-after">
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
              <SessionButton />
            </div>
          </div>
        </div>
      </div>
    </section>

    <CaseStudy tone="light" />

    <section className="su-section su-section-slim">
      <div className="container">
        <div className="su-inner">
          <Link href={SCORECARD_PATH} className="su-step-link">
            Not sure you need a Sprint? Take the free scorecard first →
          </Link>
        </div>
      </div>
    </section>

    <FinalCta
      title="Find out if the Sprint fits"
      body="The call is free and takes 20 minutes. I'll tell you what I'd look at first, and if the Sprint is the wrong tool, I'll say so."
    />
  </>
);

export default AiStrategySprint;
