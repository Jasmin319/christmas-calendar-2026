# Christmas Calendar 2026 Agent Instructions

## Repository purpose

This is the public GitHub Pages app for The North Pole Data Crisis.

The edit repository is:

`C:\Users\JasminSimader\Documents\Git Hub Projects\Christmas Calendar 2026`

The source content repository is:

`C:\Users\JasminSimader\Documents\Data Therapy Brain`

Do not move edits to the Data Therapy Brain repository when the task concerns the published app.

## Build workflow

- Edit `index.html` for homepage sections and interactions.
- Edit `build-lessons.mjs` for lesson templates and lesson content.
- Edit `build-chapters.mjs` for chapter templates and story-to-page generation.
- Use the source Markdown in `C:\Users\JasminSimader\Documents\Data Therapy Brain\Knowledge\Christmas 2026` when rebuilding stories.
- Run `node build-lessons.mjs` and `node build-chapters.mjs` after source/template changes.
- Keep `chapters/Day_01.html` through `chapters/Day_24.html` and `lessons/lesson-01.html` through `lessons/lesson-24.html` synchronized with their generators.

## Responsive layout

- Do not change desktop layout unless explicitly requested.
- Desktop characters use a four-plus-three grid with 180 px portrait height.
- At 680 px or below, use a tablet/mobile character grid.
- At 480 px or below, characters use one card per row.
- The chapter filters are: All, Data Platform & AI, Decision Making, Semantic Modeling and Change & Culture.
- The team heading has a wider right-hand title area and fewer title rows on desktop.
- Verify 1440 px, 768 px and 390 px widths and eliminate horizontal overflow.

## Brand and content

- Use Deep Plum `#290E30` for all dark surfaces and primary buttons.
- Use the existing editorial typography, pink accents and soft-gold details.
- Every lesson must remain actionable and understandable by business and technical users.
- Use: plain-language explanation, business risk, practical action, technical check, success check and one takeaway.
- Do not retell the North Pole story on lesson pages.
- Keep “Back to all lessons” compact and right-aligned before “Continue learning.”
- Keep Fieldbook before Wrapped. Wrapped cards remain “Coming soon” until explicitly published.
- Use 24 px Deep Plum text for the main right-column lesson descriptions and 19.2 px on mobile. Keep heading and description top-aligned.
- Put 56 px of white breathing room below the lesson hero action buttons before the next section.
- Use Deep Plum `#290E30` for lesson categories, related cards, category panels and all dark buttons.
- The lesson overview uses the same Deep Plum background as the character section.

## Author assets

- Preferred author portrait: `assets/author/Jasmin Simader portrait.jpg`, 4000 × 6000 px.
- Never replace it with `Jasmin Simader - author portrait.png` or a low-resolution portrait without an explicit request.
- Author name: `DI Jasmin Simader, MBA`.
- Role line: `Microsoft Data Platform MVP · Trainer · Speaker`.
- The homepage author section links to Data Therapy, LinkedIn, YouTube and `mailto:jasmin@jasminsimader.com`.
- Do not add an introductory-call/scheduling button unless explicitly requested.
- The footer includes copyright `© 2026 Data Therapy by Jasmin Simader. All rights reserved.` and an imprint link.
- The English imprint page is `impressum.html` and must show: Dornlandweg 11, 4040 Linz, Österreich; +43 676 47 46 900; jasmin@jasminsimader.com; VAT ID ATU81771959; business purpose; Magistrat Linz; WKO OÖ; and the alternative-dispute-resolution statement.

## Publishing

- Validate HTML/JavaScript, local images, internal links and external links.
- Before every deployment, audit all 54 app HTML pages for image alt text and SEO metadata.
- Every `<img>` must have a meaningful, page-relevant `alt` attribute.
- Every app page must have a unique title, meta description, canonical URL and Open Graph/Twitter metadata.
- Update the relevant generator before generated chapter or lesson pages are rebuilt, then run both build scripts and repeat the audit.
- Commit and push to `origin main`.
- Wait for GitHub Pages to complete.
- Verify the live homepage, lesson pages and chapter pages return HTTP 200.
- Use cache-busting URLs only for verification; do not add cache-busting parameters to normal internal links.
