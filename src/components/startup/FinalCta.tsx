import BookCallButton from "../BookCallButton";
import "./startup.css";

interface FinalCtaProps {
  title: string;
  body: string;
}

const FinalCta = ({ title, body }: FinalCtaProps) => (
  <section className="su-section su-cta">
    <div className="container">
      <div className="su-inner-narrow">
        <h2 className="su-title">{title}</h2>
        <p className="su-lede">{body}</p>
        <BookCallButton size="large" />
      </div>
    </div>
  </section>
);

export default FinalCta;
