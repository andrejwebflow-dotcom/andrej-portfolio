# CLAUDE.md: Andrej Jović portfolio

Instructions for Claude Code working on this repository. Read this file fully before doing anything, then read `docs/design/prototype.html`.

## Who and what

- **Owner:** Andrej Jović, frontend developer from Banja Luka. Webflow developer at Veza Digital (Webflow Premium Partner agency). Also works with Astro, Sanity and Next.js.
- **Goal of the site:** get hired by agencies (main goal) and win freelance clients (secondary).
- **The site:** a single-page portfolio in English, dark theme, built with Astro + Sanity.
- **Talk to Andrej in Bosnian (ijekavica).** Code, comments, commits and all site copy are in English.

## Source of truth

1. `docs/design/prototype.html`: the approved design. It is a working HTML/CSS/JS prototype with the final copy, layout, colors, type, spacing and animations. Open it in a browser and match it. When this file and the prototype disagree on look or copy, the prototype wins. When they disagree on architecture, this file wins.
2. `docs/design/assets/`: images used on the site (WebP).
3. This file: architecture, rules and the build plan.

Do not redesign. If something in the prototype looks wrong or cannot be built well, explain why and propose a fix to Andrej before changing it.

## Stack and architecture (decided)

| Area | Decision |
|---|---|
| Framework | Astro, **static output** (no SSR, no adapter) |
| Language | TypeScript (strict) |
| Styling | Plain CSS with custom properties (design tokens in `src/styles/tokens.css`), scoped component styles. No Tailwind, no UI kit. |
| CMS | Sanity, Free plan. Studio lives in `/studio` and is deployed with `sanity deploy` to a `*.sanity.studio` URL. |
| Data fetching | At build time via `@sanity/client` + GROQ. Images through `@sanity/image-url`, responsive `srcset`, WebP/AVIF, explicit width/height. |
| Hosting | **Cloudflare Workers with static assets** (free). Deploys from GitHub through Workers Builds. Free `*.workers.dev` address for now; custom domain later. |
| Content updates | Sanity webhook on publish triggers a rebuild and deploy. Prefer a Workers Builds deploy hook; if not available, a GitHub Actions workflow on `repository_dispatch` that builds and runs `wrangler deploy`. |
| Contact form | Web3Forms (static-friendly, free). Honeypot field against spam. Inline success and error states. Verify current free limits during setup. |
| Analytics | Cloudflare Web Analytics (free, cookieless, no cookie banner needed). |
| Fonts | Self-hosted with Fontsource: Newsreader (400, 500, optical size) and Hanken Grotesk (400, 500, 600). `font-display: swap`, preload the two most used files. Subset from the Fontsource files with `npm run fonts` (`subset-font`) into `src/assets/fonts/`. |
| Animations | Small vanilla module (IntersectionObserver + CSS transitions), ported from the prototype. No GSAP, no Lenis. |

Repository layout:

```
/            Astro site (src/, public/, astro.config.mjs, wrangler.jsonc)
/studio      Sanity Studio (schemas, desk structure, seed script)
/docs        design prototype, assets, notes
```

Ask Andrej before adding any dependency not listed here.

## Design tokens

```
--bg: #1A1917          page background (warm graphite)
--surface: #23221F     cards, CMS field, inputs, image backgrounds
--line: #34322E        dividers and borders
--line-strong: #4A4741 button outlines
--text: #EDEAE3
--text-2: #C9C5BC      secondary text
--text-3: #A39F96      labels, muted text. Darkest shade allowed for readable text.
--accent: #F5B841      amber. Primary buttons, links, CMS field, caret, timeline, focus.
--ok: #7FD69A          availability dot, "Published" badge
```

- Type: Newsreader for headings, About lead, tools marquee, email and mobile menu; Hanken Grotesk for body and UI. Body 17px / 1.6. Hero h1 clamp 44 to 88px; section h2 clamp 38 to 60px.
- Layout: left aligned, max width 1200px, side padding clamp 20 to 48px. Sections separated by 1px rules.
- The prototype uses container query units (`cqi`); in the real site use viewport-based `clamp()` or keep container queries on a wrapper. Either is fine as long as it matches.
- Breakpoints: navigation collapses to the Menu button below 960px. About image is 4:5 on desktop and 4:3 below 700px.
- Contrast: all text at least WCAG AA. Never use a color darker than `--text-3` for text.

## Page structure

Skip link, sticky nav, then inside `<main>`: Hero, Selected work (3 projects), What I do (4 items), Tools marquee, Experience (timeline + education line), About, Working together (FAQ, native `<details>`), Contact. Footer outside `<main>`. Every section has `scroll-margin-top` so anchors land below the sticky nav.

## Sanity content model

Singletons:
- **siteSettings:** name, roleLine, roleStack, email, socialLinks[] {platform, url}, cvFile, availability {status: openToRoles | openToFreelance | both | notAvailable, label, show}, lastUpdated (date), education {program, institution, status, year}, seo {metaTitle max 60, metaDescription max 160, ogImage}
- **home:** hero {headline, subheadline, fieldLabel, statusDraft, statusEditing, statusPublished, primaryCta {label, target}, secondaryCta {label, target}}, sections[] {key, heading, intro, visible}
- **about:** lead, body (Portable Text), photo (hotspot, alt required), facts[]

Collections (all orderable with `@sanity/orderable-document-list`):
- **project:** title, slug, brief, built, stack[] (ref techItem), coverImage (alt required), links[] {label, url}, note (plain text, e.g. "Code available on request"), featured. Reserved for future `/work/[slug]` pages, not shown on the card: year, type, result, metrics[], body, seo.
- **experience:** organization, organizationUrl, role, startYear, endYear (empty = Present), description, highlights[]
- **expertise:** title, description, subskills[]
- **techItem:** name, category, showInStack (marquee)
- **faq:** question, answer

Rules: alt text required on every image (validation), character limits on SEO fields and card text, helpful descriptions on every field (Andrej edits this himself). Write a seed script that imports all current copy and images from the prototype so nothing has to be typed by hand.

## Animation spec (port from the prototype)

- **Hero sequence**, starts when the hero is visible: headline words rise from a mask (0.6s each, 40ms stagger), CMS card fades in, subheadline types itself (start 0.55s, 17ms per character) with a caret; the badge goes Draft (grey) to Editing (amber, pulsing dot) to "Published just now" (green). Buttons and icons fade in. Reserve the subheadline's height so typing causes no layout shift. The full sentence must be in the DOM for screen readers and SEO from the start.
- **Scroll reveals**, once per element: section headings rise from a mask (0.8s); text blocks and cards rise 20px and fade with a small stagger (0.75s); images unclip (clip-path, 1s) and settle from scale 1.12; section rules draw left to right in amber, then cool to grey.
- **Timeline:** the amber line's tip follows a line at about 60% of viewport height, growing on scroll down and shrinking on scroll up (0.6s easing); dots and years light up when the line passes them. Use a passive scroll listener with `requestAnimationFrame`.
- **Marquee:** infinite, keeps running on hover (Andrej, 2026-12-03).
- **Hover:** primary buttons roll the label and turn cream; secondary buttons fill with amber from the bottom; project links underline and the arrow shifts; contact rows slide the label, shift the icon and fill the bottom line; FAQ question turns amber, plus rotates to a cross.
- **Mobile menu:** slides down, items stagger in, links pinned near the top (not vertically centered).
- **No flash:** an inline script in `<head>` adds the class that arms reveal states before first paint. Without JS or IntersectionObserver, everything is visible.
- **`prefers-reduced-motion`:** no animation at all, full text shown immediately.

## Copy rules

- Use the copy from the prototype verbatim unless Andrej changes it.
- **No em dashes (—) anywhere in site copy.** Use a period, comma or colon. An en dash in year ranges (2025 – Present) is fine.
- Avoid AI-sounding phrasing ("from X to Y", "haven't stopped since", filler adjectives).
- Text in [BRACKETS] in the prototype is a placeholder: ask Andrej, never invent it.

## Confidentiality and security (must follow)

- **Veza Digital client work:** never add client names, screenshots, URLs or project metrics from Veza projects. Describing his own role in general terms is fine ("Worked on 30+ client projects...").
- **Ordinacija project:** the demo link is public, the repository is private. Never put test account emails or passwords on the site, in commits or in docs. The card says "Code available on request".
- Never commit secrets. Sanity tokens, the Web3Forms key (if treated as private), and deploy hooks go in `.env` / Cloudflare and GitHub secrets. Add `.env*` to `.gitignore`. Sanity project ID and dataset can be public.

## SEO and AEO (Andrej's specialty, make it exemplary)

- One h1, correct heading hierarchy, semantic landmarks, descriptive link text.
- Title and meta description from Sanity, canonical URL, Open Graph and Twitter tags, an OG image (1200x630, generated or designed to match the site).
- JSON-LD: `Person` (name, jobTitle, worksFor, address locality, sameAs: LinkedIn, GitHub) and `WebSite`. Validate with the Rich Results test.
- `@astrojs/sitemap`, `robots.txt`, a custom 404 page, `lang="en"`.
- Optional: `llms.txt` with a short plain-text summary of who Andrej is and what he does.

## Quality bar (definition of done)

- Lighthouse on mobile: 95+ in all four categories, target 100. LCP under 1.5s, CLS 0.
- Keyboard: everything reachable, visible focus, menu closes with Escape, focus returns to the Menu button.
- No horizontal overflow from 360px to 1920px. Check 390, 768, 1024, 1440.
- Works in current Chrome, Safari, Firefox and Edge.
- No console errors. `astro check` passes.

## Build plan

Work in phases. After each phase: run the dev server, tell Andrej what to look at, wait for his OK, then commit with a clear message.

1. **Setup:** Astro project, TypeScript, tokens, Fontsource fonts, base layout, nav, footer, skip link, mobile menu. Git and GitHub repo (Andrej creates the GitHub repo if needed).
2. **Static sections:** build every section with hardcoded copy from the prototype, desktop and mobile, matching it closely. Images from `docs/design/assets/`.
3. **Sanity:** Studio in `/studio`, schemas above, desk structure (singletons on top), seed script, GROQ queries; replace hardcoded content with Sanity data.
4. **Animations:** port the animation system and hover states. Test reduced motion.
5. **Form, SEO, analytics:** Web3Forms contact form, all SEO items, Cloudflare Web Analytics, 404.
6. **QA:** Lighthouse, accessibility (axe), keyboard, responsive and cross-browser checks. Fix everything below the quality bar.
7. **Deploy:** Cloudflare Workers (static assets) via Workers Builds, Sanity webhook rebuild, `sanity deploy` for the Studio, README with how to edit content and redeploy.

After launch (not in v1): `/work/ordinacija` case study page, custom domain and email routing, editable hero field ("Try it"), blog.
