import type { Content } from "@/content/types";
import type { Release } from "@/lib/release";
import { REPO } from "@/lib/site";
import { ButtonLink } from "./button-link";
import { GithubMark, WindowsMark } from "./glyphs";

const big = "h-13 rounded-full px-7 text-base font-semibold [&_svg:not([class*='size-'])]:size-5 gap-2.5";

/** The two buttons and the line under them, in the hero and at the end. */
export function Actions({
  content,
  release,
  className,
}: {
  content: Content;
  release: Release;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-3 in-data-[centred]:justify-center">
        <ButtonLink href={release.installer} className={big}>
          <WindowsMark />
          {content.download}
        </ButtonLink>
        <ButtonLink href={REPO} variant="outline" className={big}>
          <GithubMark />
          {content.source}
        </ButtonLink>
      </div>
      <p className="mt-4 text-sm [word-spacing:0.14em] text-muted-foreground">
        {release.version} · {release.size} · {content.hero.requirements}
      </p>
    </div>
  );
}
