# Jatin Singh: portfolio

The portfolio of Jatin Singh, B2B content lead: content strategy, SEO and editorial operations for IT staffing, EdTech and healthcare staffing companies.

Live at https://m1crojr.github.io/portfolio/

## How it is built

A static site for GitHub Pages: HTML, CSS and vanilla JavaScript, with no framework and no build step.

- `assets/js/content.js` holds every word, number and link. Edit it and the pages update.
- `index.html`, `writing.html`, `404.html` and `work/*.html` hold the head tags; the scripts in `assets/js/` fill in the page.
- `assets/kit/` is the design system (grid, buttons, navigation, motion). Page styles are in `assets/css/site.css`.
- Fonts (Figtree, JetBrains Mono) are self-hosted in `assets/fonts/` with their licences. Tool icons in `assets/icons/` are listed with their sources in `icons-credits.json`.

## Running it locally

Any static server works, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Contact form

The contact form posts its answers to a Google Sheet through a Google Apps Script web app. Its URL is `settings.sheetEndpoint` in `assets/js/content.js`; it can only add rows and gives no access to the sheet.

## Licence

The code is free to read. The copy, the portrait and the case-study content belong to Jatin Singh.
