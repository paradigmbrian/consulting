import { useEffect, useRef } from "react";
import { FaPaperPlane, FaCheck, FaEnvelopeOpen, FaInbox } from "react-icons/fa";
import type { WorkflowProvider } from "../types";
import {
  useSendLifecycle,
  type SendStatus,
} from "../../shared/SendLifecycleProvider";

const ORDER: SendStatus[] = ["sending", "delivered", "opened"];

function statusRank(s: SendStatus): number {
  if (s === "idle") return -1;
  if (s === "replied") return ORDER.length - 1;
  return ORDER.indexOf(s);
}

const SendStep = ({ provider }: { provider: WorkflowProvider }) => {
  const customerId = provider.getFeaturedCustomerId();
  const message = provider.getMessage(customerId);
  const results = provider.getResults();
  const { status, start } = useSendLifecycle();
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    start();
  }, [start]);

  const rank = statusRank(status);
  const stages = [
    { id: "sending", label: "Sending", icon: <FaPaperPlane /> },
    { id: "delivered", label: "Delivered", icon: <FaCheck /> },
    { id: "opened", label: "Opened", icon: <FaEnvelopeOpen /> },
  ];

  return (
    <div className="wb-step">
      <h3 className="wb-heading">The owner approves. The messages go out</h3>
      <p className="wb-sub">
        The owner approved this message. {results.contacted.toLocaleString()}{" "}
        customers get it over a few days, so the replies do not all reach the
        office at once. Here is one of them on its way.
      </p>

      <div className="wb-outbox">
        <div className="wb-envelope">
          <FaInbox className="wb-envelope-icon" />
          <p className="wb-envelope-body">{message.body}</p>
        </div>

        <ol className="wb-stages">
          {stages.map((stage, i) => (
            <li
              key={stage.id}
              className={
                "wb-stage" +
                (rank >= i ? " is-active" : "") +
                (rank > i ? " is-done" : "")
              }
            >
              <span className="wb-stage-icon">{stage.icon}</span>
              <span className="wb-stage-label">{stage.label}</span>
            </li>
          ))}
        </ol>

        {status === "opened" && (
          <p className="wb-done-note">
            Opened. If the customer replies, the reply goes to the office and
            a person books the visit. Continue to see what comes back.
          </p>
        )}
      </div>
    </div>
  );
};

export default SendStep;
