import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: "FinalTools" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ background: "#07080a", color: "#fff" }}>
      <body>{children}</body>
    </html>
  );
}
