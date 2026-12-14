import { FaPhoneAlt, FaBell, FaExclamationTriangle } from "react-icons/fa";
import type { WorkflowProvider } from "../types";

const CaughtStep = ({ provider }: { provider: WorkflowProvider }) => {
  const reply = provider.getReply("unhappy");
  const routing = provider.getRouting("unhappy");
  const privateCatch = provider.getPrivateCatch();
  const business = provider.getBusiness();

  return (
    <div className="rg-step">
      <h3 className="rg-heading">An unhappy reply: the owner hears today</h3>
      <p className="rg-sub">
        Not everyone leaves happy. An unhappy customer already has the same
        review link as everyone else, from the first text. The automation
        tells the owner the same day, while there's still time to make it
        right.
      </p>

      <div className="rg-thread">
        <div className="rg-turn">
          <div className="rg-bubble rg-bubble-caller">
            <p className="rg-bubble-body">{reply.body}</p>
          </div>
          <span className="rg-turn-time">
            {reply.name} · {reply.receivedLabel}
          </span>
        </div>
      </div>

      <div className="rg-route rg-route-negative">
        <span className="rg-route-sentiment">
          <FaExclamationTriangle className="rg-route-sentiment-icon" />
          Negative
        </span>
        <span className="rg-route-arrow">→</span>
        <div className="rg-route-decision">
          <p className="rg-route-dest">
            {routing.destination}
          </p>
          <p className="rg-route-note">{routing.decision}</p>
        </div>
      </div>

      <div className="rg-catch">
        <FaPhoneAlt className="rg-catch-icon" />
        <div>
          <p className="rg-catch-title">The owner hears the same day</p>
          <p className="rg-catch-meta">{privateCatch.concern}</p>
          <p className="rg-catch-action">{privateCatch.ownerAction}</p>
        </div>
      </div>

      <div className="rg-phone">
        <div className="rg-push">
          <div className="rg-push-head">
            <span className="rg-push-app">
              <FaBell className="rg-push-app-icon" />
              {business.name}
            </span>
            <span className="rg-push-now">now</span>
          </div>
          <p className="rg-push-title">Customer needs a call</p>
          <ul className="rg-push-lines">
            {privateCatch.alertLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CaughtStep;
