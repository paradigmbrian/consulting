import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { activeCampaign } from "@/data/campaign";

/** Pages that follow the campaign switch: "/", /terms, /privacy. */
export default function ActiveLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header campaign={activeCampaign} />
      <main>{children}</main>
      <Footer campaign={activeCampaign} />
    </>
  );
}
