import type { Content } from "@/content/types";
import type { Release } from "@/lib/release";
import { PLUGINS_REPO, REPO } from "@/lib/site";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { Actions } from "./actions";
import { Headline, Reveal } from "./motion";
import { Wallpaper } from "./wallpaper";

export function Faq({ content }: { content: Content }) {
  const t = content.faq;
  return (
    <section id="faq" className="mx-auto grid max-w-[84rem] gap-10 px-4 py-24 md:px-8 md:py-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
      <h2 className="display text-[clamp(2.2rem,4.4vw,3.6rem)]">{t.title}</h2>
      <Accordion defaultValue={[0]}>
        {t.items.map((item, i) => (
          <AccordionItem key={item.q} value={i}>
            <AccordionTrigger className="py-5 text-lg hover:no-underline md:text-xl **:data-[slot=accordion-trigger-icon]:mt-1 **:data-[slot=accordion-trigger-icon]:size-5">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="max-w-[44rem] pb-6 text-base leading-relaxed wrap-anywhere text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

export function Closing({ content, release }: { content: Content; release: Release }) {
  const t = content.cta;
  return (
    <section className="px-3 pb-3 md:px-5 md:pb-5">
      <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
        <Wallpaper />
        <div data-centred className="glass relative m-3 rounded-[1.4rem] px-5 py-20 text-center md:m-6 md:rounded-[2rem] md:py-32">
          <Headline lines={t.title} className="text-[clamp(2.5rem,7vw,6rem)] [&_.metal]:mx-auto [&>span>span]:mx-auto" />
          <Reveal>
            <p className="mt-6 text-lg text-white/80 md:text-xl">{t.lead}</p>
            <Actions content={content} release={release} className="mt-9 [&_p]:text-white/75" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer({ content }: { content: Content }) {
  const t = content.footer;
  const links = [
    ["GitHub", REPO],
    [t.pluginsRepo, PLUGINS_REPO],
    [t.releases, `${REPO}/releases`],
    [t.issues, `${REPO}/issues/new`],
  ];
  return (
    <footer className="mx-auto flex max-w-[84rem] flex-col gap-5 px-4 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
      <p>FinalTools · {t.license}</p>
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} className="rounded transition-colors hover:text-foreground">{label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
