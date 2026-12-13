# Aitia Media

Static business consulting and digital services site for [aitiamedia.com](https://aitiamedia.com/).

## Run locally

Use Node.js 18 or newer. No dependencies to install.

```sh
npm run build
npm run check
npm start
```

Open http://127.0.0.1:4173. The build writes the root HTML pages and a deployable `dist/` directory with a 404 page. Commit the generated root HTML together with template changes. Preserve existing page slugs and the contact redirects in `_redirects`.

## Edit the site

- `scripts/home.cjs` renders the illustrated homepage, navigation to each service, process, work and FAQ sections. Replace `assets/aitia-summit.webp` and `assets/aitia-compass.webp` with the same aspect ratios to preserve the desktop and mobile compositions.
- `scripts/consulting.cjs` contains the interactive problem guide and example action plan. `scripts/questions.cjs` holds the consulting and service questions.
- `scripts/search.cjs` generates production canonical links, social metadata, structured data, `robots.txt` and `sitemap.xml`. Rebuild after changing pages and commit both discovery files.

- `scripts/practices.cjs` defines the six service groups, project examples, related links and enquiry labels.
- `scripts/catalog.cjs` defines individual consulting, search, marketing, development and branding services. Each group name must match a practice.
- `scripts/build.cjs` contains the shared layout, the four detailed B2B offerings, page templates and publisher covers.
- `scripts/practice-art.cjs` and `scripts/campaign-cards.cjs` provide the illustrated service diagrams and interactive homepage cards.
- `assets/theme.css` and `assets/layout.css` contain the design tokens and shared layout. Service and homepage refinements live in `assets/services.css` and `assets/homepage.css`.
- `assets/site.js` controls the colour theme, menu and project brief. The brief stays in the browser until visitors open and send an email draft or share a copy themselves. The site has no form submission endpoint.

Self-hosted Bricolage Grotesque and Geist Mono use the SIL Open Font License.
