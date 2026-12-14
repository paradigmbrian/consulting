import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/** Small business pages: always the small business header and footer. */
export default function SmbLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header campaign="smb" />
      <main>{children}</main>
      <Footer campaign="smb" />
    </>
  );
}
