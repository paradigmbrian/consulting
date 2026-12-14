import { useEffect, useRef, useState } from "react";
import { FaFlag, FaCheckCircle } from "react-icons/fa";
import type { WorkflowProvider } from "../types";
import { usePrefersReducedMotion } from "../../shared/usePrefersReducedMotion";

const ACT_DELAY_MS = 1100;

const ActStep = ({ provider }: { provider: WorkflowProvider }) => {
  const action = provider.getDigest().recommendedAction;
  const result = provider.getActionResult();
  const reduced = usePrefersReducedMotion();
  const [fired, setFired] = useState(reduced);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (reduced) {
      setFired(true);
      return;
    }
    timer.current = window.setTimeout(() => setFired(true), ACT_DELAY_MS);
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, [reduced]);

  const fire = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    setFired(true);
  };

  return (
    <div className="wr-step">
      <h3 className="wr-heading">The report flags it for the owner</h3>
      <p className="wr-sub">
        The report marks the unpaid invoices and the missed calls as the two
        things to look at. The owner decides what to do about them. Nothing
        goes to a customer.
      </p>

      <div className="wr-act">
        <button
          type="button"
          className={"wr-act-btn" + (fired ? " is-fired" : "")}
          onClick={fire}
          disabled={fired}
        >
          <FaFlag aria-hidden="true" />
          {fired ? "Flagged" : action.actionLabel}
        </button>

        <div className={"wr-act-confirm" + (fired ? " is-shown" : "")}>
          <FaCheckCircle className="wr-act-confirm-icon" aria-hidden="true" />
          <div>
            <p className="wr-act-confirm-title">{result.confirmation}</p>
            <p className="wr-act-confirm-detail">{result.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActStep;
