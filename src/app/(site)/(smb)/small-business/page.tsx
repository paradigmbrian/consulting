import AutomatedWorkflows from "@/components/AutomatedWorkflows";
import JsonLd from "@/components/JsonLd";
import { campaigns } from "@/data/campaign";
import { automationsFaq } from "@/data/faq";
import { faqJsonLd, homeRouteSeo, pageMetadata, personJsonLd, smallBusinessJsonLd } from "@/lib/seo";

/**
 * The small business home under its own URL. It is here whichever campaign is
 * active; while small business is active, "/" shows the same page.
 */
const config = campaigns.smb;
const seo = homeRouteSeo(config.homePath);

export const metadata = pageMetadata({
  title: config.homeTitle,
  description: config.homeDescription,
  path: config.homePath,
  absoluteTitle: true,
  canonicalPath: seo.canonical,
  noindex: seo.noindex,
});

export default function Page() {
  return (
    <>
      <AutomatedWorkflows />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={smallBusinessJsonLd()} />
      <JsonLd data={faqJsonLd(automationsFaq)} />
    </>
  );
}
