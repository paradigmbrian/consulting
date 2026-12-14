import Link from "next/link";
import { smbOffers, smbPrice } from "../../data/smbOffers";
import "../startup/startup.css";
import "./smb.css";

/**
 * Count it, catch it, watch it: one step for each offer, with its price. On
 * the home page and at the foot of every use-case page, which gives its own
 * title so it cannot collide with that page's "How it works".
 */
const SmbSteps = ({ title = "How it works" }: { title?: string }) => (
  <section className="su-section">
    <div className="container">
      <div className="su-inner">
        <h2 className="su-title">{title}</h2>
        <ol className="smb-steps su-body">
          {smbOffers.map((offer, i) => (
            <li key={offer.key} className="smb-step">
              <span className="su-step-number" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{offer.step}</h3>
              <p className="smb-step-offer">
                {offer.name} · {smbPrice(offer)}
              </p>
              <p>{offer.line}</p>
              <Link href={offer.path} className="su-text-link">
                See the {offer.name} →
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default SmbSteps;
