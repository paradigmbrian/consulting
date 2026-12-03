"use client";

import Script from "next/script";
import {
  TALLY_EMBED_URL,
  TALLY_FORM_URL,
  TALLY_SCRIPT_URL,
} from "../../data/scorecard";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

/**
 * The Tally form. This is the one marketing component that must run in the
 * browser: `onReady` fires after the script loads AND on every later mount, so
 * the form also appears after a client-side navigation, not only on a full
 * page load. Tally sets the frame's `src` from `data-tally-src` and grows the
 * frame to the height of the form.
 */
const TallyEmbed = ({ title }: { title: string }) => (
  <>
    <iframe
      className="su-tally"
      data-tally-src={TALLY_EMBED_URL}
      loading="lazy"
      width="100%"
      height={900}
      title={title}
    />
    <noscript>
      <p>
        The form needs JavaScript. You can also{" "}
        <a href={TALLY_FORM_URL}>open the scorecard on Tally</a>.
      </p>
    </noscript>
    <Script
      src={TALLY_SCRIPT_URL}
      strategy="lazyOnload"
      onReady={() => window.Tally?.loadEmbeds()}
    />
  </>
);

export default TallyEmbed;
