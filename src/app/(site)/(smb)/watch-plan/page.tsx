import JsonLd from "@/components/JsonLd";
import OfferPage from "@/components/smb/OfferPage";
import { watchPlan } from "@/data/smbOffers";
import { pageMetadata, smbOfferJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: watchPlan.name,
  description: watchPlan.metaDescription,
  path: watchPlan.path,
});

export default function Page() {
  return (
    <>
      <OfferPage offer={watchPlan} />
      <JsonLd data={smbOfferJsonLd(watchPlan)} />
    </>
  );
}
