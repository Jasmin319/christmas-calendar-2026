# The North Pole Data Crisis

Static website for the permanent North Pole Data Crisis learning experience.

## Files

- `index.html` - published homepage
- `assets/characters/` - clickable character portraits and profile gallery
- `assets/chapters/Day_01.webp` through `assets/chapters/Day_24.webp` - chapter and mission images
- `chapters/Day_01.html` through `chapters/Day_24.html` - static chapter pages
- `lessons/lesson-01.html` through `lessons/lesson-24.html` - business lesson and take-away pages
- Each lesson page includes a plain-language explanation, business risk, practical action, technical check, success check and one takeaway
- `Clara-Claus-Fieldbook.pdf` - downloadable Fieldbook
- `ELF-GPT_Wrapped_2026.md` - ELF-GPT Wrapped article
- `assets/wrapped/ELF-GPT Wrapped am Nordpol.webp` - ELF-GPT Wrapped visual
- `Pixel_Wrapped_2026_Substack.docx` - Pixel's Wrapped draft
- `assets/homepage/Cozy North Pole Office Scene.webp` - optimized homepage visual
- `assets/social/Cozy North Pole Office Scene.png` - social sharing preview
- `assets/relationships/EN_Beziehungsdiagramm der Figuren.webp` - English North Pole relationship map
- `build-chapters.mjs` - regenerates static chapter pages from `Knowledge/Christmas 2026/All_Days.md` in the Data Therapy Brain repository

## Preview locally

Open `index.html` directly in a browser or run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Publish with GitHub Pages

1. Commit and push this folder to a GitHub repository.
2. Open the repository in GitHub.
3. Select **Settings** > **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose **main** and **/(root)**.
6. Save and wait for GitHub Pages to publish the site.

## Copyright and reuse

This repository and its original application content are protected by the
All Rights Reserved terms in `LICENSE.txt`. No reuse, adaptation or
redistribution is granted unless Jasmin Simader provides prior written
permission or applicable law or a separate third-party licence permits it.
Use for AI or machine-learning training, model development, dataset
creation, fine-tuning or derivative training data is expressly prohibited
without prior written permission.

## Future app maintenance instructions

When working on this North Pole Data Crisis app:

- Treat `C:\Users\JasminSimader\Documents\Git Hub Projects\Christmas Calendar 2026` as the application repository.
- Edit `index.html` for homepage UI and `build-lessons.mjs` / `build-chapters.mjs` for generated lesson and chapter pages.
- Keep Data Therapy source stories and Substack drafts in `C:\Users\JasminSimader\Documents\Data Therapy Brain`; do not make the app project the source of rewritten story or lesson content.
- Keep desktop behavior unchanged unless the request explicitly targets mobile.
- On mobile widths at 480 px and below, character cards use one column. At 680 px and below, use tablet/mobile layouts only where they do not alter the desktop 4+3 character grid.
- Preserve Deep Plum `#290E30` for dark sections and primary buttons. Do not introduce a lighter purple or near-black button in its place.
- Use 24 px Deep Plum text for the two main right-column lesson descriptions, with 19.2 px on mobile.
- Keep lesson pages free of story retelling. Every lesson must include plain-language explanation, business risk, practical action, technical check, success criterion and takeaway.
- Keep “Back to all lessons” right-aligned and immediately before the “Continue learning” section.
- Put the Fieldbook before Wrapped in the homepage. Wrapped cards remain “Coming soon” until publication is explicitly requested.
- Use the preferred 4000 × 6000 `assets/author/Jasmin Simader portrait.jpg` for author content. Do not replace it with the low-resolution article portrait.
- Write the author name as `DI Jasmin Simader, MBA`; do not repeat DI/MBA in the role line.
- The author area provides Email, Data Therapy, LinkedIn and YouTube; do not add a scheduling button unless explicitly requested.
- The chapter filters are All, Data Platform & AI, Decision Making, Semantic Modeling and Change & Culture.
- Character cards use 4+3 at desktop, 2 columns at tablet/mobile widths, and 1 card per row at 480 px or below.
- Keep Deep Plum `#290E30` throughout the lesson overview, category panels, dark cards and primary buttons.
- The footer includes the 2026 copyright line and a link to `impressum.html`.
- The English imprint must preserve the supplied exact Austrian content and address.
- Add Auri `assets/branding/auri-logo.png` as favicon, canonical metadata, Open Graph metadata, structured data, `robots.txt` and `sitemap.xml`.
- After edits, validate homepage and lesson/chapter pages at 1440 px and 390 px, confirm no horizontal overflow, no broken image or link, and verify GitHub Pages HTTP 200.
