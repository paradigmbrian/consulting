import { useState } from "react";
import { FaUserCheck, FaPhoneAlt } from "react-icons/fa";
import type { WorkflowProvider } from "../types";
import { usePrefersReducedMotion } from "../../shared/usePrefersReducedMotion";
import AiPanel from "../../shared/AiPanel";

const HandoffStep = ({ provider }: { provider: WorkflowProvider }) => {
  const handoff = provider.getHandoff();
  const reasoning = provider.getAiReasoning("handoff");
  const reduced = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState(reduced);

  return (
    <div className="mc-step">
      <h3 className="mc-heading">It hands the lead to a person</h3>
      <p className="mc-sub">
        The automation stops here. It does not quote a price and it does not
        set a time. It sends the details to the owner, and a person calls back.
      </p>

      <AiPanel
        title={reasoning.title}
        lines={reasoning.lines}
        onComplete={() => setRevealed(true)}
      />

      <div className={"mc-reveal" + (revealed ? " is-shown" : "")}>
        <div className="mc-booking">
          <FaUserCheck className="mc-booking-icon" />
          <div>
            <p className="mc-booking-title">Sent to the owner</p>
            <p className="mc-booking-meta">{handoff.summary}</p>
            <p className="mc-booking-meta">{handoff.sentTo}</p>
            <p className="mc-booking-tech">
              <FaPhoneAlt className="mc-booking-tech-icon" />
              Called back in {handoff.callbackWithin}
            </p>
          </div>
        </div>

        <p className="mc-note">{handoff.note}</p>
      </div>
    </div>
  );
};

export default HandoffStep;
