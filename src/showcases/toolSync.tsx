import { FaBolt, FaSyncAlt, FaCheckCircle } from "react-icons/fa";
import "../demos/toolSync/sync.css";

import type { JSX } from "react";

/**
 * Static "product-shot" snippets for the tool-sync detail page.
 * Reuses the demo's real `.tts-*` classes (styled by sync.css, colored by
 * the enclosing .demo-scope) with fixed sample content: no provider, no
 * interactivity. One snippet per key.
 */

const Intake = () => (
  <div className="tts-intake">
    <div className="tts-intake-head">
      <FaBolt className="tts-intake-icon" aria-hidden="true" />
      <span className="tts-intake-title">New job</span>
      <span className="tts-intake-source">entered in Housecall Pro</span>
    </div>
    <dl className="tts-fields">
      <div className="tts-field">
        <dt className="tts-field-label">Customer</dt>
        <dd className="tts-field-value">J. Whitfield</dd>
      </div>
      <div className="tts-field">
        <dt className="tts-field-label">Address</dt>
        <dd className="tts-field-value">88 Redwood Ct</dd>
      </div>
      <div className="tts-field">
        <dt className="tts-field-label">Work</dt>
        <dd className="tts-field-value">Panel upgrade, 200 amp</dd>
      </div>
      <div className="tts-field">
        <dt className="tts-field-label">Price (set by the office)</dt>
        <dd className="tts-field-value">$2,850</dd>
      </div>
    </dl>
    <p className="tts-flow-label">Also needed in the books</p>
    <div className="tts-tools">
      <div className="tts-tool-chip">
        <span className="tts-tool-name">QuickBooks customer</span>
        <span className="tts-tool-kind">Who gets the bill</span>
      </div>
      <div className="tts-tool-chip">
        <span className="tts-tool-name">QuickBooks invoice</span>
        <span className="tts-tool-kind">What the job cost</span>
      </div>
    </div>
  </div>
);

const Mapping = () => (
  <div className="tts-mappings">
    <div className="tts-map-card">
      <div className="tts-map-head">
        <span className="tts-map-tool">QuickBooks customer</span>
        <span className="tts-map-kind">Who gets the bill</span>
      </div>
      <dl className="tts-map-fields">
        <div className="tts-map-field">
          <dt className="tts-map-label">Name</dt>
          <dd className="tts-map-value">Janet Whitfield</dd>
        </div>
        <div className="tts-map-field">
          <dt className="tts-map-label">Billing address</dt>
          <dd className="tts-map-value">88 Redwood Ct</dd>
        </div>
        <div className="tts-map-field">
          <dt className="tts-map-label">Job number</dt>
          <dd className="tts-map-value">#4131</dd>
        </div>
      </dl>
    </div>
    <div className="tts-map-card">
      <div className="tts-map-head">
        <span className="tts-map-tool">QuickBooks invoice</span>
        <span className="tts-map-kind">What the job cost</span>
      </div>
      <dl className="tts-map-fields">
        <div className="tts-map-field">
          <dt className="tts-map-label">Line</dt>
          <dd className="tts-map-value">Panel upgrade, 200 amp</dd>
        </div>
        <div className="tts-map-field">
          <dt className="tts-map-label">Amount</dt>
          <dd className="tts-map-value">$2,850.00</dd>
        </div>
        <div className="tts-map-field">
          <dt className="tts-map-label">Status</dt>
          <dd className="tts-map-value">Draft #2210. Not sent.</dd>
        </div>
      </dl>
    </div>
  </div>
);

const Sync = () => (
  <div className="tts-sync">
    <div className="tts-sync-head">
      <FaSyncAlt aria-hidden="true" /> Saved to QuickBooks
    </div>
    <div className="tts-sync-rows">
      <div className="tts-sync-row is-synced">
        <span className="tts-sync-tool">QuickBooks customer</span>
        <span className="tts-sync-detail">Janet Whitfield matched. No second customer made.</span>
        <span className="tts-sync-status">
          <FaCheckCircle aria-hidden="true" /> Saved
        </span>
      </div>
      <div className="tts-sync-row is-synced">
        <span className="tts-sync-tool">QuickBooks invoice</span>
        <span className="tts-sync-detail">Draft invoice #2210 for $2,850.00. Not sent.</span>
        <span className="tts-sync-status">
          <FaCheckCircle aria-hidden="true" /> Saved
        </span>
      </div>
    </div>
    <p className="tts-sync-note">
      One entry in Housecall Pro. Two correct records in QuickBooks. Nobody typed it twice.
    </p>
  </div>
);

const Results = () => (
  <div className="tts-step">
    <div className="tts-tally">
      <div className="tts-tally-item">
        <span className="tts-tally-num">2</span>
        <span className="tts-tally-label">Tools kept in step</span>
      </div>
      <div className="tts-tally-item tts-tally-item-hl">
        <span className="tts-tally-num">About 6 hours</span>
        <span className="tts-tally-label">Retyping saved in the month</span>
      </div>
      <div className="tts-tally-item">
        <span className="tts-tally-num">10</span>
        <span className="tts-tally-label">Fields copied per job</span>
      </div>
      <div className="tts-tally-item">
        <span className="tts-tally-num">3</span>
        <span className="tts-tally-label">Double customers flagged</span>
      </div>
    </div>
    <p className="tts-takeaway">
      A made-up month for a made-up shop: 64 jobs entered once in Housecall
      Pro, all 64 in QuickBooks as a customer and a draft invoice. Three
      waited for the office to pick the right customer.
    </p>
  </div>
);

const snippets: Record<string, JSX.Element> = {
  intake: <Intake />,
  mapping: <Mapping />,
  sync: <Sync />,
  results: <Results />,
};

const ToolSyncShowcase = ({ snippet }: { snippet: string }) =>
  snippets[snippet] ?? null;

export default ToolSyncShowcase;
