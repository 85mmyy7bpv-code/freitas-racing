# Freitas Racing

Official website and driver portfolio for Mason Freitas #119, a Northern California side-by-side racer.

## Website
- Live: https://85mmyy7bpv-code.github.io/freitas-racing/
- Media kit: https://85mmyy7bpv-code.github.io/freitas-racing/media-kit.html
- Instagram: https://www.instagram.com/masonfreitas119/
- Team contact: freitasracing.team@gmail.com

## Project structure
- `index.html` — public team website.
- `media-kit.html` — printable, responsive team media kit (use Print / Save PDF).
- The homepage keeps a small critical-style block inline and loads its main stylesheet from `assets/css/`.
- Homepage and media-kit interactions are maintained as deferred scripts in `assets/js/`.
- The media kit keeps its presentation CSS inline so its print layout remains self-contained.
- `assets/logos/` — partner logo/wordmark assets.
- `assets/documents/` — archived PDF media kit.
- `assets/images/` — existing photo assets retained in the repository.

## Quality checks
GitHub Actions runs on pushes and pull requests. Static checks cover local links/assets, section anchors, required application links, sponsor count, duplicate IDs, image alt text, metadata, external font dependencies, and the retired stylesheet. Playwright + axe scans the homepage and media kit at mobile, tablet, and desktop widths. A separate scheduled/manual Lighthouse workflow tracks performance, accessibility, best practices, and SEO.

Run static checks locally with:
```bash
node --check assets/js/site.js
node --check assets/js/media-kit.js
node tests/site-checks.mjs
```

## Publishing
GitHub Pages publishes the default branch. No paid hosting or domain is required.
