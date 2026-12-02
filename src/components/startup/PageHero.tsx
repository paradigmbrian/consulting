import type { ReactNode } from "react";
import BookCallButton from "../BookCallButton";
import "../shared-sections.css";
import "../Home.css";
import "./startup.css";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** One short line under the button: price, capacity. */
  note: ReactNode;
}

const PageHero = ({ eyebrow, title, subtitle, note }: PageHeroProps) => (
  <section className="home-hero">
    <div className="container">
      <div className="home-hero-content">
        <p className="wf-eyebrow">{eyebrow}</p>
        <h1 className="home-hero-title">{title}</h1>
        <p className="home-hero-subtitle">{subtitle}</p>
        <BookCallButton size="large" />
        <p className="su-hero-note">{note}</p>
      </div>
    </div>
  </section>
);

export default PageHero;
