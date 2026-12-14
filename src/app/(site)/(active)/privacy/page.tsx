import Privacy from "@/components/Privacy";
import { PRIVACY_DESCRIPTION, PRIVACY_PATH, PRIVACY_TITLE } from "@/data/privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: PRIVACY_TITLE,
  description: PRIVACY_DESCRIPTION,
  path: PRIVACY_PATH,
});

export default function Page() {
  return <Privacy />;
}
