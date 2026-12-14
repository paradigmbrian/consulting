import Link from "next/link";
import { HiLightBulb } from "react-icons/hi";
import { FaCalendarAlt } from "react-icons/fa";
import { BLOG_PATH, BLOG_TITLE } from "../data/blog";
import { campaignHome, campaigns, navFor, type Campaign } from "../data/campaign";
import { publishedPosts } from "../lib/blog/posts";
import "./Header.css";

/**
 * The header of one campaign. Which campaign a page shows is decided by the
 * layout of its route group in app/(site)/, not here: see data/campaign.ts.
 */
const Header = ({ campaign }: { campaign: Campaign }) => {
  const { callUrl, callLabel, callShortLabel } = campaigns[campaign];
  return (
    <header className={`site-header site-header--${campaign}`}>
      <div className="container site-header-inner">
        <Link href={campaignHome(campaign)} className="site-header-brand">
          <HiLightBulb className="site-header-brand-icon" />
          <span className="site-header-brand-text">Paradigm Shift</span>
        </Link>
        <nav className="site-header-nav">
          {/* The wrapper has no box of its own (display: contents), except in the
              small business header on a phone, where the links get their own row. */}
          <span className="site-header-links">
            {navFor(campaign).map((item) => (
              <Link key={item.href} href={item.href} className="site-header-link">
                {item.label}
              </Link>
            ))}
            {/* Startup only, and only once a post is live: a draft never puts "Blog" in the nav. */}
            {campaign === "startup" && publishedPosts().length > 0 && (
              <Link href={BLOG_PATH} className="site-header-link">
                {BLOG_TITLE}
              </Link>
            )}
          </span>
          {/* One CTA. Narrow screens show the short label; the accessible name
              is always the full one. */}
          <a
            href={callUrl}
            className="site-header-cta"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={callLabel}
          >
            <FaCalendarAlt className="site-header-cta-icon" aria-hidden="true" />
            <span className="site-header-cta-full">{callLabel}</span>
            <span className="site-header-cta-short">{callShortLabel}</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
