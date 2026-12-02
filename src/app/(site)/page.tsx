import Home from "@/components/Home";
import JsonLd from "@/components/JsonLd";
import { objections } from "@/data/objections";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/data/site";
import { faqJsonLd, pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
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
