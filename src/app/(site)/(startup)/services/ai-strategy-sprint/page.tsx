import AiStrategySprint from "@/components/AiStrategySprint";
import JsonLd from "@/components/JsonLd";
import { requireService, servicePath } from "@/data/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const service = requireService("ai-strategy-sprint");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: servicePath(service.slug),
});

export default function Page() {
  return (
    <>
      <AiStrategySprint />
      <JsonLd data={serviceJsonLd(service)} />
    </>
  );
}
