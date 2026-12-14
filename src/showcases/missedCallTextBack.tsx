import {
  FaPhoneSlash,
  FaBolt,
  FaPaperPlane,
  FaCheck,
  FaSms,
  FaCheckCircle,
  FaUserCheck,
  FaPhoneAlt,
} from "react-icons/fa";
import "../demos/missedCallTextBack/missedcall.css";

import type { JSX } from "react";

/**
 * Static "product-shot" snippets for the missed-call-text-back detail page.
 * Reuses the demo's real `.mc-*` classes (styled by missedcall.css, colored
 * by the enclosing .demo-scope) with fixed sample content — no provider, no
 * interactivity. One snippet per key.
 */

const MissedCall = () => (
  <div className="mc-callcard">
    <div className="mc-callcard-icon">
      <FaPhoneSlash />
    </div>
    <div className="mc-callcard-body">
      <p className="mc-callcard-name">Marcus Bell</p>
      <p className="mc-callcard-number">(•••) •••-3162</p>
      <p className="mc-callcard-meta">Today 2:14 PM · 2 rings → voicemail</p>
    </div>
    <span className="mc-callcard-tag">Missed</span>
  </div>
);

const TextBack = () => (
  <div>
    <div className="mc-badge">
      <FaBolt className="mc-badge-icon" />
      Replied in 14 seconds
    </div>
    <div className="mc-outbox">
      <div className="mc-bubble mc-bubble-business">
        <p className="mc-bubble-body">
          Hi, this is Summit Air &amp; Plumbing&apos;s automatic text line.
          Sorry we missed your call. Text us what you need and a person will
          call you back.
        </p>
      </div>
      <ol className="mc-stages">
        <li className="mc-stage is-active is-done">
          <span className="mc-stage-icon">
            <FaPaperPlane />
          </span>
          <span className="mc-stage-label">Sending</span>
        </li>
        <li className="mc-stage is-active is-done">
          <span className="mc-stage-icon">
            <FaCheck />
          </span>
          <span className="mc-stage-label">Delivered</span>
        </li>
        <li className="mc-stage is-active">
          <span className="mc-stage-icon">
            <FaSms />
          </span>
          <span className="mc-stage-label">Read</span>
        </li>
      </ol>
    </div>
  </div>
);

const Conversation = () => (
  <div>
    <div className="mc-thread">
      <div className="mc-turn mc-turn-caller">
        <div className="mc-bubble mc-bubble-caller">
          <p className="mc-bubble-body">
            My AC quit and the house is 84 and climbing. Can someone come out
            today?
          </p>
        </div>
        <span className="mc-turn-time">2:15 PM</span>
      </div>
      <div className="mc-turn mc-turn-business">
        <div className="mc-bubble mc-bubble-business">
          <p className="mc-bubble-body">
            Got it. I&apos;ve marked this urgent and sent it to the owner. A
            person from Summit will call you back shortly.
          </p>
        </div>
        <span className="mc-turn-time">2:16 PM</span>
      </div>
    </div>

    <div className="mc-facts">
      <div className="mc-fact">
        <FaCheckCircle className="mc-fact-icon" />
        <span className="mc-fact-label">Problem:</span>
        <span className="mc-fact-value">AC not cooling (84°F indoors)</span>
      </div>
      <div className="mc-fact">
        <FaCheckCircle className="mc-fact-icon" />
        <span className="mc-fact-label">Urgency:</span>
        <span className="mc-fact-value">Same-day / emergency</span>
      </div>
      <div className="mc-fact">
        <FaCheckCircle className="mc-fact-icon" />
        <span className="mc-fact-label">Address:</span>
        <span className="mc-fact-value">412 Marigold Ln</span>
      </div>
      <div className="mc-fact">
        <FaCheckCircle className="mc-fact-icon" />
        <span className="mc-fact-label">Call back on:</span>
        <span className="mc-fact-value">The number they called from</span>
      </div>
    </div>
  </div>
);

const Handoff = () => (
  <div>
    <div className="mc-booking">
      <FaUserCheck className="mc-booking-icon" />
      <div>
        <p className="mc-booking-title">Sent to the owner</p>
        <p className="mc-booking-meta">AC not cooling, 84°F indoors, wants someone today</p>
        <p className="mc-booking-meta">412 Marigold Ln · (•••) •••-3162</p>
        <p className="mc-booking-tech">
          <FaPhoneAlt className="mc-booking-tech-icon" />
          Called back in 11 minutes
        </p>
      </div>
    </div>

    <div className="mc-bubble mc-bubble-business mc-confirm">
      <p className="mc-bubble-body">
        Got it. A person from Summit will call you back shortly.
      </p>
    </div>
  </div>
);

const snippets: Record<string, JSX.Element> = {
  missedcall: <MissedCall />,
  textback: <TextBack />,
  conversation: <Conversation />,
  handoff: <Handoff />,
};

const MissedCallTextBackShowcase = ({ snippet }: { snippet: string }) =>
  snippets[snippet] ?? null;

export default MissedCallTextBackShowcase;
