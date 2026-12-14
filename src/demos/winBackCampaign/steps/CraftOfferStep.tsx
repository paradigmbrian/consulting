import { useState } from "react";
import { FaSnowflake, FaCommentDots } from "react-icons/fa";
import type { WorkflowProvider } from "../types";
import { usePrefersReducedMotion } from "../../shared/usePrefersReducedMotion";
import AiPanel from "../../shared/AiPanel";

const CraftOfferStep = ({ provider }: { provider: WorkflowProvider }) => {
  const offer = provider.getOffer();
  const featuredId = provider.getFeaturedCustomerId();
  const message = provider.getMessage(featuredId);
  const reasoning = provider.getAiReasoning("offer");
  const reduced = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState(reduced);

  return (
    <div className="wb-step">
      <h3 className="wb-heading">The owner sets the offer. The AI drafts the message</h3>
      <p className="wb-sub">
        The price and the end date come from the owner. The AI only writes
        the words, with each customer&apos;s first name and last job.
      </p>

      <AiPanel
        title={reasoning.title}
        lines={reasoning.lines}
        onComplete={() => setRevealed(true)}
      />

      <div className={"wb-reveal" + (revealed ? " is-shown" : "")}>
        <div className="wb-offer">
          <FaSnowflake className="wb-offer-icon" />
          <div>
            <p className="wb-offer-headline">{offer.headline}</p>
            <p className="wb-offer-detail">{offer.detail}</p>
            <p className="wb-offer-channel">Channel: {offer.channel}</p>
          </div>
        </div>

        <div className="wb-message">
          <div className="wb-message-head">
            <FaCommentDots />
            <span>Draft {message.channel} for one customer</span>
          </div>
          <p className="wb-message-body">{message.body}</p>
        </div>
        <p className="wb-note">
          This is a draft. Nothing goes out until the owner reads it and
          approves it.
        </p>
      </div>
    </div>
  );
};

export default CraftOfferStep;
