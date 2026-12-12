# Jatin Singh: portfolio

A static portfolio site for GitHub Pages: plain HTML, CSS and vanilla JavaScript, with no framework and no build step.

## How it works

- Every word, number and link lives in **`assets/js/content.js`**. Edit that file; the pages read it and lay it out.
- `index.html`, `writing.html`, `404.html` and `work/*.html` are thin shells: the head tags (title, description, share tags) plus empty sections the scripts fill in.
- The scripts in `assets/js/`, in load order:
  - `content.js`: all copy and data
  - `ui.js`: shared helpers (escaping, placeholders, links)
  - `layout.js`: header and footer
  - `home.js`: home page sections
  - `pages.js`: case studies and the writing list
  - `main.js`: mounts the page and adds the Person schema
- After them, the design kit's own modules in `assets/kit/` run on the finished page: the header and its Work menu, the phone menu, the hero's entrance, hover and press effects, and the word-highlight moment in the "That mix taught me..." section.

## The design

- Built with the design-taste-frontend skill. Its kit (tokens, grid, buttons, nav, footer, motion) is copied to `assets/kit/`; leave those files as they are. Page-specific styles are in `assets/css/site.css`.
- Palette: paper `#F3F0EA` ground, a darker paper `#E9E4DA` for panels, ink `#1A1A1A` for text and the main buttons, warm grey `#5C574F` for labels, and rust `#B5502F` as the one accent. One dark band (Things I've built) breaks up the page.
- Type: Figtree at weight 700 with tight tracking for headings and body text, and JetBrains Mono in capitals for small labels (the role in the top bar, dates, tags, the form's step count). Both are self-hosted in `assets/fonts/` with their licences.
- Hero: three words, "Content. SEO. Automation." On a mouse, hovering a word turns it rust and slides it right while its line icon fades in; on a touch screen the icons show in grey; with reduced motion only the colour changes. The words and icons are `hero.words` in content.js.
- Hero portrait: a pen-and-ink sketch of your photo with its edges fading into the paper. Until it is in, the hero shows a placeholder. To make it: `python3 tools/make-sketch.py your-photo.jpg assets/img/sketch.webp` (needs `pip install pillow numpy`), then set `person.sketch` to `assets/img/sketch.webp`. The top bar's round avatar uses it too.
- Charts: each case study draws its before-and-after numbers as bars from `compare` in content.js, so updating a number updates its bar.
- Icons: the real marks of the tools (Simple Icons, plus two Lucide line icons) are in `assets/icons/`; credits are in `assets/icons/icons-credits.json`. Canva, ChatGPT and SenseHQ have no mark there and show their first letter on a dark tile. The hero and "What I can do" line icons are drawn inline in `assets/js/ui.js`.
- Top bar: the local time in Indore updates every 30 seconds on wide screens.
- Placeholders show with a red dashed outline so they are easy to spot.

## Updating content.js

- **Placeholders.** Any text in `[SQUARE BRACKETS]` shows on the site with a red dashed outline until you replace it.
- **Lines still to confirm.** A line with `confirmed: false` stays off the site. Set it to `true` once you have checked it.
- **Optional items.** `show: false` hides an optional item, such as the phone number, the personal line in About, or Numpad Deck. Set it to `true` to show it.
- **Links.** A link set to `null` shows a placeholder instead of a link. Paste the URL in its place.
- **Writing.** `featured: true` puts a piece on the home page, 8 at most.
- **Testimonials.** They stay hidden while `SHOW_TESTIMONIALS` is `false`. Add real quotes, then set it to `true`. Never use made-up quotes.
- **Contact form.** It appears only when `formEndpoint` is set, for example to a Formspree URL. Without one, the contact section shows only the email button.
- **Photos and screenshots.** Put the files in `assets/img/` (WebP, sized to the frame). Then set `person.headshot`, a project's `image`, or a case study screenshot's `src` to the file's path.

### Adding a case study

1. Add an entry to `caseStudies` in `content.js`.
2. Copy any file in `work/` to `work/<slug>.html`.
3. In the copy, change `data-case="..."` to the new slug, and update the `<title>`, the description and the `og:` tags.
4. Add the page to `sitemap.xml`.

## Publishing on GitHub Pages

This repository is `m1crojr/portfolio`, so the site is served at `https://m1crojr.github.io/portfolio/`.

1. Merge the work into `main`.
2. In the repository, open Settings > Pages and set the source to the `main` branch and the root folder.

If you rename the repository to `<username>.github.io`, the site moves to the domain root. Then update the URLs in:

- the `canonical` and `og:` tags of every page
- `sitemap.xml`
- `robots.txt`
- the `<base href="/portfolio/">` line in `404.html` (change it to `/`)

For a custom domain, add a `CNAME` file with the domain and point its DNS at GitHub Pages. Then update the same URLs.

Analytics: each page has a commented-out GA4 block in its `<head>`. To turn it on, put in your measurement ID and remove the comment markers.

## What is still to fill in

### Files to add

- `resume.pdf` in the root folder. The Resume buttons link to it and show a 404 page until it is there.
- A portrait photo for the hero sketch: face and shoulders, plain background, at least 1000 px tall. Send it over and it can be converted, or run `tools/make-sketch.py` yourself (see The design).

### The contact form and Google Sheets

The footer asks three questions one at a time (what you need, how big, your WhatsApp number) and saves the answers as a row in a Google Sheet. No key is in the site's code: the sheet is reached through a Google Apps Script web app that can only add rows.

1. Create a Google Sheet (any name).
2. In the sheet, open Extensions > Apps Script, delete what is there, and paste in `tools/google-sheets-contact.gs`. Save.
3. Click Deploy > New deployment. Choose type Web app. Set Execute as: Me, and Who has access: Anyone. Click Deploy and allow access when Google asks.
4. Copy the web app URL (it ends in `/exec`) into `settings.sheetEndpoint` in `assets/js/content.js`, in quotes.
5. Send yourself a test answer from the live site. A sheet tab called Contact appears with the answers.

If you change the script later, use Deploy > Manage deployments > Edit > New version, so the URL stays the same.

Until the URL is in, pressing Send shows "Sending isn't set up yet" and points to the WhatsApp link. The link "Or message me directly on WhatsApp" opens WhatsApp with the answers typed in; it needs `person.whatsapp`.

### Placeholders shown on the site (red dashed outline)

| Where | Placeholder | Field in content.js |
|---|---|---|
| Hero | `[PHOTO: send a portrait to turn into the sketch]` | `person.sketch` |
| Contact | `[WHATSAPP NUMBER]`, with country code, e.g. `+91 98765 43210` | `person.whatsapp` |
| Contact, footer | `[PERSONAL EMAIL]`, `[EMAIL]` | `person.email` |
| Contact, footer | `[LINKEDIN URL]`, `[LINKEDIN]` | `person.linkedin` |
| Writing samples, writing page | `[ADD LINK]` for "Healing America" | `writing.groups`, CWS Health |
| Writing page | `[ADD LINK]` for "The Lost Lessons of Old Medicine" | `writing.groups`, CWS Health |
| Writing page | `[ADD LINK]` for "Harvest Now, Decrypt Later" | `writing.groups`, Cogent Infotech |
| Writing page | `[ADD: E-BOOK TITLES ...]` | `writing.ebooks` |
| Things I've built | `[ADD LINK OR SCREENSHOT]`, Cost of Vacancy calculator | `built.items` |
| Things I've built | `[ADD SCREENSHOT WITH NUMBERS BLURRED]`, marketing dashboard | `built.items` |
| Things I've built | `[ADD LINK]`, cognitive training platform | `built.items` |
| Case study 1 | `[CONFIRM WHAT I DID ...]` and `[ADD ONE SPECIFIC CHANGE ...]` | `caseStudies[0].did` |
| Case study 3 | `[CONFIRM YOUR ROLE ON THE SITE ...]` | `caseStudies[2].facts` |
| Case study 3 | `[ADD: ANY SITE COPY OR LANDING PAGES YOU WROTE]` | `caseStudies[2].did` |
| Case study 5 | `[ADD RESULTS ...]` | `caseStudies[4].results` |
| Case study 5 | `[SCREENSHOT: CAMPAIGN CREATIVE]`, `[SCREENSHOT: CAREER ACCELERATOR HOMEPAGE]` | `caseStudies[4].screenshots` |
| Case study 5 | `[ONE LINE IN YOUR WORDS]` | `caseStudies[4].learned` |

### Held back until you confirm (not on the site now)

- Case study 1, "What I did": the three lines about themes and the calendar, the agency, and repurposing. Each has `confirmed: false`.
- Case study 2: "Structured course pages around what learners search for". It has `confirmed: false`.
- Case study 3: the role "Content Lead". It shows the confirm placeholder until you set `confirmed: true` or change the value.
- Experience, Content Writer: the counts (30+ blogs, 15+ e-books). The line shows without counts; add them once checked.
- Things I've built, AI content workflow: its status (prototype or in use) and the time it saves. The card shows a diagram of the workflow; add the status to its text once checked.

### Hidden optional items

- A phone line in the footer: `person.phone.show` (WhatsApp is `person.whatsapp`, used by the contact form)
- The personal line in About: `about.personal.show`
- Numpad Deck: `show: false` in `built.items`
- Testimonials: `settings.SHOW_TESTIMONIALS`
- Thought leadership links: `writing.thoughtLeadership.links`
- GA4: commented out in each page's `<head>`, with `[GA4 MEASUREMENT ID]`

### Before going live

Check that you are comfortable publishing these company figures on a public site. They are the same figures that are on your resume.
