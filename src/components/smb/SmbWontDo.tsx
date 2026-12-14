import { FaTimes } from "react-icons/fa";
import { wontDo } from "../../data/smbHome";
import "../startup/startup.css";
import "./smb.css";

const SmbWontDo = () => (
  <section className="su-section su-band">
    <div className="container">
      <div className="su-inner">
        <h2 className="su-title">What we won&apos;t do</h2>
        <ul className="smb-wont">
          {wontDo.map((line) => (
            <li key={line}>
              <FaTimes aria-hidden="true" />
              {line}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default SmbWontDo;
