import Link from "next/link";
import { HiLightBulb } from "react-icons/hi";
import { FaCalendarAlt } from "react-icons/fa";
import { BLOG_PATH, BLOG_TITLE } from "../data/blog";
import { publishedServices, servicePath } from "../data/services";
import { publishedPosts } from "../lib/blog/posts";
import { CALENDLY_URL, CTA_LABEL } from "../data/site";
import "./Header.css";

const Header = () => {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="site-header-brand">
          <HiLightBulb className="site-header-brand-icon" />
          <span className="site-header-brand-text">Paradigm Shift</span>
        </Link>
        <nav className="site-header-nav">
          {publishedServices.map((service) => (
            <Link
              key={service.slug}
              href={servicePath(service.slug)}
              className="site-header-link"
            >
              {service.label}
            </Link>
          ))}
          <Link href="/#about" className="site-header-link">
            About
          </Link>
          {/* Only once a post is live: a draft never puts "Blog" in the nav. */}
          {publishedPosts().length > 0 && (
            <Link href={BLOG_PATH} className="site-header-link">
              {BLOG_TITLE}
            </Link>
          )}
          {/* One CTA. Narrow screens show the short label; the accessible name
              is always the full one. */}
          <a
            href={CALENDLY_URL}
            className="site-header-cta"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={CTA_LABEL}
          >
            <FaCalendarAlt className="site-header-cta-icon" aria-hidden="true" />
            <span className="site-header-cta-full">{CTA_LABEL}</span>
            <span className="site-header-cta-short">Book a call</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
