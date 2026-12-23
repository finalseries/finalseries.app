import type { Metadata } from "next";
import { Moved } from "@/components/site/moved";
import { BASE } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: BASE } };

/** Goes to FinalTools until FinalSeries has a home page of its own. */
export default function Page() {
  return <Moved to={BASE} />;
}
