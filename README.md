# finalseries.app

The website of the FinalSeries projects. Next.js (static export), shadcn/ui and Motion.

| Address | Page |
| --- | --- |
| `/finaltools/`, `/finaltools/zh-tw/`, `/finaltools/zh-cn/` | [FinalTools](https://github.com/finalseries/FinalTools) |
| `/` | Goes to `/finaltools/` until there is a home page |
| `/zh-tw/`, `/zh-cn/` | Old addresses, go to the pages under `/finaltools/` |

Another project gets its own folder next to `finaltools`. Only its web page belongs here; its code stays in its own
repository.

```sh
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # writes the finished site to out/
```

## Where things are

| To change | Edit |
| --- | --- |
| Words, in English, Traditional and Simplified Chinese | `src/content/` |
| Colours, the glass, the metal | `src/app/globals.css` |
| A section of the page | `src/components/site/` |
| Domain, addresses and repository links | `src/lib/site.ts` |

The version, size and download link come from the latest GitHub release when the site is built (`src/lib/release.ts`).
If GitHub can't be reached, the values written there are used.

A first visit to `/finaltools/` from a browser set to Chinese goes to the Chinese page. Choosing a language in the menu
overrides that.

## Publishing

A push to `main` builds the site and puts it on GitHub Pages (`.github/workflows/deploy.yml`). After a new FinalTools
release, build it again so that it shows the new version:

```sh
gh workflow run deploy.yml -R finalseries/finalseries.app
```

The domain is registered at Porkbun and its DNS is at Cloudflare. `@` and `www` point at GitHub Pages with the proxy **on**
(orange cloud), so visitors get Cloudflare's certificate, and Cloudflare sends HTTP to HTTPS and `www` to the root.

- Keep the SSL/TLS mode at **Full**. GitHub can't issue a certificate for a proxied domain, so Full (strict) is likely to
  fail, and Flexible leaves the way to GitHub unencrypted.
- **Enforce HTTPS** in Settings → Pages stays off: it needs GitHub's own certificate.
