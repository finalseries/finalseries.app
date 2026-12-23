import { latin } from "@/app/fonts";
import "@/app/globals.css";
import { en } from "@/content/en";
import { siteMetadata } from "@/lib/metadata";
import { LOCALE_KEY } from "@/lib/site";

export { viewport } from "@/lib/metadata";
export const metadata = siteMetadata(en);

/** Sends a first visit from a Chinese browser to its own page, before anything is painted. */
const pickLanguage = `try{if(location.pathname==="/"&&!localStorage.getItem("${LOCALE_KEY}")){var l=(navigator.language||"").toLowerCase();if(l.indexOf("zh")===0)location.replace((/hant|tw|hk|mo/.test(l)?"/zh-tw":"/zh-cn")+location.hash)}}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${latin.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
        {children}
      </body>
    </html>
  );
}
