import { FaStar, FaGoogle, FaCheckCircle } from "react-icons/fa";
import type { WorkflowProvider } from "../types";

const GoogleStep = ({ provider }: { provider: WorkflowProvider }) => {
  const review = provider.getGoogleReview();
  const thanks = provider.getThanksText();
  const firstName = review.clientName.split(" ")[0];
  const stars = Array.from({ length: review.stars }, (_, i) => i);

  return (
    <div className="rg-step">
      <h3 className="rg-heading">A thank-you, and nothing more to ask</h3>
      <p className="rg-sub">
        {firstName} already has the link from the first text, so the reply
        gets a short thank-you. Nothing is written for the customer.{" "}
        {firstName} writes her own words, or nothing at all.
      </p>

      <div className="rg-outbox">
        <div className="rg-bubble rg-bubble-business">
          <p className="rg-bubble-body">{thanks}</p>
        </div>
      </div>

      <p className="rg-note">A few minutes later, {firstName} uses the link and posts this herself:</p>

      <div className="rg-review">
        <div className="rg-review-head">
          <FaGoogle className="rg-review-google" />
          <span className="rg-review-on">Posted to Google</span>
          <span className="rg-review-badge">
            <FaCheckCircle /> Live
          </span>
        </div>
        <div className="rg-review-stars">
          {stars.map((i) => (
            <FaStar key={i} className="rg-review-star" />
          ))}
        </div>
        <p className="rg-review-body">"{review.body}"</p>
        <p className="rg-review-author">{review.clientName}</p>
      </div>
    </div>
  );
};

export default GoogleStep;
