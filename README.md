# Freitas Racing

Official website and driver portfolio for Mason Freitas #119, a Northern California side-by-side racer.

## Live website
- **Primary URL**: https://masonfreitasdev.github.io/freitas-racing/
- Media kit: https://masonfreitasdev.github.io/freitas-racing/media-kit.html
- Instagram: https://www.instagram.com/masonfreitas119/
- Team contact: freitasracing.team@gmail.com

The root domain https://masonfreitasdev.github.io/ redirects to the site above.

## Project structure
- `index.html` — main public homepage
- `driver/` — driver profile page
- `media-kit.html` — printable / save-as-PDF media kit
- `schedule.html`, `results.html`, `partners.html`, `sponsorship.html`, `contact.html`, etc.
- `assets/css/` — site stylesheets
- `assets/js/` — interactive scripts
- `assets/logos/` — partner logos
- `assets/images/` — optimized web images + source photos
- `assets/documents/` — media kit PDFs
- `.github/workflows/` — Pages deploy, Lighthouse, quality checks, media optimization

## Quality checks
GitHub Actions run on pushes and pull requests:
- Static link/asset/metadata checks
- Accessibility (axe) via Playwright
- Lighthouse (performance, accessibility, best practices, SEO)

Local checks:
```bash
node --check assets/js/site.js
node tests/site-checks.mjs
```

## Publishing
GitHub Pages deploys from the `main` branch.  
No paid hosting required for the current setup.
