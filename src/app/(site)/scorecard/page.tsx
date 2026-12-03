import Scorecard from "@/components/Scorecard";
import { SCORECARD_DESCRIPTION, SCORECARD_PATH, SCORECARD_TITLE } from "@/data/scorecard";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: SCORECARD_TITLE,
  description: SCORECARD_DESCRIPTION,
  path: SCORECARD_PATH,
});

export default function Page() {
  return <Scorecard />;
}
