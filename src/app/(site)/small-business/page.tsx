import AutomatedWorkflows from "@/components/AutomatedWorkflows";
import JsonLd from "@/components/JsonLd";
import { automationsFaq } from "@/data/faq";
import { smallBusiness } from "@/data/smallBusiness";
import { faqJsonLd, pageMetadata, smallBusinessJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: smallBusiness.metaTitle,
  description: smallBusiness.metaDescription,
  path: smallBusiness.path,
});

export default function Page() {
  return (
    <>
      <AutomatedWorkflows />
      <JsonLd data={smallBusinessJsonLd()} />
      <JsonLd data={faqJsonLd(automationsFaq)} />
    </>
  );
}
