import Link from "next/link";
import { smbOffers, smbPrice } from "../../data/smbOffers";
import "../startup/startup.css";
import "./smb.css";

/** How it works: count it, catch it, watch it. One step for each offer. */
const SmbSteps = () => (
  <section className="su-section">
    <div className="container">
      <div className="su-inner">
        <h2 className="su-title">How it works</h2>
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
