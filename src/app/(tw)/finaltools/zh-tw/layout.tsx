import { Noto_Sans_TC } from "next/font/google";
import { latin } from "@/app/fonts";
import "@/app/globals.css";
import { zhTW } from "@/content/zh-tw";
import { siteMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = siteMetadata(zhTW);

const han = Noto_Sans_TC({ variable: "--font-han", preload: false });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW" className={`dark ${latin.variable} ${han.variable}`}>
      <body>{children}</body>
    </html>
  );
}
