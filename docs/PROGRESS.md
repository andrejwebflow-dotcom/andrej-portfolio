# Progress

Status of the build, decisions made along the way, and open questions. Updated at the end of every phase.

## Phases

| # | Phase | Status |
|---|---|---|
| 1 | Setup | Done (approved 2026-12-03) |
| 2 | Static sections | Done (approved 2026-12-03) |
| 3 | Sanity | Not started |
| 4 | Animations | Not started |
| 5 | Form, SEO, analytics | Not started |
| 6 | QA | Not started |
| 7 | Deploy | Not started |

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
- Pure CSS parts are already in: hover states, marquee loop (pauses on hover), availability dot pulse, FAQ open/close.
- Static end states for now: the hero badge shows "Published just now" with the full subheadline, the timeline line is fully amber. The JS parts (typing, word reveal, scroll reveals, timeline progress) come in phase 4.
- The contact form is markup only (button does nothing yet); Web3Forms comes in phase 5.
- Measured against the prototype at 1440 and 390 px: element positions and sizes match within 1 to 2 px, except the items listed under decisions and the hero h1, which is about 15px shorter until phase 4 adds the per-word reveal masks (they add 0.1em padding per line). No horizontal overflow at 360, 390, 768, 1024, 1440, 1920.

## Decisions

| Date | Decision | Why |
|---|---|---|
| 2026-12-02 | Variable font files instead of static weights | Only way to get Newsreader's optical size axis from Fontsource. The opsz file is 132 KB; revisit with subsetting in QA if Lighthouse flags it. |
| 2026-12-02 | Astro Fonts API (`local` provider) on top of Fontsource files | Generates metric-matched fallback fonts (helps CLS 0) without a new dependency. |
| 2026-12-02 | Extra tokens `--line-soft` (#2A2925) and `--nav-bg` | Used by the prototype's nav and menu borders, missing from the token list. |
| 2026-12-02 | Mobile menu uses the same side padding as the nav | Close lands exactly where Menu was; the prototype's fixed 20px only differs on tablet widths. |
| 2026-12-02 | Email in the mobile menu is a `mailto` link | Same look as the prototype, but usable. |
| 2026-12-03 | Made by Libra is not a Veza client project | Confirmed by Andrej; safe to show with its live link. |
| 2026-12-03 | Portfolio repo goes public only before launch | After a check that it contains no secrets. |
| 2026-12-03 | "This portfolio" card image | Claude takes a screenshot once Sanity Studio runs (phase 3). |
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

## Links and accounts

- Made by Libra: https://madebylibra.com
- LinkedIn: https://www.linkedin.com/in/andrej-jovic/
- GitHub: https://github.com/andrejwebflow-dotcom
- Repo: https://github.com/andrejwebflow-dotcom/andrej-portfolio (private until launch)
- Sanity project: "Portfolio site", project ID `0yegj2x0`, dataset `production` (https://www.sanity.io/manage/project/0yegj2x0). Sanity CLI logged in on Andrej's machine (GitHub login).
- Ordinacija demo: https://ordinacija-rho.vercel.app (repo private, "Code available on request")

## Open questions

- [ ] **CV:** buttons are hidden for now. When the PDF is ready it becomes the `cvFile` field in Sanity (phase 3) and the buttons appear.
- [ ] **"View the repository" link** points to `github.com/andrejwebflow-dotcom/andrej-portfolio`, which 404s until the repo is public.
- [ ] **Favicon:** current one is a placeholder (amber "A"); design a real one with the OG image in phase 5.
