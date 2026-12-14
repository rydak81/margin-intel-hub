# IndexNow

IndexNow tells Bing and the other IndexNow engines (Yandex, Seznam, Naver and others) which pages changed. It does not reach Google; keep using Search Console for that. It costs nothing.

## Pieces
- **Key:** one constant, `INDEXNOW_KEY` in `lib/indexnow.ts`. The same value is the body of `public/<key>.txt`, served at `https://marketplacebeta.com/<key>.txt`. An IndexNow key is public by design. If `INDEXNOW_KEY` is set in the environment and is a valid key (8 to 128 letters, digits or dashes), it overrides the committed key and is served from `https://marketplacebeta.com/indexnow-key.txt`. With no environment variable, the committed key is what gets submitted.
- **Production ping:** The Vercel build command is `node scripts/vercel-build.mjs` (also `npm run build`). It runs `next build`, then `node scripts/indexnow-submit.mjs --on-deploy`. That step pings only when `VERCEL=1` and `VERCEL_ENV=production`. Preview deploys, development, and local builds do not call the network. It reads the sitemap just built, compares lastmod dates with the live sitemap, and POSTs only the URLs that changed (or the full list if the live sitemap cannot be read) to `https://api.indexnow.org/indexnow`. The host is `marketplacebeta.com` (never `www`). At most 10,000 URLs per request. A failure is logged and the build still succeeds.

## Manual submit
```
npm run indexnow -- --since 2026-11-02            # dry run: review the list
npm run indexnow -- --since 2026-11-02 --submit   # send
npm run indexnow -- --url https://marketplacebeta.com/fees/amazon --submit
```
200 or 202 means received. 400, 403 or 422 means a problem with the key, the key file or the URLs. 429 means too many submissions, so slow down.
