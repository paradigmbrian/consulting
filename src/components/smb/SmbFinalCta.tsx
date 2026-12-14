import BookCallButton from "../BookCallButton";
import Highlight from "../startup/Highlight";
import { finalCta } from "../../data/smbHome";
import "../startup/startup.css";

/** The closing band of every small business page: the free call. */
const SmbFinalCta = () => (
  <section className="su-section su-cta su-band su-band-grid">
    <div className="container">
      <div className="su-inner su-cta-inner">
        <h2 className="su-title">
          <Highlight text={finalCta.title} mark={finalCta.highlight} />
        </h2>
        <BookCallButton campaign="smb" size="large" tone="amber" />
      </div>
    </div>
  </section>
);

export default SmbFinalCta;
