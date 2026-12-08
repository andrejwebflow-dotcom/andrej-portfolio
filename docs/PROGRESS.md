# Progress

Status of the build, decisions made along the way, and open questions. Updated at the end of every phase.

## Phases

| # | Phase | Status |
|---|---|---|
| 1 | Setup | Done (approved 2026-12-03) |
| 2 | Static sections | Done (approved 2026-12-03) |
| 3 | Sanity | Done (approved 2026-12-03) |
| 4 | Animations | Done (approved 2026-12-03) |
| 5 | Form, SEO, analytics | Done (approved 2026-12-03) |
| 6 | QA | Done (approved 2026-12-03) |
| 7 | Deploy | In progress (Studio deployed, Cloudflare not set up yet) |

### Phase 1: Setup

- Astro 7, static output, TypeScript strict. Scripts: `dev`, `build` (runs `astro check` first), `check`, `preview`.
- Design tokens in `src/styles/tokens.css`, base styles in `src/styles/global.css`.
- Fonts: Fontsource variable packages (`@fontsource-variable/newsreader`, `@fontsource-variable/hanken-grotesk`), loaded through Astro's built-in Fonts API with the `local` provider. Latin and latin-ext files with unicode ranges; only the latin file of each family is preloaded.
- Base layout with skip link, sticky nav, mobile menu (dialog with focus trap, Escape closes and returns focus to Menu, body scroll lock) and footer.
- Git repository initialized on `main`.

### Phase 2: Static sections

- All sections built as components in `src/components/sections/`: Hero, Work (with `ProjectCard`), Expertise, Marquee, Experience, About, FAQ, Contact.
- All copy lives in `src/data/content.ts` and `src/data/site.ts`, shaped like the Sanity schemas so phase 3 only swaps the data source.
- Images go through `astro:assets` (`<Image>`): responsive `srcset` in WebP, explicit width and height.
- Pure CSS parts are already in: hover states, marquee loop (paused on hover until phase 4, see decisions), availability dot pulse, FAQ open/close.
- Static end states for now: the hero badge shows "Published just now" with the full subheadline, the timeline line is fully amber. The JS parts (typing, word reveal, scroll reveals, timeline progress) come in phase 4.
- The contact form is markup only (button does nothing yet); Web3Forms comes in phase 5.
- Measured against the prototype at 1440 and 390 px: element positions and sizes match within 1 to 2 px, except the items listed under decisions and the hero h1, which is about 15px shorter until phase 4 adds the per-word reveal masks (they add 0.1em padding per line). No horizontal overflow at 360, 390, 768, 1024, 1440, 1920.

### Phase 3: Sanity

- Studio in `/studio` (Sanity 6, own `package.json`), set up by hand instead of `sanity init`. Run it with `npm run dev` inside `/studio` (http://localhost:3333). Includes the Vision tool (GROQ playground).
- Schemas follow the content model in CLAUDE.md, with a description on every field, character limits, and required alt text on every image (`studio/schemaTypes/helpers.ts`). Unused fields (project case study, experience highlights) sit in their own group or are marked "not shown yet".
- Desk structure: Site settings, Home page and About section on top as singletons (no create, duplicate or delete), then Projects, What I do, Experience, FAQ and Tools and tech, each drag-to-reorder.
- Seed: `npm run seed` in `/studio` imports all copy and the three images from `docs/design/assets/`. It uses the logged-in CLI user's token (no token stored), fixed document IDs, and only creates missing documents. `npm run seed -- --replace` overwrites them with the seed copy. Seeded on 2026-12-03: 32 documents, all pass `sanity documents validate`.
- Site: one GROQ query at build time (`src/lib/content.ts`), shared by all components. The build fails with a clear message if Site settings, Home or About is missing. In `astro dev` content is refetched on every reload, so changes published in the Studio show up without a restart.
- Images come from the Sanity CDN (`src/components/SanityImage.astro`): `srcset`, `auto=format` (AVIF/WebP), explicit width and height, `object-position` from the hotspot.
- `home.sections[]` sets each section's heading, intro and visibility. A hidden section also drops its menu link and the rule above it. The section order stays fixed in code.
- `src/data/content.ts`, `src/data/site.ts` and `src/assets/images/` are removed; only the menu labels stay in code (`src/data/nav.ts`).
- Built HTML compared with phase 2: same text, links and alt texts.
- Andrej tested editing and publishing in the Studio.

### Phase 4: Animations

- `src/scripts/motion.ts` (one small module, no dependencies) plus `src/styles/motion.css`. Hero-specific CSS stays in `Hero.astro`, timeline CSS in `Experience.astro`.
- No flash: an inline script in `<head>` sets `data-anim` on `<html>` before first paint, only when IntersectionObserver exists and reduced motion is off. All hidden states are scoped to `[data-anim]`, so without JS, without IntersectionObserver or with reduced motion the page is fully visible in its end state (full subheadline, "Published just now", full amber timeline with lit dots). If the module has not loaded 3 s after the head script ran, it removes `data-anim` so nothing can stay hidden.
- Hero: starts when the hero is visible (IntersectionObserver), timing as in the prototype (words 80 ms + 40 ms stagger, card 300 ms, buttons 450 ms, typing from 550 ms at 17 ms per character, Draft > Editing > Published). Badge labels come from Sanity (`statusDraft`, `statusEditing`, `statusPublished`).
- Scroll reveals: `data-rv` (rise and fade), `data-rv="mask"` (h2), `data-rv="img"` (images), `data-rv="rule"` (section rules), staggered with `--d` using the prototype's delays. Elements already on screen at load wait 700 ms for the hero, as in the prototype.
- Timeline: passive scroll listener throttled with `requestAnimationFrame`; tested growing and shrinking in both directions.
- Hover states, marquee, FAQ and mobile menu animations were already in from phases 1 and 2. The marquee no longer pauses on hover.
- Checked: hero sequence, all 47 reveal elements reach their end state, timeline, reduced-motion path, the "module did not load" fallback, no overflow at 390 and 1440, `astro check` clean, no console errors.
- CLS during the hero sequence measures 0.0003: the badge gets wider (Editing > Published just now) and the caret jumps to the next line. The prototype does the same; Lighthouse rounds it to 0.
- `.claude/launch.json` has a second config, `astro-preview` (built site on port 4330), for when another dev server already holds 4321.

### Phase 5: Form, SEO, analytics

- Contact form (`src/scripts/contact.ts`): posts to Web3Forms with fetch, inline errors per field (`aria-invalid`, `aria-describedby`), focus moves to the first invalid field, "Sending…" while the request runs, success or error message in a `role="status"` line. Honeypot `botcheck` checkbox. Without JS the form posts natively to Web3Forms (native validation, their thank-you page). Tested: validation, error state (no key), success state with a mocked response.
- Config through `astro:env` (`astro.config.mjs`): `PUBLIC_WEB3FORMS_KEY`, `PUBLIC_CF_BEACON_TOKEN`, plus `SITE_URL` for `site`. All public by design; documented in `.env.example`.
- SEO in `BaseLayout.astro`: canonical, Open Graph, Twitter card, share image (Sanity `seo.ogImage` cropped to 1200 × 630, else `public/og-image.png`), `noindex` on the 404.
- JSON-LD (`src/lib/jsonLd.ts`): one `@graph` with `ProfilePage`, `WebSite` and `Person` (jobTitle and worksFor from the current experience entry, address Banja Luka, alumniOf, knowsAbout from the tools list, sameAs from the social links).
- `@astrojs/sitemap` (404 excluded), `robots.txt` and `llms.txt` generated at build time; `llms.txt` is built from the Sanity content.
- 404 page (`src/pages/404.astro`) with nav links that point back to `/#section`.
- Cloudflare Web Analytics beacon, only in production builds and only when the token is set.
- OG image and favicons: sources in `docs/design/brand/` (HTML with the site's fonts), rendered by `node docs/design/brand/render.mjs` with headless Edge/Chrome and sharp into `public/` (og-image.png, favicon.ico, favicon.svg, apple-touch-icon.png, icon-192/512.png, site.webmanifest).
- `astro check` clean, build clean, no em dashes in the built HTML or llms.txt.

### Phase 6: QA

Tested against the production build (`astro preview`). Lighthouse 13.7 and axe-core 4.14 ran from a scratch folder with headless Chrome, not as project dependencies.

- **Lighthouse, mobile:** 96 to 99 performance (median 98, varies with blocking time on this machine), 100 accessibility, best practices and SEO. FCP 0.9 s, LCP 2.0 s, CLS 0, 177 KB total. Before the font change: 96, LCP 2.7 s. **Desktop:** 100 / 100 / 100 / 100, LCP 0.2 s, CLS 0. **404:** 100 / 100 / 100, SEO 63 because it is `noindex` on purpose.
- **LCP 2.0 s instead of the 1.5 s target:** the LCP element is the hero subheadline, which is typed in by JS, so it only counts once typing starts. With the hero animation turned off the same page measures LCP 0.9 s and 100. Also tried: card without the fade, typing from 0 ms, inline CSS, no project images: none moved lab LCP below 2.0 s while the text is typed. Andrej kept the typing effect (see decisions).
- **Fonts:** subset from the Fontsource files by `npm run fonts` (`scripts/subset-fonts.mjs`, ranges and weights in `scripts/font-subsets.mjs`) into `src/assets/fonts/`, 274 KB to 113 KB. Latin file plus a tiny file with Ćć Čč Đđ Šš Žž per family; the opsz axis is kept, the weight axis is limited to the weights in use. Pixel check against the originals: identical at the axis ends (400, Hanken 600); in-between weights (Newsreader 450 to 500, Hanken 500) differ below one pixel (text widths within 0.04%), not visible. A glyph-only subset with untouched axes is pixel-identical but 172 KB and LCP 2.3 s.
- **motion.ts:** reveal delays are read from the inline `--d` instead of `getComputedStyle` (it forced a style recalc per element), and the timeline's first update runs in the next frame instead of during module evaluation. Rechecked: 47 of 47 reveals finish, timeline grows and shrinks.
- **CLS 0:** three fixes. The status badge reserves the width of its longest label (hidden copies in the same grid cell, so it follows the Studio texts). The typing caret is re-inserted on each step, because a moving element counts as a shift. Newsreader has a hand-tuned fallback (`global.css`, size-adjust 105.5%): with the generated one the hero h1 had one line less on 410 to 428px screens and the page jumped when the font arrived. On a very late font one run of five still measured 0.0004 (h1 text reflowing by a few pixels). Devices without Times New Roman (Android) fall back to Georgia or the system serif while loading.
- **Fonts and "Jović":** checked with Chrome's platform-font report: all 12 characters render in Newsreader, none in a fallback.
- **axe (WCAG 2.2 AA + best practices):** 0 violations on home and 404, at 390 and 1440, with and without reduced motion. The only "needs review" items are links with the gradient underline, where axe cannot read the background; checked by script instead: lowest text contrast on the page is 6.03:1 (`--text-3` on `--surface`).
- **Keyboard:** tab order follows the page, every stop has a visible focus ring, nothing gets hidden under the sticky nav, the honeypot is not focusable, the skip link goes to the main content. Mobile menu: focus moves to Close, Tab stays inside, Escape closes and returns focus to Menu, choosing a link closes the menu and the next Tab continues inside that section.
- **Anchors:** every section lands 5 px below the nav (`scroll-margin-top`).
- **Responsive:** no horizontal overflow at 360, 375, 390, 414, 600, 700, 768, 820, 959, 960, 1024, 1280, 1440, 1680 and 1920, on home and 404.
- **Console:** no errors or warnings, no failed requests, on home and 404 at 390 and 1440 after scrolling the whole page.
- **Browsers:** Chrome checked by script. Firefox is not installed and Safari does not run on Windows; the CSS uses nothing with weak support (`backdrop-filter` has the `-webkit-` prefix, the FAQ hides the Safari details marker). Andrej checks Safari on his iPhone and Firefox if he has it.
- `astro check`: 0 errors, 0 warnings, 0 hints.

### Phase 7: Deploy (in progress, 2026-12-05)

Done:
- `wrangler.jsonc` (assets only, `404-page`), `public/_headers` (one year cache for `/_astro/*`, `nosniff`, referrer policy), `.nvmrc` (Node 24), `packageManager` pinned to the local npm so `npm ci` in the cloud matches the lockfile, `wrangler` as a dev dependency.
- Checked with `wrangler dev`: home 200, unknown address 404 with the custom page, headers applied.
- Studio deployed to https://andrej-portfolio.sanity.studio (`appId` in `studio/sanity.cli.ts`).
- `README.md` with editing, deploy and webhook steps.
- Git history checked for secrets: none (no `.env`, no Web3Forms key, no tokens or deploy hooks).
- 2026-12-05 to 07: Andrej created the Cloudflare account and connected the GitHub repo (Workers Builds, `npm run build` + `npx wrangler deploy`, `PUBLIC_WEB3FORMS_KEY` as build variable). Live at https://portfolio.andrejjovic.workers.dev (Worker `portfolio`, account subdomain `andrejjovic`). The canonical URL, `og:url` and sitemap carry the new address.
- Contact form tested on the live site: a realistic message arrives in Web3Forms. A test with name "test", email test@test.com and message "test" was filtered into Web3Forms' Spam tab, so use real-looking text when testing.
- Deploy hook created in Cloudflare and Sanity webhook added; a publish in the Studio started a build (Andrej confirmed).

- Cloudflare Web Analytics: site added for `portfolio.andrejjovic.workers.dev` (manual snippet, since workers.dev is not proxied), `PUBLIC_CF_BEACON_TOKEN` set as a build variable. Checked on the live page: the beacon script loads and the `cdn-cgi/rum` call returns 204. Numbers show up in the dashboard after a while.

- Live checks on 2026-12-07 (https://portfolio.andrejjovic.workers.dev, Lighthouse 13 from a scratch folder, headless Chrome, not a project dependency):
  - **Lighthouse mobile:** performance 98, 98 and 75 in three runs (the 75 had 1 s of blocking time on the first run, the other two 0 ms), accessibility, best practices and SEO 100 in all. LCP 2.4 to 2.5 s (typing effect, see decisions), FCP 1.0 s, CLS 0, 190 KiB. **Desktop:** 100 / 100 / 100 / 100, LCP 0.3 s.
  - **Headers and files:** `_astro` assets `immutable`, HTML revalidated, `nosniff` and referrer policy on every response; robots.txt, sitemap, llms.txt, favicon, share image, manifest all 200; unknown address returns the custom 404 with status 404 and `noindex`.
  - **SEO:** one h1, `lang="en"`, title, description, Open Graph and Twitter tags with the live address, one JSON-LD block (ProfilePage, WebSite, Person with Veza Digital, Banja Luka, LinkedIn and GitHub), no em dashes in the page or llms.txt.
  - **Browser:** no console errors, no horizontal overflow at 390, all 47 reveals reach their end state, hero ends on "Published just now", the analytics beacon loads.
  - Not checked yet: Rich Results test (Google tool, Andrej runs it), Safari on iPhone, Firefox.

To do:
1. Rich Results test on the live address (Andrej), Safari on iPhone.
2. Custom domain, later (not in v1).

Repo clean-up (2026-12-08): an internal line was removed from `CLAUDE.md` and `docs/PROGRESS.md`, and personal notes (`docs/START.md`) were taken out of the repository (kept locally, listed in `.gitignore`). History was rewritten, but GitHub kept the old commits reachable after a short public period, so the repository was deleted and recreated with the same name from the clean history (12 commits). Cloudflare Workers Builds was reconnected to the new repository.

"This portfolio" cover (2026-12-07): `docs/design/assets/this-portfolio.webp` (1600 × 1000, 45 KB) puts the live hero behind a screenshot of the Studio's Site settings, so the role line shown in the hero is the field being edited. The Studio part was cropped to the content area (no account avatar). Uploaded with a one-off script to the published project `project-this-portfolio` (alt text set, no draft left), and added to `studio/scripts/seed-data.ts` so `seed --replace` reproduces it. The rebuild put it on the live site; the image loads at 16:10 with alt text and explicit width and height.

## Font coverage (what is safe to type in the Studio)

Both families (Newsreader and Hanken Grotesk) contain:

- English letters, digits and all keyboard symbols (U+0020 to U+007E).
- Our letters: č ć š ž đ Č Ć Š Ž Đ.
- Western European letters and symbols (U+00A0 to U+00FF): é è ü ö ä ñ ç ß å ø and similar, © ® ° ± × ÷ « » § · ¼ ½ ¾, non-breaking space. Also Œ œ.
- Typography: ‘ ’ ‚ “ ” „ (quotes and apostrophes), – (en dash), — (in the font, but not used in site copy), … • ‹ ›, € ™, − (minus).

**Not in the fonts:** arrows (↗ ← → ↑ ↓; the original font files have none), emoji, Cyrillic, Greek, and letters of other languages (for example ł, ő, ř). They still show, but in a system font. The arrows on the site are icons, not text, so they are not affected. To add characters: edit `scripts/font-subsets.mjs`, run `npm run fonts`.

## Notes for phase 7

- Safari (iPhone) and Firefox are still untested.

## Decisions

| Date | Decision | Why |
|---|---|---|
| 2026-12-02 | Variable font files instead of static weights | Only way to get Newsreader's optical size axis from Fontsource. The opsz file is 132 KB; revisit with subsetting in QA if Lighthouse flags it. |
| 2026-12-02 | Astro Fonts API (`local` provider) on top of Fontsource files | Generates metric-matched fallback fonts (helps CLS 0) without a new dependency. |
| 2026-12-02 | Extra tokens `--line-soft` (#2A2925) and `--nav-bg` | Used by the prototype's nav and menu borders, missing from the token list. |
| 2026-12-02 | Mobile menu uses the same side padding as the nav | Close lands exactly where Menu was; the prototype's fixed 20px only differs on tablet widths. |
| 2026-12-02 | Email in the mobile menu is a `mailto` link | Same look as the prototype, but usable. |
| 2026-12-03 | Made by Libra is not a Veza client project | Confirmed by Andrej; safe to show with its live link. |
| 2026-12-03 | Portfolio repo goes public only before launch | After a check that it contains no secrets. Done 2026-12-08, see below. |
| 2026-12-03 | "This portfolio" card image | Moved to phase 6 or 7 (Andrej, 2026-12-03): Claude takes the screenshot once the site looks final. |
| 2026-12-03 | "Download CV" buttons render only when `cvFile` is set | CV not ready yet. Until then the hero shows "Get in touch" plus the LinkedIn and GitHub icons, and the contact list has two rows. |
| 2026-12-03 | Outlined buttons, icon links and contact rows use `content-box` sizing | The prototype has no global `border-box`, so these are 2 px taller than their min-height. Matched exactly. |
| 2026-12-03 | Form inputs: 14px text (as in the prototype), 16px below 700px | iOS Safari zooms the page when focusing an input with text under 16px. |
| 2026-12-03 | Experience roles are `<h3>` instead of `<p>` | Same look, better heading outline for SEO and screen readers. |
| 2026-12-03 | Button label roll uses a second `aria-hidden` span instead of `::after` | Chrome reads generated content into the accessible name ("Get in touchGet in touch"). |
| 2026-12-03 | All external project links open in a new tab | The prototype only did this for Ordinacija; made it consistent. |
| 2026-12-03 | GitHub repo created as private: https://github.com/andrejwebflow-dotcom/andrej-portfolio | Goes public before launch, after a secrets check. |
| 2026-12-03 | Commits signed as "Andrej Jović" with the GitHub noreply email (repo-level git config) | Links commits to the GitHub profile without exposing the personal email in a public history. |
| 2026-12-03 | Studio for phase 3 uses the existing project `0yegj2x0` (`sanity init --project 0yegj2x0`), not Sanity's quickstart, which creates a new project | Andrej already created the project. Schemas follow the content model in CLAUDE.md, not the quickstart's default blog schema. |
| 2026-12-03 | Sizes use `vw` instead of the prototype's `cqi` | Allowed by CLAUDE.md; difference is under 1% (scrollbar width). |
| 2026-12-03 | Studio written by hand, not with `sanity init` | `init` is interactive and adds a starter schema; by hand the Studio has only what CLAUDE.md lists. CORS for localhost:3333 was already set. |
| 2026-12-03 | `@sanity/vision` and `@types/node` added to the Studio | Approved by Andrej. Vision for testing GROQ queries; Node types so the seed scripts are type-checked too. |
| 2026-12-03 | Project image background is always `--surface` | The prototype set white behind the Ordinacija screenshot. Images use `object-fit: cover`, so it only showed while loading; not worth an extra CMS field. Approved by Andrej. |
| 2026-12-03 | Hotspot sets `object-position` (0% when it touches the left/top edge, 50% centred, 100% right/bottom) | Andrej controls the crop of the 16:10 cards and the 4:5 / 4:3 About photo from the Studio. Seed hotspots reproduce the prototype (Ordinacija "left top", portrait "center 25%"). |
| 2026-12-03 | About body rendered by a small built-in renderer (`src/lib/portableText.ts`) | The schema allows only paragraphs, bold, italic and links, so no Portable Text package is needed. |
| 2026-12-03 | CV downloads use the Sanity CDN `?dl=` URL | Browsers ignore the `download` attribute on other domains; `?dl=` forces a download with the original file name. |
| 2026-12-03 | The `about` singleton is labelled "About section" in the Studio | It holds the About section's content, not a separate page; the label and field description say where its heading and visibility live (Home page > Sections). Schema name stays `about`, as in CLAUDE.md. |
| 2026-12-03 | Line endings normalized to LF in the working tree | Some files were checked out as CRLF; `.gitattributes` already stores LF, so no content change in git. |
| 2026-12-03 | Hero h1 keeps real spaces between the word masks (`word-spacing: 0.01em` instead of `margin-right: 0.22em`) and has no `aria-label` | The prototype's spans had no spaces, so crawlers and copy-paste read "Fastwebsitesyour...". Same gap, measured within 1 px of the prototype. |
| 2026-12-03 | Subheadline typing keeps the full sentence in one paragraph: the untyped part is transparent, the caret is absolutely positioned | The sentence is in the DOM once (no hidden duplicate for SEO), its height is reserved by the real text, and the caret cannot cause a line break inside a word. |
| 2026-12-03 | Fake CMS label and status badge are `aria-hidden` | Decorative; screen readers read only the headline and the subheadline. |
| 2026-12-03 | Images really unclip: revealed state is `inset(0 round 10px)` | In the prototype `clip-path` went from `inset()` to `none`, which browsers cannot animate, so the clip snapped open. CLAUDE.md asks for a 1 s unclip. |
| 2026-12-03 | Reveal transitions are removed once a reveal finishes (`data-rv-done`) | In the prototype the reveal transition overrode the contact email's underline hover (and added its 160 ms delay). |
| 2026-12-03 | New token `--error` (#F08A7E) for form errors | The prototype has no error state. 7:1 contrast on `--bg`. |
| 2026-12-03 | Form state copy written by Claude (errors, "Sending…", success, error with the email address) | The prototype has no copy for these states. Approved by Andrej with phase 5. |
| 2026-12-03 | Favicon is a Newsreader "A" in amber on graphite | An "A" plus a caret read as "AI". |
| 2026-12-03 | City (Banja Luka) for JSON-LD lives in `src/data/seo.ts` | No Studio field for it in the content model; changes rarely. |
| 2026-12-03 | Web3Forms honeypot only, no captcha | Free plan: domain restriction, reCAPTCHA and Turnstile are Pro. The docs call the honeypot less effective than a captcha; revisit if spam shows up. |
| 2026-12-03 | Marquee keeps running on hover | Andrej's call after reviewing phase 4; the prototype and CLAUDE.md paused it. CLAUDE.md updated. |
| 2026-12-03 | Fonts subset with `subset-font` (devDependency), output committed in `src/assets/fonts/` | Approved by Andrej in phase 6. Mobile Lighthouse 96 to 99, LCP 2.7 to 2.0 s. Characters outside the subset fall back to the metric-matched system font; add them in `scripts/font-subsets.mjs` and run `npm run fonts`. |
| 2026-12-03 | Hero subheadline keeps the typing effect; lab LCP 2.0 s accepted instead of the 1.5 s target | Andrej's call in phase 6. Showing the sentence at once would give LCP 0.9 s but change the approved hero. Real devices should see LCP around 1 s. |
| 2026-12-05 | `wrangler` added as a dev dependency | Approved by Andrej. Same version locally and in Workers Builds. |
| 2026-12-05 | Studio hostname `andrej-portfolio` | Andrej's choice. |
| 2026-12-07 | Live address `portfolio.andrejjovic.workers.dev` (Worker `portfolio`, account subdomain `andrejjovic`) | Andrej did not like the first address (`andrej-portfolio.andrej-webflow.workers.dev`). Free; a custom domain comes later. |
| 2026-12-08 | Repository deleted and recreated (same name, clean history, `main` only) | Rewriting history is not enough on GitHub: commits stay reachable by hash (activity feed, events API) after a repo was public. Only a new repository drops them. |
| 2026-12-08 | Repository is public, no licence file | Andrej's choice: the code is visible as a reference, all rights reserved (see the README). |

## Links and accounts

- Studio: https://andrej-portfolio.sanity.studio
- Live site: https://portfolio.andrejjovic.workers.dev
- Made by Libra: https://madebylibra.com
- LinkedIn: https://www.linkedin.com/in/andrej-jovic/
- GitHub: https://github.com/andrejwebflow-dotcom
- Repo: https://github.com/andrejwebflow-dotcom/andrej-portfolio (public)
- Sanity project: "Portfolio site", project ID `0yegj2x0`, dataset `production` (https://www.sanity.io/manage/project/0yegj2x0). Sanity CLI logged in on Andrej's machine (GitHub login).
- Veza Digital: https://www.vezadigital.com (set on the experience entry in Sanity and in the seed; used for JSON-LD `worksFor` in phase 5)
- Ordinacija demo: https://ordinacija-rho.vercel.app (repo private, "Code available on request")

## Open questions

- [ ] **CV:** buttons are hidden for now. When the PDF is ready it becomes the `cvFile` field in Sanity (phase 3) and the buttons appear.
- [x] **"View the repository" link** points to `github.com/andrejwebflow-dotcom/andrej-portfolio`, which works now that the repo is public (2026-12-08).
- [x] **"This portfolio" screenshot:** done 2026-12-07, see phase 7.
- [x] **Favicon:** Newsreader "A", rendered with the OG image in phase 5.
- [ ] **Web3Forms access key:** created (form "Portfolio contact", website set to `localhost`) and in the local `.env`; a real test submission arrived on 2026-12-03 (in Gmail spam, sent with test@test.com). In phase 7: add the key to Workers Builds and change the form's website in Web3Forms to the live address. Free monthly limit not verified (the pricing page blocks automated reads); Andrej checks it when signing up.
- [ ] **Cloudflare Web Analytics token:** in phase 7, when the Cloudflare account and site exist.
- [x] **SITE_URL:** the fallback in `astro.config.mjs` is now the live address, https://portfolio.andrejjovic.workers.dev (2026-12-07). Change it when a custom domain is added.
