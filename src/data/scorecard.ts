/**
 * The free Startup AI Scorecard at /scorecard. The form is a Tally form: Tally
 * scores the 20 answers, shows the result on its own thank-you page and sends
 * the sign-up to the email list. The site only embeds it. The Privacy Policy
 * names Tally and says embedded tools may set their own cookies.
 */
export const SCORECARD_PATH = "/scorecard";
export const SCORECARD_TITLE = "Free Startup AI Scorecard";
export const SCORECARD_DESCRIPTION =
  "20 yes/no questions on AI strategy, spend and production readiness. Get your score and the one place to start, in 5 minutes. Free.";
/** The short label in the footer. */
export const SCORECARD_NAV_LABEL = "Free AI Scorecard";

export const TALLY_FORM_ID = "Z96Ggy";
/** The form on Tally's own site: the fallback when scripts are off. */
export const TALLY_FORM_URL = `https://tally.so/r/${TALLY_FORM_ID}`;
/** No form title (the page has the headline), transparent, left-aligned, auto height. */
export const TALLY_EMBED_URL = `https://tally.so/embed/${TALLY_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;
export const TALLY_SCRIPT_URL = "https://tally.so/widgets/embed.js";
