import { smbOffers, teamSessionLine } from "../../data/smbOffers";
import SmbOfferCard from "./SmbOfferCard";
import "../startup/startup.css";
import "./smb.css";

const SmbOffers = () => (
  <section id="offers" className="su-section su-section-alt su-anchor">
    <div className="container">
      <div className="su-inner">
        <h2 className="su-title">What it costs</h2>
        <div className="smb-offers su-body">
          {smbOffers.map((offer) => (
            <SmbOfferCard key={offer.key} offer={offer} />
          ))}
        </div>
        <p className="smb-team-line">{teamSessionLine}</p>
      </div>
    </div>
  </section>
);

export default SmbOffers;
