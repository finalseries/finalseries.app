import type { Metadata, Viewport } from "next";
import type { Content } from "@/content/types";
import { BASE, LOCALES, SITE_URL } from "./site";

export const viewport: Viewport = { themeColor: "#07080a", colorScheme: "dark" };

export function siteMetadata(content: Content): Metadata {
  const here = LOCALES.find((l) => l.id === content.locale)!;
  const { title, description } = content.meta;
  const image = `/og${here.id === "en" ? "" : `-${here.id.toLowerCase()}`}.png`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    icons: { icon: "/icon.png", apple: "/icon.png" },
    alternates: {
      canonical: here.path,
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [l.id, l.path])),
        "x-default": BASE,
      },
    },
    openGraph: {
      type: "website",
      siteName: "FinalTools",
      url: here.path,
      locale: here.id.replace("-", "_"),
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: "FinalTools" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
