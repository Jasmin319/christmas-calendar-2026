# The North Pole Data Crisis

Static website for the permanent North Pole Data Crisis learning experience.

## Files

- `index.html` - published homepage
- `Characters/` - clickable character portraits and profile gallery
- `Day_01.png` through `Day_24.png` - chapter and mission images
- `chapters/Day_01.html` through `chapters/Day_24.html` - static chapter pages
- `lessons/lesson-01.html` through `lessons/lesson-24.html` - business lesson and take-away pages
- Each lesson page includes a plain-language explanation, business risk, practical action, technical check, success check and one takeaway
- `lessons/sources/` - copied Substack drafts for the available episodes
- `Clara-Claus-Fieldbook.pdf` - downloadable Fieldbook
- `Clara-Claus-Fieldbook.docx` - editable Fieldbook draft
- `ELF-GPT_Wrapped_2026.md` - ELF-GPT Wrapped article
- `ELF-GPT Wrapped am Nordpol.png` - ELF-GPT Wrapped visual
- `Pixel_Wrapped_2026_Substack.docx` - Pixel's Wrapped draft
- `Cozy North Pole Office Scene.png` - homepage visual
- `build-chapters.mjs` - regenerates static chapter pages from the source Knowledge folder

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
