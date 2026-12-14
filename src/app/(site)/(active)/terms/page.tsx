import Terms from "@/components/Terms";
import { TERMS_DESCRIPTION, TERMS_PATH, TERMS_TITLE } from "@/data/terms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: TERMS_TITLE,
  description: TERMS_DESCRIPTION,
  path: TERMS_PATH,
});

export default function Page() {
  return <Terms />;
}
