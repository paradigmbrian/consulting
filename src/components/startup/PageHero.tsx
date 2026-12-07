import type { ReactNode } from "react";
import Link from "next/link";
import BookCallButton from "../BookCallButton";
import FactStrip from "./FactStrip";
import Highlight from "./Highlight";
import "../shared-sections.css";
import "../Home.css";
import "./startup.css";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  /** A part of the title to show in amber. */
  highlight?: string;
  subtitle: string;
  /** One short line under the button: price, capacity. */
  note?: ReactNode;
  /** A quieter link under the note, for a visitor who is not ready to call. */
  secondary?: { href: string; label: string };
  /** The card beside the text (a HeroCard). */
  aside: ReactNode;
  /** Show the fact strip under the hero (the home page). */
  facts?: boolean;
}

const PageHero = ({
  eyebrow,
  title,
  highlight,
  subtitle,
  note,
  secondary,
  aside,
  facts,
}: PageHeroProps) => (
  <section className="home-hero su-hero su-band">
    <div className="container">
      <div className="su-hero-inner">
        <div className="su-hero-text">
          <p className="su-eyebrow">{eyebrow}</p>
          <h1 className="su-hero-title">
            <Highlight text={title} mark={highlight} />
          </h1>
          <p className="su-hero-subtitle">{subtitle}</p>
          <BookCallButton size="large" tone="amber" />
          {note && <p className="su-hero-note">{note}</p>}
          {secondary && (
            <Link href={secondary.href} className="su-hero-link">
              {secondary.label}
            </Link>
          )}
        </div>
        <div className="su-hero-aside">{aside}</div>
      </div>
    </div>
    {facts && <FactStrip />}
  </section>
);

export default PageHero;
