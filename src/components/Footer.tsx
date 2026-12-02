import Link from "next/link";
import { publishedServices, servicePath } from "../data/services";
import { CALENDLY_URL, CTA_LABEL } from "../data/site";
import { smallBusiness } from "../data/smallBusiness";
import { TERMS_PATH, TERMS_TITLE } from "../data/terms";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <nav className="footer-links">
            {publishedServices.map((service) => (
              <Link key={service.slug} href={servicePath(service.slug)}>
                {service.name}
              </Link>
            ))}
            <Link href="/#about">About</Link>
            <Link href={smallBusiness.path}>{smallBusiness.navLabel}</Link>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {CTA_LABEL}
            </a>
            <Link href={TERMS_PATH}>{TERMS_TITLE}</Link>
          </nav>
          <p className="footer-text">
            © {new Date().getFullYear()} Paradigm Shift Software Development, LLC
          </p>
          <p className="footer-tagline">
            AI strategy for startups, from a staff AI engineer who ships it.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
