import type { Content } from "@/content/types";
import { getRelease } from "@/lib/release";
import { Clipboard } from "./clipboard";
import { Closing, Faq, Footer } from "./closing";
import { Hero } from "./hero";
import { Letters } from "./letters";
import { MotionRoot } from "./motion";
import { Nav } from "./nav";
import { Plugins } from "./plugins";
import { Privacy } from "./privacy";
import { Shot } from "./shot";

export async function SitePage({ content }: { content: Content }) {
  const release = await getRelease();
  return (
    <MotionRoot>
      <Nav content={content} />
      <main>
        <Hero content={content} release={release} />
        <Letters content={content} />
        <Clipboard content={content} />
        <Shot content={content} />
        <Plugins content={content} />
        <Privacy content={content} />
        <Faq content={content} />
        <Closing content={content} release={release} />
      </main>
      <Footer content={content} />
    </MotionRoot>
  );
}
