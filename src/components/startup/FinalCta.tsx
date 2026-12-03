import BookCallButton from "../BookCallButton";
import Highlight from "./Highlight";
import "./startup.css";

interface FinalCtaProps {
  title: string;
  /** A part of the title to show in amber. */
  highlight?: string;
  body: string;
}

const FinalCta = ({ title, highlight, body }: FinalCtaProps) => (
  <section className="su-section su-cta su-band su-band-grid">
    <div className="container">
      <div className="su-inner su-cta-inner">
        <h2 className="su-title">
          <Highlight text={title} mark={highlight} />
        </h2>
        <p className="su-lede">{body}</p>
        <BookCallButton size="large" tone="amber" />
      </div>
    </div>
  </section>
);

export default FinalCta;
