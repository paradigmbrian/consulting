import { FaCalendarAlt } from "react-icons/fa";
import { campaigns } from "../../data/campaign";
import { finalCta } from "../../data/smbHome";
import "./AwFinalCta.css";

const AwFinalCta = () => {
  return (
    <section className="aw-cta">
      <div className="container">
        <div className="aw-cta-content">
          <h2 className="aw-cta-title">
            {finalCta.title}
          </h2>
          <a
            href={campaigns.smb.callUrl}
            className="aw-cta-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaCalendarAlt className="aw-cta-btn-icon" />
            {campaigns.smb.callLabel} →
          </a>
        </div>
      </div>
    </section>
  );
};

export default AwFinalCta;
