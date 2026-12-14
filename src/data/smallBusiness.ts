/**
 * The small business campaign's home. It is at /small-business whichever
 * campaign is active, and at "/" too while small business is the active one
 * (data/campaign.ts, which also holds its title and description). The nine
 * use cases are in workflows.ts; the offers in smbOffers.ts.
 */
export const SMALL_BUSINESS_PATH = "/small-business";

export const smallBusiness = {
  path: SMALL_BUSINESS_PATH,
  /** The name in JSON-LD, breadcrumbs and the use-case social cards. */
  name: "Lead capture for contractors",
  eyebrow: "For Texas HVAC, plumbing and electrical contractors",
  line: "We count the calls and leads you miss, set up a fix on the tools you already use, and watch it so it doesn't quietly break.",
};
