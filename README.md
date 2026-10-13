# PersonalSpace

An English-only Astro portfolio for Mohammed Fahad, focused on full-stack software engineering. The site uses a dark forest palette, copper accents, IBM Plex typography, and personal Memoji assets. The homepage lives at `/`, with case studies for Roomify, Ahyiha, Chess × ChatGPT, and Exampulse at `/work/<slug>`. The full CV viewer lives at `/cv/`.

## Run locally

Use Node.js 24.12.0 (pinned in `.nvmrc`) and npm. The application requires Node.js 22.18 or newer.

```sh
npm ci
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
- `src/components/ProjectVisual.astro` renders project captures and the explicitly labelled chess illustration from `public/projects/`.
- `src/components/ProjectStory.astro` renders the chess project's personal story and rating card.
- `src/data/skills.ts` contains skills and tools.
- `public/images/memoji/restored/` contains the active transparent Memoji assets; source JPGs remain in its backup directory.
- `public/documents/` contains the current CV and its page previews.
- `src/components/GitHubActivity.astro` embeds the public GitHub activity chart with a profile-link fallback.
- `src/styles/global.css` contains the shared responsive and RTL-aware design system.
- `src/styles/signature.css` supplies the current MF palette, IBM typography, and responsive presentation over that base.
- `src/components/Hero.astro` renders the headline and Memoji portrait.
- `src/components/ArchitectureDiagram.astro` shares accessible project system diagrams.

The site is dark-only. IBM Plex Sans and Mono load through Google Fonts with `display=swap` and system fallbacks. Real project screenshots retain their original colors and languages. Mobile navigation, expandable experience descriptions, and the CV viewer support keyboard interaction.

## Publishing checklist

1. Keep Roomify analytics labelled as demo/synthetic and generate Exampulse visuals only from `demo-seed` data.
2. Confirm individual module ownership wording for Ahyiha before making it more specific.
3. Keep the approved LinkedIn URL in `src/data/site.ts`; add a professional email only when supplied by the owner.
4. The production URL defaults to `https://mohammed-personalspace.pages.dev`. Set `SITE_URL` when using a custom domain. Astro uses it for canonical and absolute Open Graph URLs even when no environment variable is supplied.
5. Run `npm run build`, inspect the homepage, case studies, and CV at mobile and desktop widths, and test keyboard navigation.

## Cloudflare Pages

Connect the private `Suzry/PersonalSpace` GitHub repository in Cloudflare Pages:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Repository root |
| Node version | `24.12.0`, from `.nvmrc` |
| Production `SITE_URL` | Confirmed Pages URL or custom domain |

Git integration can deploy pushes while the source repository remains private.
No SSR adapter, Pages Functions, database, or new dependency is required.
Do not create a Direct Upload project if Git integration is the intended workflow.

After deployment, verify `/`, all four `/work/<slug>` routes, `/cv/`, the PDF
download, Memoji images, and the missing-page response on the actual HTTPS URL.
If a custom domain is added later, update production `SITE_URL` and rebuild.

References: [Astro on Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/), [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/), and [Node version configuration](https://developers.cloudflare.com/pages/configuration/build-image/).

## Social previews

Open Graph and Twitter Card metadata are rendered into each page's static HTML
head; crawlers do not need JavaScript. `public/og-cover.png` is the existing
1200×630 PNG preview (44 KB), served at an absolute HTTPS URL. `public/robots.txt`
explicitly allows crawling. `npm run build` checks the generated HTML, canonical
URLs, image dimensions, and crawl policy after Astro finishes.

If LinkedIn does not show a preview, use [Post Inspector](https://www.linkedin.com/post-inspector/)
while signed in, enter the exact production URL, and inspect it to request a new
fetch. Check its actual response status and image result before attributing the
failure to metadata or Cloudflare. A local request with a LinkedIn user agent
checks the server response but cannot reproduce LinkedIn's source IP or cache.
Refreshes affect new posts; existing post previews do not update automatically.
