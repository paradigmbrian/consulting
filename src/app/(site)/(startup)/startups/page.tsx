import Home from "@/components/Home";
import JsonLd from "@/components/JsonLd";
import { campaigns } from "@/data/campaign";
import { objections } from "@/data/objections";
import { faqJsonLd, homeRouteSeo, pageMetadata, personJsonLd } from "@/lib/seo";

/**
 * The startup home under its own URL. It is here whichever campaign is
 * active; while startup is active, "/" shows the same page.
 */
const config = campaigns.startup;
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
      <Home />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={faqJsonLd(objections)} />
    </>
  );
}
