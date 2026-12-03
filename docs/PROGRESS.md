# Progress

Status of the build, decisions made along the way, and open questions. Updated at the end of every phase.

## Phases

| # | Phase | Status |
|---|---|---|
| 1 | Setup | Done (approved 2026-12-03) |
| 2 | Static sections | In progress |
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

## Links and accounts

- Made by Libra: https://madebylibra.com
- LinkedIn: https://www.linkedin.com/in/andrej-jovic/
- GitHub: https://github.com/andrejwebflow-dotcom
- Ordinacija demo: https://ordinacija-rho.vercel.app (repo private, "Code available on request")

## Open questions

- [ ] **CV:** add the PDF to the project, or keep the "Download CV" buttons hidden until the CV is updated?
- [ ] **GitHub repo** `andrej-portfolio`: Andrej creates it and reports back; then push.
- [ ] **Favicon:** current one is a placeholder (amber "A"); design a real one with the OG image in phase 5.
