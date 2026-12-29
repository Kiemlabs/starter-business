# Maat

A commission site for a fictional furniture workshop in Ghent, Belgium. The project gallery, case studies and quote form all work with browser JavaScript disabled.

## Run locally

Use Node.js 22.18 or newer and npm in a clone or GitHub template. The project pins [Kiem](https://kiem.build/) 0.0.1-alpha.8 as `kiem`.

```sh
npm ci
npm run dev
```

Open the URL printed by Kiem. To check links, build, exercise the production request handlers in memory and preview the result, run

```sh
npm run check -- --links
npm test
npm run preview
```

## Take a tour

1. Open a commission. The home page and the three detail routes draw from `src/pieces.ts`. Add an item and a matching illustration in `public/` to build a fourth page.
2. Open **Get a quote**. Try `sam@example.org`, choose **Storage**, and enter a ten-character or longer brief. The browser posts to `/contact/`. A valid request redirects to `/checked/` with HTTP 303.
3. Read `src/pages/contact.page.ts`. The loader accepts one value per field. Bad input returns a 422 page with fixed error messages. The test suite also sends duplicate fields and a foreign origin.
4. Run `npm run kiem -- why /contact --server` to see why a prerendered form requires Node. Check the browser budget with `npm run check -- --max-js 0`.

Use sample details. The handler discards the brief and sends no email. Connect your delivery service and add abuse controls before inviting real enquiries. Replace the illustrative `LocalBusiness` JSON-LD in `src/pages/index.kiem` with verified details for your business.

## Deployment

Before publishing, replace `maat.example` throughout `src/` with your own host. Supply a raster Open Graph image in `src/layouts/Site.kiem` for preview clients that do not support SVG. Run `npm test` to recheck canonical URLs and social metadata.

Run `npm run build` and deploy the complete `dist/` directory on Node. Run `npm start` from the project root (or `node dist/server.mjs`). Serving only `dist/client/` omits the request handlers. Keep the server files outside the public directory. Behind a reverse proxy, set `KIEM_ORIGIN` to the exact public origin, including the scheme and any non-default port. Use the local defaults during development.

Original demo content and illustrations. MIT licensed.
