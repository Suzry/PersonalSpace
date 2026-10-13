# Vercel production hosting

Primary URL: https://mohammed-personalspace.vercel.app/

The existing Vercel project is connected to private repository Suzry/PersonalSpace. Production follows main; branch pushes and pull requests receive preview deployments. The GitHub app has access only to this repository.

Project settings: Astro, Node 24.x, npm ci, output dist, repository root. SITE_URL and SITE both contain the production origin in Production and Preview environments. SITE_URL supplies canonical and social metadata; SITE supplies the generated sitemap and its robots.txt reference. The Vercel build runs the repository build and generates sitemap.xml from every generated index.html.

Cloudflare remains configured separately, with its existing deployment unchanged by this migration. Avoid changing its settings without a separate request.

This documentation-only PR validates automatic Vercel previews; it does not need to be merged to enable production hosting.
