# PersonalSpace

An English-only Astro portfolio for Mohammed Fahad, focused on full-stack software engineering. The MF / Connected Systems design uses a dark graphite/forest palette, copper accents, and IBM Plex typography. The homepage lives at `/`, with dedicated case studies for Roomify, Ahyiha, and Exampulse at `/work/<slug>`.

## Run locally

Use Node.js 22.18+ (or Node.js 24 LTS) and npm.

```sh
npm install
npm run dev
```

Astro normally serves the site at `http://localhost:4321`.

```sh
npm run check    # Astro and TypeScript diagnostics
npm test         # Content validation tests
npm run build    # Checks, tests, and a static production build
npm run preview  # Serve dist/ locally
```

## Content and structure

- `src/data/site.ts` contains identity, navigation, experience, capability, and contact copy.
- `src/data/projects.ts` is the typed source for case-study content. Prior translations remain in source data but are not published.
- `src/pages/work/[slug].astro` generates the English project routes. Arabic routes and language-switch links have been removed.
- `src/components/ProjectVisual.astro` renders verified, bilingual project captures from `public/projects/`, including explicit demo-data labels.
- `src/components/ThemeToggle.astro` preserves the local light/dark preference.
- `src/components/GitHubActivity.astro` embeds the public GitHub activity chart with a profile-link fallback.
- `src/styles/global.css` contains the shared responsive and RTL-aware design system.
- `src/styles/signature.css` supplies the current MF palette, IBM typography, and responsive presentation over that base.
- `src/components/Hero.astro` renders the hero and connected-layers motif.
- `src/components/ArchitectureDiagram.astro` shares accessible project system diagrams.

The default theme is dark, independent of the operating system. An explicit user choice persists in `personalspace-signature-theme`; older theme preferences do not override the new default. IBM Plex Sans and Mono load through Google Fonts with `display=swap`; Arabic fonts are no longer requested. Each family has system fallbacks. Real project screenshots keep their original colors and original project languages.

## Publishing checklist

1. Keep Roomify analytics labelled as demo/synthetic and generate Exampulse visuals only from `demo-seed` data.
2. Confirm individual module ownership wording for Ahyiha before making it more specific.
3. Add an approved public LinkedIn URL or professional email only in `src/data/site.ts`.
4. Set Astro's `site` option in `astro.config.mjs` only after the production domain is confirmed. Canonical and absolute Open Graph URLs are intentionally omitted until then.
5. Run `npm run build`, inspect the homepage and case studies at mobile and desktop widths, and test keyboard navigation and both color themes.

The static `dist/` output is suitable for Cloudflare Pages, Vercel, or another static host. No deployment configuration is included, and this repository is not deployed automatically.
