import { useEffect, useRef, useState } from "react";
import { FaThumbtack, FaCheckCircle } from "react-icons/fa";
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
      <h3 className="wr-heading">One tap keeps both items in view</h3>
      <p className="wr-sub">
        The owner decides what to do about the unpaid invoices and the missed
        calls. One tap in the email keeps both at the top of next week's
        report. Nothing goes to a customer.
      </p>

      <div className="wr-act">
        <button
          type="button"
          className={"wr-act-btn" + (fired ? " is-fired" : "")}
          onClick={fire}
          disabled={fired}
        >
          <FaThumbtack aria-hidden="true" />
          {fired ? "Saved" : action.actionLabel}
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
