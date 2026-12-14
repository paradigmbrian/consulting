import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/** Startup pages: always the startup header and footer, whichever campaign is active. */
export default function StartupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header campaign="startup" />
      <main>{children}</main>
      <Footer campaign="startup" />
    </>
  );
}
