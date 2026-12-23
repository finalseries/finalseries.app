import { Noto_Sans_SC } from "next/font/google";
import { latin } from "@/app/fonts";
import "@/app/globals.css";
import { zhCN } from "@/content/zh-cn";
import { siteMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = siteMetadata(zhCN);

const han = Noto_Sans_SC({ variable: "--font-han", preload: false });

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={`dark ${latin.variable} ${han.variable}`}>
      <body>{children}</body>
    </html>
  );
}
