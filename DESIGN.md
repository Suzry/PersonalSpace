# PersonalSpace — MF / Connected Systems

## Current direction

Language update (2026-10-12): the published portfolio is English-only. Arabic page routes, language-switch controls, alternate-language SEO links, and Arabic font requests were removed. Earlier bilingual notes below describe historical implementation. Real screenshots of Arabic-language projects remain unchanged.

The current implementation follows `CODEX_APPLY_DESIGN.md`: dark by default, an M/F mark, a connected-layers hero, and Roomify first. Existing bilingual content, real screenshots, case studies, architecture diagrams, accessibility behavior, and SEO are retained.

- Graphite/forest canvas `#0D1512`, cards `#15221B`, technical panel `#1A3025`, layers `#213B2D`.
- Primary text `#F0F2EA`, muted text `#A9B7AD`, dividers `#33463C`, copper accents `#DCA27D`.
- IBM Plex Sans for English, IBM Plex Sans Arabic for Arabic, IBM Plex Mono for technical labels. Fonts load from Google Fonts with `display=swap`; the Arabic family is requested only on Arabic routes. System fallbacks remain available.
- Arabic headings use natural letter spacing and generous line height. Layout and connected flows follow each locale's reading direction.
- `signature.css` defines the current shared palette and presentation. Diagram styles consume the same tokens.
- Dark is the default regardless of OS settings or old theme preferences. An explicit light/dark choice persists under `personalspace-signature-theme`.
- Real screenshots keep their original colors; no recoloring, illustrative substitutions, gradients, or glass effects are applied.

The prior specification below is retained as historical context and is superseded by this current direction where they differ.

# Previous direction — Warm Editorial

## Purpose
Build a restrained, professional personal portfolio that feels like a carefully typeset personal website. Visitors should quickly understand the person's work, experience, and interests, and find relevant links.

This specification combines the simple portfolio structure in four user-supplied screenshots with the colors, typeface roles, surfaces, and components documented in the supplied `anthropic.design.md`. It is a portfolio adaptation, not an independently verified description of Anthropic's current website. Color values are taken from the supplied document; compact type sizes and the dark-theme mapping are portfolio-specific choices. Reference names, portraits, employers, biographies, credentials, and activity data are not the user's content and must not be copied.

## Visual direction
- Use the fourth reference's compact, document-like structure as the foundation.
- Use warm ivory paper, slate ink, serif prose, and quiet monochrome controls from the supplied design reference.
- Offer a warm dark theme with the same structure, inspired by the second and third screenshots.
- Borrow the first reference's restraint and small personal details, without making the whole portfolio a tiny centered splash screen.
- Let typography, alignment, and spacing establish hierarchy.
- Keep body content left-aligned in English and right-aligned in Arabic.
- Use ordinary text links and simple section dividers.
- Favor a calm, credible, personal tone.
- The screenshots govern page structure and simplicity; the supplied Markdown governs the visual palette and typeface roles. Adapt its marketing-scale displays and bands to this compact portfolio.

## Color tokens
| Role | dark (default) | light |
| --- | --- | --- |
| Page background | #faf9f5 | #141413 |
| Primary text | #141413 | #faf9f5 |
| Secondary text | #3d3d3a | #d1cfc5 |
| Muted metadata | #5e5d59 | #b0aea5 |
| Subtle divider | #d1cfc5 | #3d3d3a |
| Strong section divider | #141413 | #b0aea5 |
| Inline link | #141413 | #faf9f5 |
| Link hover | #5e5d59 | #d1cfc5 |
| Secondary surface | #f0eee6 | #3d3d3a |
| Hover surface | #e8e6dc | #5e5d59 |
| Primary button background | #141413 | #faf9f5 |
| Primary button text | #faf9f5 | #141413 |
| Keyboard focus ring | #141413 | #faf9f5 |

Keep ordinary text, links, and buttons monochrome. Underline inline links; navigation may use an underline only on hover, focus, or the current page. Use a 2px focus ring with a 3px offset. Verify contrast for actual text/background combinations. `#b0aea5` and `#87867f` are not small-text colors on the light canvas; use `#5e5d59` for readable metadata instead.

### Extended palette — reserve for meaningful project imagery or charts
Preserve these source tokens without requiring them to appear on the page:
- Oat: `#e3dacc`; manilla: `#ebdbbc`; kraft: `#d4a27f`.
- Clay: `#d97757`; deep clay: `#c6613f`; coral: `#ebcece`.
- Fig: `#c46686`; cactus: `#bcd1ca`; olive: `#788c5d`.
- Sky: `#6a9bcc`; heather: `#cbcadb`.
- True black: `#000000`, available for real project media that needs an inverse surface.

Do not cycle these colors through sections or turn every project into a colored card. Clay is optional for a tiny decorative detail, not the default link or small-text color. Keep body text on the main canvas; any optional accent surface requires its own contrast check.

## Typography
### Font families
- Serif: `"Anthropic Serif", Georgia, "Palatino Linotype", serif`. Use for introductory prose, body paragraphs, section headings, navigation, and button labels.
- Sans: `"Anthropic Sans", Arial, sans-serif`. Use for the name, entry titles, compact descriptions of technologies, and utility labels.
- Mono: `"Anthropic Mono", "JetBrains Mono", "SFMono-Regular", Consolas, monospace`. Use only for short dates and English eyebrow labels.
- The attached document names custom Anthropic fonts but includes no font binaries. Use the exact faces only when usable font assets are supplied; otherwise the system fallbacks above are the default. Merely writing a font name in CSS does not load it. Georgia approximates the serif direction and is not an exact match.
- If exact fonts are supplied later, declare their actual files, supported weights, and styles using `@font-face` and `font-display: swap`; do not invent font URLs or synthesize missing faces.
- For Arabic, use an explicit Arabic text stack, for example `"Noto Naskh Arabic", "Traditional Arabic", serif` for prose and `"Noto Sans Arabic", Tahoma, Arial, sans-serif` for interface text. Load any chosen non-system font explicitly. These are Arabic adaptations, not Anthropic fonts. Keep Arabic dates in a readable Arabic-capable family rather than forcing Latin mono styling.

### Compact portfolio type scale
- Body: serif, 18px desktop / 17px mobile, weight 400, line-height 1.65.
- Introductory lead: serif, 20px desktop / 18px mobile, weight 400, line-height 1.55.
- Name / page title: sans, 32px desktop / 28px mobile, weight 700, line-height 1.15, letter-spacing -0.5px for English only.
- Section headings: serif, 26px desktop / 24px mobile, weight 400, line-height 1.25. Keep section serif headings regular.
- Entry titles: sans, 16px, weight 600–700, line-height 1.4.
- Navigation: serif, 16px, weight 400, line-height 1.4.
- Metadata: mono for short English dates, otherwise sans, 13–14px, line-height 1.5.
- Buttons: serif, 16px, weight 600, line-height 1.4.
- Keep prose to approximately 60–75 characters per line.
- Use uppercase only for short English eyebrow labels, at 12–13px with 0.04em letter spacing. Do not apply uppercase transforms or letter spacing to Arabic.
- The source's 88–90px display sizes and 24px default body prose are intentionally scaled down to fit the user's simple portfolio references. Preserve the font character and roles at this smaller scale.

## Layout and spacing
- Center one main content container with max-width: 840px.
- Cap longer prose at approximately 680px within the main container.
- Page side padding: 24px on desktop, 20px on mobile.
- Use the source spacing scale of 4, 8, 12, 16, 24, 32, 48, and 96px. Reserve 96px for rare major page breaks.
- Header height should follow its content; aim for approximately 64px on desktop.
- Place the introduction 40–48px below the header.
- Separate primary sections by 48px.
- Separate entries within a section by 24–32px.
- Do not reserve a full viewport for the introduction. The next section should be discoverable without excessive scrolling.
- Keep the introduction concise. Avoid large empty decorative areas.
- Use a continuous ivory canvas in light mode and a continuous slate canvas in dark mode. Keep the compact document layout instead of inserting the reference's full-width marketing bands.

## Page structure
Use only sections supported by supplied content. Omit empty sections rather than inventing information.

### Header
Name or initials followed by a small set of text navigation links. Typical links: About, Experience, Projects, Writing, Contact. Show only links with real destinations. Include a simple Resume link only when a real resume is available. Add a small, accessible theme toggle if both themes are implemented.

### Introduction
Name, professional focus, location if supplied, and a short introduction of 2–4 sentences. Add social/contact text links. An optional real portrait may be 96–112px square with an 8px corner radius, aligned beside the text. If no portrait is supplied, omit it.

### Experience / Education
Use stacked entries, not cards. Each entry contains a role or qualification, organization, date range, and a short description or a few meaningful achievement bullets. Align dates to the opposite edge on wider screens; move them beneath the title on small screens. Prefer visible entries to tabs that hide content.

### Selected projects
Show 3–5 projects when that many real projects exist. Each project has a title, a short description of the problem and contribution, optional technologies in plain muted text, and genuine demo/source links. Screenshots are optional and should explain the work. Use a simple vertical list with subtle separators.

### Writing / Publications
Optional chronological text list with titles, dates, and real links. Keep publication details accurate. No large decorative cards.

### Contact / Footer
A brief contact sentence, an actual email or contact link, and optional social links. Keep the footer compact.

## Components
- Section dividers: 1px, or up to 2px for the document-style heading rule.
- Buttons: use sparingly; the resume may use a small neutral button. Minimum height 44px, radius 8px, padding 10px 16px. A primary button uses slate fill and ivory text in light mode, inverted in dark mode; hover may use 90% opacity. A secondary button is transparent with an ink-colored 1px border, inverted in dark mode.
- Text links: descriptive labels, clear hover and keyboard-focus states.
- Portraits: natural color, modest size, no glow or elaborate frame.
- Icons: optional, 18–20px, one consistent set. Provide accessible names for icon-only controls.
- No card container around every paragraph, project, or experience entry.
- If an actual project needs a distinct surface, use secondary cream `#f0eee6`, an optional 1px oat `#e3dacc` border, 16px corners, and 24–32px padding. Use the mapped secondary surface in dark mode.
- Shape scale: 0px for document sections and rules, 8px for small controls and portraits, 16px for occasional media surfaces. Reserve the source's 24px tier for an exceptional large media container.
- Use surface color and hairlines for depth; box shadows are zero.
- If a functional input is requested, give it a persistent label, 44px minimum height, 8px corners, and an ink-colored focus indicator. Do not add forms merely to demonstrate the design system.

## Responsive behavior
- Below 640px, use a single column throughout.
- Allow navigation to wrap neatly into a second row instead of squeezing it into illegible text.
- Stack dates below entry titles and preserve reading order.
- Stack the introduction photo and text when necessary.
- Use logical CSS properties so Arabic right-to-left layout works naturally.
- Do not introduce horizontal scrolling. Allow long URLs and titles to wrap.
- Support browser zoom to 200% and touch targets of at least 44px for header controls.

## Motion and interaction
- Default to a static page; keep all content visible on initial render.
- Optional hover color transitions: 120–180ms.
- Respect prefers-reduced-motion.
- Use ordinary document scrolling and working anchor links.
- If the header is sticky, offset anchor targets so headings remain visible.
- Persist an explicit theme choice; otherwise use the light default.

## Content integrity
- Use the user's actual name, experience, projects, links, and portrait.
- Never inherit personal facts or achievements from the references.
- Never fabricate numerical outcomes, employment, publications, testimonials, or dates.
- Do not add contribution heatmaps unless they are backed by real supplied or connected activity data.
- Do not add an AI chat input unless the user explicitly requests a functioning chat feature.
- During drafting, clearly label missing content; remove placeholders before publication.
- Use the user's name or initials as the site identity. The reference's Anthropic wordmark, backslash lettering, corporate copy, and SEO metadata are not part of this personal portfolio.

## Avoid
- Gradients, neon, glows, glass effects, background noise, and decorative blobs.
- Particle effects, 3D scenes, cursor replacements, typing animations, and scroll-triggered reveals.
- Oversized background section numbers.
- Marketing sections such as pricing, testimonials, or sales calls to action.
- Excessive badges, skill meters, pill-shaped tags, or repeated rounded cards.
- Faint body text that trades readability for atmosphere.
- Large empty hero sections and unnecessary multi-page navigation.
- Cool blue links, pure-white page backgrounds, and generic sans-serif body prose in the default English light theme.

## Acceptance criteria
- Name, professional focus, and a useful contact or work link are easy to locate.
- The page feels like a readable personal document with a clear visual hierarchy.
- The light theme uses ivory `#faf9f5`, slate `#141413`, serif prose, sans entry titles, and small mono metadata consistently.
- The visual character comes from the supplied design reference while the structure remains the compact portfolio selected from the screenshots.
- Exact custom fonts are used only when their assets are available; otherwise the visible result is explicitly understood to use the documented fallbacks.
- All biography and work details are grounded in user-provided material.
- All links work; no placeholder controls or fabricated activity appear.
- At 375px and 1440px widths, content stays readable with no horizontal overflow.
- Keyboard focus remains visible and text contrast meets WCAG AA.
- Theme switching, if present, preserves readability and layout.
- The final result follows these rules over generic landing-page conventions.
