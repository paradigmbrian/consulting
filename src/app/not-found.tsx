import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "@/components/NotFound";
import { activeCampaign } from "@/data/campaign";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return (
    <>
      <Header campaign={activeCampaign} />
      <main>
        <NotFound />
      </main>
      <Footer campaign={activeCampaign} />
    </>
  );
}
