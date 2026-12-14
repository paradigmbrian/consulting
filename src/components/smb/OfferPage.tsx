import { usd } from "../../data/offers";
import { smbFaq } from "../../data/smbHome";
import { smbOffers, smbStart, type SmbOffer } from "../../data/smbOffers";
import HeroCard from "../startup/HeroCard";
import SmbFaq from "./SmbFaq";
import SmbFinalCta from "./SmbFinalCta";
import SmbOfferCard, { SmbOfferButton } from "./SmbOfferCard";
import "../shared-sections.css";
import "../Home.css";
import "../startup/startup.css";
import "./smb.css";

interface OfferPageProps {
  offer: SmbOffer;
  /** Is the offer sold online? Defaults to its flag in smbOffers.ts. */
  enabled?: boolean;
}

/**
 * The page of one small business offer: /lead-leak-check, /lead-catch-setup,
 * /watch-plan. All copy comes from data/smbOffers.ts.
 */
const OfferPage = ({ offer, enabled }: OfferPageProps) => {
  const position = smbOffers.indexOf(offer) + 1;
  const start = smbStart(offer, enabled);
  const others = smbOffers.filter((o) => o.key !== offer.key);
  const faq = smbFaq.filter((item) => offer.faqQuestions.includes(item.q));

  return (
    <>
      <section className="home-hero su-hero su-band">
        <div className="container">
          <div className="su-hero-inner">
            <div className="su-hero-text">
              <p className="su-eyebrow">
                Step {position} of {smbOffers.length}: {offer.step}
              </p>
              <h1 className="su-hero-title">{offer.name}</h1>
              <p className="su-hero-subtitle">{offer.line}</p>
              <SmbOfferButton offer={offer} enabled={enabled} tone="amber" />
              <p className="su-hero-note">{offer.note}</p>
            </div>
            <div className="su-hero-aside">
              <HeroCard
                label={offer.name}
                title="What you get"
                items={offer.bullets}
                figure={usd(offer.price)}
                figureUnit={offer.priceUnit.replace("/", "a ")}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="su-section">
        <div className="container">
          <div className="su-inner">
            <h2 className="su-title">{start.title}</h2>
            <ol className="smb-start su-body">
              {start.steps.map((step, i) => (
                <li key={step}>
                  <span className="su-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="su-section su-section-alt">
        <div className="container">
          <div className="su-inner">
            <h2 className="su-title">The other steps</h2>
            <div className="smb-offers su-body">
              {others.map((other) => (
                <SmbOfferCard key={other.key} offer={other} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <SmbFaq faq={faq} />
      <SmbFinalCta />
    </>
  );
};

export default OfferPage;
