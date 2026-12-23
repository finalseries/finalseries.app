import type { Metadata } from "next";
import { Moved } from "@/components/site/moved";
import { BASE } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;

/** The addresses the Chinese pages had before FinalTools moved to its own folder. */
export function generateStaticParams() {
  return [{ locale: "zh-tw" }, { locale: "zh-cn" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { alternates: { canonical: `${BASE}${(await params).locale}/` } };
}

export default async function Page({ params }: Props) {
  return <Moved to={`${BASE}${(await params).locale}/`} />;
}
