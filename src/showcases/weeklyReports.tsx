import { FaCheck, FaExclamationTriangle, FaThumbtack, FaCheckCircle } from "react-icons/fa";
import "../demos/weeklyReports/reports.css";

import type { JSX } from "react";

/**
 * Static "product-shot" snippets for the weekly-owner-reports detail page.
 * Reuses the demo's real `.wr-*` classes (styled by reports.css, colored by
 * the enclosing .demo-scope) with fixed sample content — no provider, no
 * interactivity. One snippet per key.
 */

const RawData = () => (
  <div className="wr-rawgrid">
    <div className="wr-chip">
      <span className="wr-chip-source">Phone</span>
      <span className="wr-chip-value">39</span>
      <span className="wr-chip-label">Calls answered</span>
    </div>
    <div className="wr-chip">
      <span className="wr-chip-source">Phone</span>
      <span className="wr-chip-value">7</span>
      <span className="wr-chip-label">Calls missed</span>
    </div>
    <div className="wr-chip">
      <span className="wr-chip-source">Jobs</span>
      <span className="wr-chip-value">19</span>
      <span className="wr-chip-label">Jobs booked</span>
    </div>
    <div className="wr-chip">
      <span className="wr-chip-source">Invoices</span>
      <span className="wr-chip-value">5</span>
      <span className="wr-chip-label">Invoices unpaid</span>
    </div>
  </div>
);

const Report = () => (
  <div className="wr-report">
    <p className="wr-report-headline">
      Last week: 39 of 46 calls answered, 19 jobs booked, 12 of 17 invoices
      paid. Two things to look at.
    </p>

    <ul className="wr-highlights">
      <li className="wr-highlight">
        <FaCheck className="wr-highlight-icon" aria-hidden="true" />
        <span>Calls: 46 came in. The shop answered 39 and missed 7.</span>
      </li>
      <li className="wr-highlight">
        <FaCheck className="wr-highlight-icon" aria-hidden="true" />
        <span>Invoices: 17 sent for $9,840. 12 are paid, so $6,910 is in.</span>
      </li>
    </ul>

    <div className="wr-watchout">
      <FaExclamationTriangle className="wr-watchout-icon" aria-hidden="true" />
      <div>
        <p className="wr-watchout-label">Two things to look at</p>
        <p className="wr-watchout-text">
          5 invoices are still unpaid, $2,930 in all. The biggest is the
          Okafor water heater at $1,650. And 5 of the 7 missed calls came in
          after 5 PM.
        </p>
      </div>
    </div>

    <div className="wr-action-row">
      <FaThumbtack className="wr-action-icon" aria-hidden="true" />
      <div>
        <p className="wr-action-label">Next step</p>
        <p className="wr-action-text">
          Keep both on next Monday's report, so you can see if they moved.
        </p>
      </div>
    </div>
  </div>
);

const Deliver = () => (
  <div className="wr-deliver">
    <div className="wr-deliver-meta">
      <span className="wr-deliver-to">To Ray</span>
      <span className="wr-deliver-channel">Email · Monday 6:30 AM</span>
    </div>

    <ol className="wr-lifecycle">
      <li className="wr-life is-active is-done">
        <span className="wr-life-icon">
          <FaCheck />
        </span>
        <span className="wr-life-label">Sending</span>
      </li>
      <li className="wr-life is-active is-done">
        <span className="wr-life-icon">
          <FaCheck />
        </span>
        <span className="wr-life-label">Delivered</span>
      </li>
      <li className="wr-life is-active">
        <span className="wr-life-icon">
          <FaCheck />
        </span>
        <span className="wr-life-label">Read</span>
      </li>
    </ol>

    <p className="wr-deliver-note">
      Read before the first job. The owner knows last week's numbers.
    </p>
  </div>
);

const Act = () => (
  <div className="wr-act">
    <button type="button" className="wr-act-btn is-fired" disabled>
      <FaThumbtack aria-hidden="true" />
      Saved
    </button>

    <div className="wr-act-confirm is-shown">
      <FaCheckCircle className="wr-act-confirm-icon" aria-hidden="true" />
      <div>
        <p className="wr-act-confirm-title">Done. Both stay at the top of next Monday's report.</p>
        <p className="wr-act-confirm-detail">
          The 5 unpaid invoices and the after-hours calls will show first next
          week, with what changed. Nothing goes to a customer.
        </p>
      </div>
    </div>
  </div>
);

const snippets: Record<string, JSX.Element> = {
  rawdata: <RawData />,
  report: <Report />,
  deliver: <Deliver />,
  act: <Act />,
};

const WeeklyReportsShowcase = ({ snippet }: { snippet: string }) =>
  snippets[snippet] ?? null;

export default WeeklyReportsShowcase;
