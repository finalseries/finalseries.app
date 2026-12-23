/** Sends the visitor on. GitHub Pages can't answer with a redirect, so the page does it. */
export function Moved({ to }: { to: string }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `location.replace("${to}"+location.search+location.hash)` }} />
      <noscript dangerouslySetInnerHTML={{ __html: `<meta http-equiv="refresh" content="0;url=${to}"><a href="${to}" style="color:inherit">FinalTools</a>` }} />
    </>
  );
}
