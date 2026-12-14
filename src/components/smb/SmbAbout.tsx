import Link from "next/link";
import { HiLightBulb } from "react-icons/hi";
import { campaignAnchor } from "../../data/campaign";
import { PROFILE_LINKS, SITE_SHORT_NAME } from "../../data/site";
import { about } from "../../data/smbHome";
import { CASE_STUDY_ID } from "../startup/CaseStudy";
import "../startup/startup.css";
import "./smb.css";

/**
 * First person, and it names Brian (his decision for this page, 14 Dec 2026).
 * Still no photo, no job title, no employer and no personal profile link: the
 * mark is the header's logo and the links are the company's.
 */
const SmbAbout = () => (
  <section id="about" className="su-section su-section-alt su-anchor">
    <div className="container">
      <div className="su-inner su-about">
        <div className="su-about-head">
          <div className="su-about-mark" role="img" aria-label={SITE_SHORT_NAME}>
            <HiLightBulb aria-hidden="true" />
          </div>
          <div className="su-about-heading">
            <p className="su-eyebrow">About</p>
            <h2 className="su-title su-about-name">Who you&rsquo;ll work with</h2>
          </div>
        </div>
        <div className="smb-about-body">
          <div className="smb-about-text">
            <p>{about.paragraph}</p>
            <ul className="su-profiles" aria-label={`${SITE_SHORT_NAME} profiles`}>
              {PROFILE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="smb-proof">
            <h3>{about.proofTitle}</h3>
            <p>{about.proof}</p>
            <Link href={campaignAnchor("startup", CASE_STUDY_ID)} className="su-text-link">
              {about.proofLinkLabel} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default SmbAbout;
