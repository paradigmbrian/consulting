import Link from "next/link";
import { BLOG_PATH, BLOG_TITLE } from "../data/blog";
import { campaigns, footerLinksFor, type Campaign } from "../data/campaign";
import { publishedPosts } from "../lib/blog/posts";
import { PROFILE_LINKS, SITE_SHORT_NAME } from "../data/site";
import { PRIVACY_PATH, PRIVACY_TITLE } from "../data/privacy";
import { LEGAL_NAME, TERMS_PATH, TERMS_TITLE } from "../data/terms";
import "./Footer.css";

/** The footer of one campaign. The route group's layout says which (data/campaign.ts). */
const Footer = ({ campaign }: { campaign: Campaign }) => {
  const { footerTagline, callUrl, callLabel, otherCampaignLink, showOtherCampaignLink } =
    campaigns[campaign];
  const showBlog = campaign === "startup" && publishedPosts().length > 0;
  return (
    <footer className={`footer footer--${campaign}`}>
      <div className="container">
        <div className="footer-content">
          <div className="footer-about">
            <p className="footer-name">{SITE_SHORT_NAME}</p>
            <p className="footer-tagline">{footerTagline}</p>
            <p className="footer-text">
              © {new Date().getFullYear()} {LEGAL_NAME}
            </p>
            <ul className="footer-profiles" aria-label={`${SITE_SHORT_NAME} profiles`}>
              {PROFILE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav className="footer-links">
            {footerLinksFor(campaign).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            {showBlog && <Link href={BLOG_PATH}>{BLOG_TITLE}</Link>}
            <a href={callUrl} target="_blank" rel="noopener noreferrer">
              {callLabel}
            </a>
            <Link href={TERMS_PATH}>{TERMS_TITLE}</Link>
            <Link href={PRIVACY_PATH}>{PRIVACY_TITLE}</Link>
            {/* The way to the other campaign's home: small, last. */}
            {showOtherCampaignLink && (
              <Link href={otherCampaignLink.href} className="footer-other">
                {otherCampaignLink.label}
              </Link>
            )}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
