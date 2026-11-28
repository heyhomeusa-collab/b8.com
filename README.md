# Brain8

The landing page for Brain8, the cognitive arcade published by HeyHome LLC.

## Local development

Use Node.js 22 or newer. The Next.js project lives at the repository root.

```sh
npm install
npm run dev
npm run lint
npm run build
```

Visit [localhost:3000](http://localhost:3000). Use `npm start` to serve a production build locally.

## Brand and screenshots

Place the original files in `public/images/` using the exact capitalization below. The site displays placeholders until the files are available.

| Filename | Use |
| --- | --- |
| `logo.webp` | Navigation, footer, and favicon |
| `IMG_5349.PNG` | Ranked Cognitive Gauntlet |
| `IMG_5384.PNG` | 3D Cube Stack |
| `IMG_5385.PNG` | Matrix Pulse |
| `IMG_4887.PNG` | Symmetry Pegs |
| `IMG_5383.PNG` | Focus Count |
| `IMG_5379.PNG` | More Gameplay (daily reward wheel) |

## Store launch

Set `iosUrl` and `androidUrl` in `lib/storeConfig.ts` to the live HTTPS store listing URLs. Each platform switches independently from its prelaunch card to a scannable QR code and store link on the next deployment.

## Vercel deployment

1. Import [heyhomeusa-collab/b8.com](https://github.com/heyhomeusa-collab/b8.com) into Vercel. Use the detected Next.js preset, repository root, and `main` as the production branch. The default install and build settings work without environment variables.
2. Add `b8.heyhomeusa.com` under the Vercel project's **Settings → Domains** and apply the DNS record Vercel shows at the DNS provider for `heyhomeusa.com`.
3. Once Vercel verifies the domain, check `/`, `/privacy`, `/terms`, and `/support` on the HTTPS hostname. Confirm that the policy matches the shipped mobile app's data practices before submitting the URLs to the stores.

See the [Vercel Git deployment guide](https://vercel.com/docs/git/vercel-for-github) and [custom domain instructions](https://vercel.com/docs/domains/working-with-domains/add-a-domain).
