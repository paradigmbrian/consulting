import AutomatedWorkflows from "@/components/AutomatedWorkflows";
import Home from "@/components/Home";
import JsonLd from "@/components/JsonLd";
import { activeCampaign, campaigns } from "@/data/campaign";
import { automationsFaq } from "@/data/faq";
import { objections } from "@/data/objections";
import { faqJsonLd, pageMetadata, personJsonLd, smallBusinessJsonLd } from "@/lib/seo";

/** "/" shows the home of the active campaign (data/campaign.ts). */
const config = campaigns[activeCampaign];

export const metadata = pageMetadata({
  title: config.homeTitle,
  description: config.homeDescription,
  path: "/",
  absoluteTitle: true,
});

export default function Page() {
  return activeCampaign === "smb" ? (
    <>
      <AutomatedWorkflows />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={smallBusinessJsonLd()} />
      <JsonLd data={faqJsonLd(automationsFaq)} />
    </>
  ) : (
    <>
      <Home />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={faqJsonLd(objections)} />
    </>
  );
}
