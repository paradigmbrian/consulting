import type { ReactNode } from "react";
import { FaInbox, FaPhoneSlash, FaRegClock, FaRobot } from "react-icons/fa";
import { pains } from "../../data/smbHome";
import "../startup/startup.css";
import "./smb.css";

/** One icon for each pain, in the order of data/smbHome.ts. */
const icons: ReactNode[] = [<FaPhoneSlash key="0" />, <FaInbox key="1" />, <FaRegClock key="2" />, <FaRobot key="3" />];

const SmbPains = () => (
  <section className="su-section su-section-alt">
    <div className="container">
      <div className="su-inner">
        <h2 className="su-title">Sound familiar?</h2>
        <ul className="su-problems su-cards su-body">
          {pains.map((pain, i) => (
            <li key={pain} className="su-icon-card smb-pain">
              <div className="su-icon-card-top" aria-hidden="true">
                <span className="su-icon-tile">{icons[i]}</span>
                <span className="su-icon-card-index">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p>{pain}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default SmbPains;
