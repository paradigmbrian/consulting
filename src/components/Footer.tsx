import Link from "next/link";
import { BLOG_PATH, BLOG_TITLE } from "../data/blog";
import { publishedServices, servicePath } from "../data/services";
import { publishedPosts } from "../lib/blog/posts";
import { CALENDLY_URL, CTA_LABEL, PROFILE_LINKS, SITE_SHORT_NAME } from "../data/site";
import { PRIVACY_PATH, PRIVACY_TITLE } from "../data/privacy";
import { SCORECARD_NAV_LABEL, SCORECARD_PATH } from "../data/scorecard";
import { smallBusiness } from "../data/smallBusiness";
import { LEGAL_NAME, TERMS_PATH, TERMS_TITLE } from "../data/terms";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-about">
            <p className="footer-name">{SITE_SHORT_NAME}</p>
            <p className="footer-tagline">
              AI strategy for startups, from an engineer who ships it.
            </p>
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
            {publishedServices.map((service) => (
              <Link key={service.slug} href={servicePath(service.slug)}>
                {service.name}
              </Link>
            ))}
            <Link href="/#about">About</Link>
            {publishedPosts().length > 0 && <Link href={BLOG_PATH}>{BLOG_TITLE}</Link>}
            <Link href={SCORECARD_PATH}>{SCORECARD_NAV_LABEL}</Link>
            <Link href={smallBusiness.path}>{smallBusiness.navLabel}</Link>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {CTA_LABEL}
            </a>
            <Link href={TERMS_PATH}>{TERMS_TITLE}</Link>
            <Link href={PRIVACY_PATH}>{PRIVACY_TITLE}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
