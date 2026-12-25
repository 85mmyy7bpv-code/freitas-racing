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
- `assets/css/2027.css` — site design system and responsive styling.
- `assets/logos/` — partner logo/wordmark assets.
- `assets/documents/` — archived PDF media kit.
- `assets/images/` — existing photo assets retained in the repository.

## Quality checks
GitHub Actions runs on pushes and pull requests. It checks local links/assets, section anchors, required application links, sponsor count, duplicate IDs, image alt text, and an automated axe accessibility scan.

Run static checks locally with:
```bash
node tests/site-checks.mjs
```

## Publishing
GitHub Pages publishes the default branch. No paid hosting or domain is required.
