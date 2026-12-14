import JsonLd from "@/components/JsonLd";
import OfferPage from "@/components/smb/OfferPage";
import { leakCheck } from "@/data/smbOffers";
import { pageMetadata, smbOfferJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: leakCheck.name,
  description: leakCheck.metaDescription,
  path: leakCheck.path,
});

export default function Page() {
  return (
    <>
      <OfferPage offer={leakCheck} />
      <JsonLd data={smbOfferJsonLd(leakCheck)} />
    </>
  );
}
