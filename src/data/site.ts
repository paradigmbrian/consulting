/**
 * TODO(brian): replace with the 20-minute Calendly event when it exists. Every
 * CTA says "20-minute" and this event is still the 30-minute one.
 */
export const CALENDLY_URL = "https://calendly.com/brian-paradigmshiftdev/30min";

/** The one CTA label on every startup page and in the header. */
export const CTA_LABEL = "Book a 20-minute AI strategy call";

export const SITE_URL = "https://paradigmshiftdev.io";
export const SITE_NAME = "Paradigm Shift Software Development";
export const SITE_SHORT_NAME = "Paradigm Shift";
/** The company page. Brian's personal profile belongs to the blog author (spec 2), not here. */
export const COMPANY_LINKEDIN_URL =
  "https://www.linkedin.com/company/paradigm-shift-tech-consulting/";

export const OWNER_NAME = "Brian Flannery";
/** Shown in the fact strip under the home hero. The About copy says the same. */
export const YEARS_AT_STARTUPS = 10;

export const HOME_TITLE = "AI Strategy for Startups | Paradigm Shift Software Development";
export const HOME_DESCRIPTION =
  "AI strategy for pre-seed to Series B startups: a 14-day fixed-fee sprint and a fractional AI lead, from an engineer who ships AI in production.";

/**
 * The Startup AI Scorecard signup block. It stays hidden until a form provider
 * is chosen, so the live site never shows a form that goes nowhere.
 * TODO(brian): choose the provider, set SCORECARD_FORM_ACTION to its endpoint,
 * then set SCORECARD_SIGNUP_ENABLED to true.
 */
export const SCORECARD_SIGNUP_ENABLED: boolean = false;
export const SCORECARD_FORM_ACTION = "";
