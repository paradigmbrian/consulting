import FractionalAiLead from "@/components/FractionalAiLead";
import JsonLd from "@/components/JsonLd";
import { requireService, servicePath } from "@/data/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const service = requireService("fractional-ai-lead");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: servicePath(service.slug),
});

export default function Page() {
  return (
    <>
      <FractionalAiLead />
      <JsonLd data={serviceJsonLd(service)} />
    </>
  );
}
