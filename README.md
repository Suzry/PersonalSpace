# PersonalSpace

A compact personal portfolio built with Astro, TypeScript, and plain CSS. The visual direction lives in [DESIGN.md](DESIGN.md): warm ivory, slate ink, serif prose, and a quiet document layout.

## Run locally

Use Node.js 22.18+ (or Node.js 24 LTS) and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Astro (normally `http://localhost:4321`).

```sh
npm run check    # Astro and TypeScript diagnostics
npm test         # Content validation tests
npm run build    # Checks, tests, and a static production build
npm run preview  # Serve the built site locally
```

`dist/` is the deployment artifact and can be served by any static host. No backend, API keys, or database are required. The setup follows the [Astro installation guide](https://docs.astro.build/en/install-and-setup/) and [TypeScript guide](https://docs.astro.build/en/guides/typescript/).

## Add your content

Edit **`src/data/portfolio.ts`**. It is the single source for personal content, with types in `src/lib/portfolio.ts`. The current draft contains your GitHub identity, contact link, and three public projects. [CONTENT.md](CONTENT.md) records the sources and the details still to add.

| Field | Content |
| --- | --- |
| `name`, `initials`, `focus`, `location` | Your identity; initials and location are optional |
| `introduction` | An array of short paragraphs |
| `links` | Text links with `label` and `href` |
| `resume` | Optional real resume link with `label` and `href` |
| `portrait` | Optional image with `src` and meaningful `alt` text |
| `githubUsername` | Optional account for the contribution graph; remove to hide the section |
| `experience`, `education` | Entries with `title`, `organization`, `period`, `description`, and optional `highlights` |
| `projects` | Entries with `title`, `description`, optional `technologies` and `links` |
| `writing` | Entries with `title`, `href`, ISO `date` (`YYYY-MM-DD`), and optional `publication` |
| `contact` | Optional `text` and `links` |

Empty sections and their navigation links are omitted. Writing is sorted newest first. Put real local assets in `public/` and reference them from the root, such as `/resume.pdf`. Do not add a resume link until that file exists. External and email links use complete `https://` and `mailto:` URLs.

Set `locale` to `ar` for Arabic interface labels, right-to-left layout, and system Arabic font stacks; supply your personal content in Arabic too. This does not translate content or create a second language route.

## Design and structure

```text
src/
  components/   Section, experience list, link list, theme toggle
  data/         Editable portfolio content
  layouts/      HTML shell, metadata, initial theme
  lib/          Content types, validation, interface translations
  pages/        Portfolio page
  styles/       Design tokens and responsive styles
tests/          Content validation checks
```

The content column is capped at 840px, with prose capped at 680px. Empty space does not expand the introduction to a full viewport. Dates stack beneath titles on mobile. CSS uses logical properties for both reading directions.

Light is the default theme. An explicit theme choice persists locally, applies before paint, and synchronizes between tabs. When browser storage is unavailable the toggle still works for the current page. With JavaScript disabled, the content remains visible and the unavailable toggle is hidden.

Fonts use the system fallbacks specified in `DESIGN.md`; no proprietary font files or remote font requests are included. Keyboard navigation includes a skip link, visible focus rings, and 44px header controls. Optional colored tokens are reserved for meaningful media.

The GitHub graph loads external SVG images from [GitHub Heat](https://gh-heat.anishroy.com/) using `/api/suzry/svg` with light/dark palettes, 10px cells, 3px gaps, and its built-in legend disabled. Usernames are normalized to lowercase for a consistent provider cache key. CSS selects the image matching the site's theme, including a persisted manual choice. The provider supplies the calendar and date labels; the site supplies the surrounding border, links, and five-color legend. The calendar keeps its native size and scrolls horizontally on narrow screens. The site does not scrape GitHub, save contribution data, or draw its own calendar. A direct profile link remains available if the image cannot load. No API key is required.

The headline total is fetched in the browser from the [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api) using `/v4/suzry?y=last`. Only its total is displayed; the daily values are not rendered locally. If the request fails or JavaScript is disabled, the heading reads "Contributions in the last year" without a fabricated count. Both services document one-hour caches, which can refresh at different times. A signed-in screenshot can differ from a public embed; check the account, date range, contribution visibility, and provider cache before expecting the same cells. Do not hard-code a screenshot's total or add a GitHub token to a browser-facing chart URL.

To investigate missing activity, compare the graph with the [public GitHub contribution feed](https://github.com/users/Suzry/contributions). If GitHub's public feed also omits those days, changing the chart provider will not restore them. On your GitHub profile, inspect **Contribution settings → Private contributions**. GitHub can [show anonymized private contribution activity](https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/manage-visibility-settings-for-private-contributions-and-achievements) without publishing the private repositories. After a visibility change, first verify the public feed, then allow the chart provider's cache to refresh.

## Before publishing

1. Add your real name, professional focus, introduction, and at least one contact or work link.
2. Review every fact and link. Validation checks URL structure, not remote availability or whether a local asset exists.
3. Set `draft: false`. This removes the draft copy and the `noindex, nofollow` directive. The build refuses publication when required content is missing; it cannot verify the truth of supplied content.
4. Run `npm run build`, then review `npm run preview` on mobile and desktop, in both themes, and with keyboard navigation.
5. Deploy `dist/` to your chosen host. No deployment is configured by default. If hosting under a subpath, configure Astro's `base` and adapt root-relative asset links first.

Sections without supplied content stay hidden. The draft directive is a search-engine instruction, not access control.
