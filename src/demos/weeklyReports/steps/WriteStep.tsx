import { useState } from "react";
import { FaCheck, FaExclamationTriangle, FaThumbtack } from "react-icons/fa";
import type { WorkflowProvider } from "../types";
import { usePrefersReducedMotion } from "../../shared/usePrefersReducedMotion";
import AiPanel from "../../shared/AiPanel";

const WriteStep = ({ provider }: { provider: WorkflowProvider }) => {
  const digest = provider.getDigest();
  const reasoning = provider.getAiReasoning("write");
  const reduced = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState(reduced);

  return (
    <div className="wr-step">
      <h3 className="wr-heading">It writes the report: a one-minute read</h3>
      <p className="wr-sub">
        Not a dashboard. A short email in plain words: the calls, the jobs,
        the invoices, and two things to look at. It reports the numbers. It
        does not give advice on money.
      </p>

      <AiPanel
        title={reasoning.title}
        lines={reasoning.lines}
        onComplete={() => setRevealed(true)}
      />

      <div className={"wr-reveal" + (revealed ? " is-shown" : "")}>
        <div className="wr-report">
          <p className="wr-report-headline">{digest.headline}</p>

          <ul className="wr-highlights">
            {digest.highlights.map((h) => (
              <li key={h} className="wr-highlight">
                <FaCheck className="wr-highlight-icon" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="wr-watchout">
            <FaExclamationTriangle
              className="wr-watchout-icon"
              aria-hidden="true"
            />
            <div>
              <p className="wr-watchout-label">Two things to look at</p>
              <p className="wr-watchout-text">{digest.watchOut}</p>
            </div>
          </div>

          <div className="wr-action-row">
            <FaThumbtack className="wr-action-icon" aria-hidden="true" />
            <div>
              <p className="wr-action-label">Next step</p>
              <p className="wr-action-text">
                {digest.recommendedAction.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WriteStep;
