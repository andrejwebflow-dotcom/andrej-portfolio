# Andrej Jović, portfolio

Single-page portfolio built with [Astro](https://astro.build) (static output) and [Sanity](https://www.sanity.io), hosted on Cloudflare Workers with static assets.

| What | Where |
|---|---|
| Content editor (Sanity Studio) | https://andrej-portfolio.sanity.studio |
| Live site | https://portfolio.andrejjovic.workers.dev |
| Hosting and builds | Cloudflare dashboard, Workers & Pages, `portfolio` |
| Contact form messages | Sent by email through [Web3Forms](https://web3forms.com) |
| Visitor statistics | Cloudflare dashboard, Web Analytics |

## Editing content

1. Open the Studio and log in.
2. Change a document. Singletons (Site settings, Home page, About section) are at the top; lists (Projects, What I do, Experience, FAQ, Tools and tech) can be reordered by dragging.
3. Click **Publish**.

Publishing triggers a new build, and the change is live a few minutes later. Drafts are never shown on the site.

Things worth knowing:

- **CV:** upload the PDF in Site settings. The "Download CV" buttons appear only when a file is set.
- **Last updated** in Site settings is a manual date. Change it when you make a real update.
- **Images** need alt text. Set the hotspot to control how an image is cropped.
- **Characters:** the fonts cover English, Bosnian and Western European letters. Arrows, emoji and Cyrillic show in a system font.
- **Copy rules:** no em dashes. Never publish client names, screenshots, links or numbers from agency work without written approval, and never publish test account logins.

## Local development

Needs Node 24.

```powershell
npm install
```

```powershell
npm run dev
```

The site runs on http://localhost:4321 and shows published content after a page reload.

For the Studio (http://localhost:3333):

```powershell
npm --prefix studio install
```

```powershell
npm --prefix studio run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Type check and build into `dist/` |
| `npm run preview` | Serve the built site |
| `npm run check` | Type check only |
| `npm run fonts` | Rebuild the font subsets (`scripts/font-subsets.mjs`) |
| `node docs/design/brand/render.mjs` | Rebuild the share image and favicons |
| `npm run deploy` | Build and deploy from this machine (needs `npx wrangler login` once) |
| `npm --prefix studio run deploy` | Publish a new version of the Studio |
| `npm --prefix studio run seed` | Create missing documents with the original copy |

`npm --prefix studio run seed -- --replace` overwrites the content in Sanity with the original copy. Edits made in the Studio are lost.

## Environment variables

Copy `.env.example` to `.env` for local builds. For production, set the same names in Cloudflare under the Worker's **Settings > Build > Variables and secrets**.

| Name | Value |
|---|---|
| `SITE_URL` | Public address of the site (canonical URLs, sitemap, share image). Optional: defaults to the workers.dev address in `astro.config.mjs`. Set it when a custom domain is added |
| `PUBLIC_WEB3FORMS_KEY` | Web3Forms access key |
| `PUBLIC_CF_BEACON_TOKEN` | Cloudflare Web Analytics site token |

All three end up in the built pages, so none of them is a secret. A variable change takes effect on the next build.

## Deploying

### Code changes

Push to `main`. Cloudflare Workers Builds runs `npm run build`, then `npx wrangler deploy` (configuration in `wrangler.jsonc`, response headers in `public/_headers`).

### Setting up Workers Builds (once)

1. Cloudflare dashboard, **Workers & Pages**, create a Worker by importing the GitHub repository.
2. Project name `portfolio` (must match `name` in `wrangler.jsonc`).
3. Build command `npm run build`, deploy command `npx wrangler deploy`, branch `main`.
4. Add the environment variables above.

### Rebuild on publish (once)

1. In Cloudflare: the Worker, **Settings > Builds > Deploy Hooks**. Create a hook for `main` and copy its URL. The URL works like a password: never commit it or share it.
2. In [sanity.io/manage](https://www.sanity.io/manage/project/0yegj2x0): **API > Webhooks**, create a webhook:
   - URL: the deploy hook URL
   - Dataset: `production`
   - Trigger on: Create, Update, Delete
   - Filter: `_type in ["siteSettings", "home", "about", "project", "experience", "expertise", "faq", "techItem"]`
   - HTTP method: `POST`
   - Drafts: off

## If something goes wrong

- **A published change is not live:** check the Worker's build list in Cloudflare, then the webhook's attempts log in Sanity. A new build can also be started from the Cloudflare dashboard.
- **The build fails with "Sanity content missing":** Site settings, Home page or About section is not published.
- **The form shows an error:** check `PUBLIC_WEB3FORMS_KEY` and the allowed website in Web3Forms.
- **A bad deploy:** in Cloudflare, open the Worker's **Deployments** and roll back to the previous version.

## Layout

```
src/            Astro site: components, layouts, pages, styles, scripts, Sanity queries
public/         Files copied as they are (icons, share image, headers)
studio/         Sanity Studio: schemas, desk structure, seed script
docs/           Design prototype, assets and project notes
wrangler.jsonc  Cloudflare configuration
```

## License and credits

Copyright © 2026 Andrej Jović. All rights reserved. The code is public so it can be read, not so it can be copied or reused without permission. The text, photo and project screenshots are mine.

Fonts: Newsreader and Hanken Grotesk, used under the SIL Open Font License 1.1. The files in `src/assets/fonts/` are subsets of the [Fontsource](https://fontsource.org) packages.
