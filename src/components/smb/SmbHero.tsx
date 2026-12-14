import BookCallButton from "../BookCallButton";
import Highlight from "../startup/Highlight";
import PayButton from "../startup/PayButton";
import { hero, heroCard } from "../../data/smbHome";
import { leakCheck, smbCta } from "../../data/smbOffers";
import "../shared-sections.css";
import "../Home.css";
import "../startup/startup.css";
import "./smb.css";

/** The home hero: the free call first, the Lead Leak Check in the card beside it. */
const SmbHero = () => {
  const cta = smbCta(leakCheck);
  return (
    <section className="home-hero su-hero su-band">
      <div className="container">
        <div className="su-hero-inner">
          <div className="su-hero-text">
            <p className="su-eyebrow">{hero.eyebrow}</p>
            <h1 className="su-hero-title">
              <Highlight text={hero.title} mark={hero.highlight} />
            </h1>
            <p className="su-hero-subtitle">{hero.subtitle}</p>
            <BookCallButton campaign="smb" size="large" tone="amber" />
            <a href="#offers" className="su-hero-link">
              {hero.secondaryLabel} →
            </a>
          </div>
          <div className="su-hero-aside">
            <div className="su-hero-card smb-hero-card">
              <div>
                <p className="su-hero-card-label">Start here</p>
                <p className="su-hero-card-title">{leakCheck.name}</p>
              </div>
              <p className="su-hero-card-figure smb-hero-card-headline">{heroCard.headline}</p>
              <p className="smb-hero-card-body">{heroCard.body}</p>
              <PayButton href={cta.href} label={cta.label} tone="amber" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmbHero;
