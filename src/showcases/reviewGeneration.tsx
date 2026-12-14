import { FaGoogle, FaStar, FaCheckCircle, FaTools, FaThumbsUp } from "react-icons/fa";
import "../demos/reviewGeneration/reviews.css";

import type { JSX } from "react";

/**
 * Static "product-shot" snippets for the review-generation detail page.
 * Reuses the demo's real `.rg-*` classes (styled by reviews.css, colored by
 * the enclosing .demo-scope) with fixed sample content: no provider, no
 * interactivity. One snippet per key.
 */

const Review = () => (
  <div className="rg-review">
    <div className="rg-review-head">
      <FaGoogle className="rg-review-google" />
      <span className="rg-review-on">Posted to Google</span>
      <span className="rg-review-badge">
        <FaCheckCircle /> Live
      </span>
    </div>
    <div className="rg-review-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} className="rg-review-star" />
      ))}
    </div>
    <p className="rg-review-body">
      "Fixed our AC the same day. On time, clear about the work and tidy.
      Would call them again."
    </p>
    <p className="rg-review-author">Priya Nair</p>
  </div>
);

const Appt = () => (
  <div className="rg-appt">
    <div className="rg-appt-icon">
      <FaTools />
    </div>
    <div className="rg-appt-body">
      <p className="rg-appt-name">Jenna Alvarez</p>
      <p className="rg-appt-service">AC repair · with Luis</p>
      <p className="rg-appt-meta">Today 1:30 PM · visit complete</p>
    </div>
    <span className="rg-appt-tag">Done</span>
  </div>
);

const Thread = () => (
  <div className="rg-thread">
    <div className="rg-turn" style={{ alignItems: "flex-start" }}>
      <div className="rg-bubble rg-bubble-business">
        <p className="rg-bubble-body">
          Hi Jenna, this is Summit Air &amp; Plumbing. Luis finished your AC
          repair today. How did it go? If you have a minute, a Google review
          helps a small shop a lot: g.page/r/summit-air
        </p>
      </div>
      <span className="rg-turn-time">You · just now</span>
    </div>
    <div className="rg-turn">
      <div className="rg-bubble rg-bubble-caller">
        <p className="rg-bubble-body">
          Great. Luis was on time and the house was cool in an hour.
        </p>
      </div>
      <span className="rg-turn-time">Jenna · replied 6 min later</span>
    </div>
  </div>
);

const Route = () => (
  <div className="rg-route rg-route-positive">
    <span className="rg-route-sentiment">
      <FaThumbsUp className="rg-route-sentiment-icon" />
      Any reply
    </span>
    <span className="rg-route-arrow">→</span>
    <div className="rg-route-decision">
      <p className="rg-route-dest">Thank you</p>
      <p className="rg-route-note">
        Unhappy reply → owner alert today. Everyone got the link in the first
        text.
      </p>
    </div>
  </div>
);

const snippets: Record<string, JSX.Element> = {
  review: <Review />,
  appt: <Appt />,
  thread: <Thread />,
  route: <Route />,
};

const ReviewGenerationShowcase = ({ snippet }: { snippet: string }) =>
  snippets[snippet] ?? null;

export default ReviewGenerationShowcase;
