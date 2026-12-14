import JsonLd from "@/components/JsonLd";
import OfferPage from "@/components/smb/OfferPage";
import { catchSetup } from "@/data/smbOffers";
import { pageMetadata, smbOfferJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: catchSetup.name,
  description: catchSetup.metaDescription,
  path: catchSetup.path,
});

export default function Page() {
  return (
    <>
      <OfferPage offer={catchSetup} />
      <JsonLd data={smbOfferJsonLd(catchSetup)} />
    </>
  );
}
