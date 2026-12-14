import type { ReactNode } from "react";

/**
 * Pages with a header and a footer. Which campaign's header a page gets is
 * decided one level down, by its route group: (active) follows the campaign
 * switch, (smb) is always small business, (startup) is always startup.
 * See data/campaign.ts.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return children;
}
