# FinalTools website

The site for [FinalTools](https://github.com/finalseries/FinalTools), at `finalseries.app`. Next.js (static export),
shadcn/ui and Motion.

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
| Domain and repository links | `src/lib/site.ts` |

The version, size and download link come from the latest GitHub release when the site is built (`src/lib/release.ts`).
If GitHub can't be reached, the values written there are used.

A first visit to `/` from a browser set to Chinese goes to `/zh-tw` or `/zh-cn`. Choosing a language in the menu
overrides that.

## Publishing

A push to `main` builds the site and puts it on GitHub Pages (`.github/workflows/deploy.yml`). After a new FinalTools
release, build it again so that it shows the new version:

```sh
gh workflow run deploy.yml -R finalseries/finalseries.app
```

The domain is registered at Porkbun and its DNS is at Cloudflare. Every record below is **DNS only** (grey cloud): with
the proxy on, GitHub can't issue or renew the certificate.

| Type | Name | Content |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `finalseries.github.io` |

Browsers open `.app` addresses over HTTPS only, so keep **Enforce HTTPS** on in Settings → Pages.
