import type { ReactNode } from "react";
import { campaignAnchor } from "../data/campaign";
import Link from "next/link";
import { FaCoins, FaCompass, FaShieldAlt } from "react-icons/fa";
import { PRIVACY_PATH, PRIVACY_TITLE } from "../data/privacy";
import { CALENDLY_URL, CTA_LABEL, SITE_SHORT_NAME } from "../data/site";
import IconCard from "./startup/IconCard";
import TallyEmbed from "./startup/TallyEmbed";
import "./Home.css";
import "./startup/startup.css";

/** The three areas the 20 questions cover. */
const areas: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Strategy and keeping up",
    body: "Do you know what your AI is for, and can you keep up with changes?",
    icon: <FaCompass />,
  },
  {
    title: "Cost vs value",
    body: "Do you know what you spend on AI and what it returns?",
    icon: <FaCoins />,
  },
  {
    title: "Production readiness",
    body: "Would you find an AI problem before a customer does?",
    icon: <FaShieldAlt />,
  },
];

const Scorecard = () => (
  <>
    <section className="home-hero su-hero su-band">
      <div className="container">
        <div className="su-hero-inner su-hero-inner-top">
          <div className="su-hero-text">
            <p className="su-eyebrow">Free · 5 minutes</p>
            <h1 className="su-hero-title">
              Is your startup&apos;s AI helping, or just costing money?
            </h1>
            <p className="su-hero-subtitle">
              20 yes/no questions. 5 minutes. Get your score, a breakdown by
              area, and the one place to start.
            </p>
            <p className="su-hero-note">
              Built by an engineer who ships AI in production.{" "}
              <Link href={campaignAnchor("startup", "about")} className="su-hero-link">
                About {SITE_SHORT_NAME}
              </Link>
            </p>
          </div>

          {/* The form is the page's one job, so it sits in the first screen. Tally
              draws dark text on a transparent ground: it needs the white card. */}
          <div className="su-hero-aside">
            <div className="su-form-card">
              <TallyEmbed title="The Startup AI Scorecard" />
              <p className="su-fine-print">
                Your answers go to Paradigm Shift only. We&apos;ll email your
                score and a few short follow-ups; unsubscribe anytime.{" "}
                <Link href={PRIVACY_PATH} className="su-text-link">
                  {PRIVACY_TITLE}
                </Link>
              </p>
              <p className="su-fine-print">
                Rather just talk it through?{" "}
                <a
                  href={CALENDLY_URL}
                  className="su-text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CTA_LABEL}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="su-section su-section-alt">
      <div className="container">
        <div className="su-inner">
          <h2 className="su-title">What the 20 questions cover</h2>
          <ul className="su-cards su-cards-3 su-body">
            {areas.map((area, i) => (
              <IconCard key={area.title} icon={area.icon} index={i} title={area.title}>
                {area.body}
              </IconCard>
            ))}
          </ul>
        </div>
      </div>
    </section>
  </>
);

export default Scorecard;
