# Brain8

The landing page for Brain8, the cognitive arcade published by HeyHome LLC.

## Local development

Use Node.js 22 or newer. The Next.js project lives at the repository root.

```sh
npm install
npm run dev
npm run lint
npm test
npm run build
```

Visit [localhost:3000](http://localhost:3000). Use `npm start` to serve a production build locally.

## Brand and gameplay screenshots

The approved emblem, hero lockup, title-only mark and favicon are the `brain8-*` assets in `public/images/`. Gameplay captures live in `public/images/gameplay/` as local, optimized WebP files at their native 440 × 956 dimensions. The game gallery uses this order: Tactile Scales, Operator Pop, 3D Cube Stack, Stroop Drops, Symbol Match, Time Difference, Analog PSI Gauge and Order Recall. Order Recall has separate Memorize and Recall views within one game entry.

The screenshot set also includes the Play hub and Practice Lab, timed-mode and Ranked Cognitive Gauntlet views, Symbol Match results and history, and Missions and Trophies. Mission definitions, trophy rewards, balances and free baseline offers can change; review the captured details with the product owner before publication. Do not use the capture package's original JPEGs or internal contact sheet as website assets.

## Store launch

After verifying the listings, set `iosUrl` and `androidUrl` in `lib/storeConfig.ts` to their HTTPS URLs. Each platform switches independently from Coming Soon to a direct store link and a desktop QR code on the next deployment.

## Local design tuning

Run `npm run dev`. For optional, reproducible overrides, create the ignored `brain8-preview.local.json` in the project root, then reload the page in development. Keep a copy of the JSON to repeat a particular setup. The production build always uses the approved defaults.

```json
{
  "intensity": 1.5, "spread": 0.8, "speed": 1,
  "logoWidth": 87, "opacityMin": 0.89, "opacityMax": 1, "logoOffset": 0,
  "titleScale": 1, "spacing": 1, "brightness": 1,
  "glassOpacity": 0.72, "cardGlow": 0.11, "viewport": 0,
  "desktopProjection": 2.28, "desktopFieldWidth": 1480,
  "desktopFieldHeight": 108, "desktopFade": 15
}
```

`viewport` caps the landing area width in pixels for layout review. Use the browser viewport controls to exercise actual media queries. Use 0 for the normal full-width preview.

The desktop field projection is a horizontal multiplier. The stage cap is in CSS pixels, and field height and each edge fade are percentages of the existing scene and canvas respectively. A v1.0.0 comparison uses 1.55, 1120, 100 and 11 for those four values. Remove the local JSON to restore the v1.1.0 defaults.

## Vercel deployment

1. Import [heyhomeusa-collab/b8.com](https://github.com/heyhomeusa-collab/b8.com) into Vercel. Use the detected Next.js preset, repository root, and `main` as the production branch. The default install and build settings work without environment variables.
2. Add `b8.heyhomeusa.com` under the Vercel project's **Settings → Domains** and apply the DNS record Vercel shows at the DNS provider for `heyhomeusa.com`.
3. Once Vercel verifies the domain, check `/`, `/privacy`, `/terms`, and `/support` on the HTTPS hostname. Confirm that the policy matches the shipped mobile app's data practices before submitting the URLs to the stores.

See the [Vercel Git deployment guide](https://vercel.com/docs/git/vercel-for-github) and [custom domain instructions](https://vercel.com/docs/domains/working-with-domains/add-a-domain).
