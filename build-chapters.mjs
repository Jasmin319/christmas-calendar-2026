import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.dirname(fileURLToPath(import.meta.url));
const source = "C:\\Users\\JasminSimader\\Documents\\Data Therapy Brain\\Knowledge\\Christmas 2026\\All_Days.md";
const outDir = path.join(repo, "chapters");

const collection = readFileSync(source, "utf8").replace(/\r\n/g, "\n");
const anchors = [...collection.matchAll(/^<a id="day-(\d{2})"><\/a>\s*$/gm)];
if (anchors.length !== 24) {
  throw new Error(`Expected 24 day anchors in ${source}, found ${anchors.length}.`);
}

const chapters = anchors.map((anchor, index) => {
  const day = index + 1;
  const number = String(day).padStart(2, "0");
  if (anchor[1] !== number) {
    throw new Error(`Expected day-${number}, found day-${anchor[1]} in ${source}.`);
  }
  const section = collection.slice(anchor.index + anchor[0].length, anchors[index + 1]?.index);
  const headings = [...section.matchAll(/^##\s*\*{0,2}(Day\s*(\d+)\s*\|\s*.+?)\*{0,2}\s*$/gm)];
  if (headings.length !== 1 || Number(headings[0][2]) !== day) {
    throw new Error(`Expected one story heading for day ${number} in ${source}.`);
  }
  const markdown = section.slice(headings[0].index).replace(/\n---\s*$/, "\n").trim();
  if (!markdown.slice(headings[0][0].length).trim()) {
    throw new Error(`Story for day ${number} is empty in ${source}.`);
  }
  return markdown;
});

mkdirSync(outDir, { recursive: true });

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function inlineHtml(value) {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

for (let day = 1; day <= 24; day += 1) {
  const number = String(day).padStart(2, "0");
  const markdown = chapters[day - 1];

  let title = `Day ${day}`;
  const paragraphs = [];
  let buffer = [];
  const flush = () => {
    if (buffer.length) {
      paragraphs.push(buffer.join(" ").trim());
      buffer = [];
    }
  };

  for (const raw of markdown.split("\n")) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    if (/^# /.test(line) || /^\*December /.test(line)) continue;
    const heading = line.match(/^##\s*\*{0,2}(Day\s*\d+\s*\|\s*.+?)\*{0,2}$/);
    if (heading) {
      title = heading[1];
      continue;
    }
    buffer.push(line);
  }
  flush();

  const body = paragraphs
    .filter((paragraph) => !/^Today's learning:/i.test(paragraph))
    .filter((paragraph) => !/^(?:\*\*)?(?:Try this:|Your turn:|Your Christmas gift:)/i.test(paragraph))
    .filter((paragraph) => !/^## Calendar Hub$/i.test(paragraph))
    .filter((paragraph) => !/^-\s*\[The North Pole Data Crisis calendar\]\(index\.md\)$/i.test(paragraph))
    .map((paragraph) => `<p>${inlineHtml(paragraph)}</p>`)
    .join("\n");

  const previousDay = day > 1 ? day - 1 : null;
  const nextDay = day < 24 ? day + 1 : null;
  const elfWrappedDays = new Set([5, 8, 12, 13, 14, 15, 18, 19, 20, 21, 22, 23]);
  const navigation = `
    <nav class="chapter-navigation" aria-label="Chapter navigation">
      ${previousDay ? `<a class="chapter-navigation-link" href="Day_${String(previousDay).padStart(2, "0")}.html"><span>Previous chapter</span><strong>Day ${String(previousDay).padStart(2, "0")}</strong></a>` : `<a class="chapter-navigation-link" href="../index.html#chapters"><span>Start the journey</span><strong>All chapters</strong></a>`}
      ${nextDay ? `<a class="chapter-navigation-link chapter-navigation-next" href="Day_${String(nextDay).padStart(2, "0")}.html"><span>Next chapter</span><strong>Day ${String(nextDay).padStart(2, "0")} →</strong></a>` : `<a class="chapter-navigation-link chapter-navigation-next" href="../index.html#chapters"><span>Journey complete</span><strong>Back to all chapters →</strong></a>`}
    </nav>
    <div class="chapter-next-actions">
      <a class="chapter-action chapter-action-primary${elfWrappedDays.has(day) ? "" : " chapter-action-full"}" href="../lessons/lesson-${number}.html">
        <span>Continue with the business lesson</span>
        <strong>Explore lesson ${number} →</strong>
      </a>
      ${elfWrappedDays.has(day) ? `<a class="chapter-action chapter-action-secondary" href="../elf-gpt-wrapped.html#lesson-${day === 5 ? "1" : day === 8 ? "2" : day === 12 ? "3" : day === 13 ? "4" : day === 14 ? "5" : day === 15 ? "6" : day === 18 ? "7" : "8"}">
        <span>Explore the enterprise AI perspective</span>
        <strong>Go to ELF-GPT Wrapped →</strong>
      </a>` : ""}
    </div>
    <p style="text-align:right;margin:18px 0 0"><a href="../privacy.html" style="font-size:.78rem;font-weight:800;text-decoration:none">Privacy &amp; analytics</a></p>`;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} | The North Pole Data Crisis</title>
  <meta name="description" content="${escapeHtml(title)} - a chapter from The North Pole Data Crisis.">
  <meta name="robots" content="index, follow">
  <meta name="author" content="DI Jasmin Simader, MBA">
  <link rel="canonical" href="https://jasmin319.github.io/christmas-calendar-2026/chapters/Day_${number}.html">
  <link rel="icon" type="image/png" sizes="150x150" href="../assets/branding/auri-logo.png">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(title)} | The North Pole Data Crisis">
  <meta property="og:description" content="${escapeHtml(title)} - a chapter from The North Pole Data Crisis.">
  <meta property="og:url" content="https://jasmin319.github.io/christmas-calendar-2026/chapters/Day_${number}.html">
  <meta property="og:image" content="https://jasmin319.github.io/christmas-calendar-2026/assets/chapters/Day_${number}.webp">
  <meta property="og:image:alt" content="North Pole Mission Mail illustration for chapter ${day}: ${escapeHtml(title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)} | The North Pole Data Crisis">
  <meta name="twitter:description" content="${escapeHtml(title)} - a chapter from The North Pole Data Crisis.">
  <meta name="twitter:image" content="https://jasmin319.github.io/christmas-calendar-2026/assets/chapters/Day_${number}.webp">
  <meta name="twitter:image:alt" content="North Pole Mission Mail illustration for chapter ${day}: ${escapeHtml(title)}">
  <style>
    :root{--plum:#290e30;--paper:#f7f4ef;--pink:#b5137e;--gold:#fcab0e;--soft:#fecd6c;--muted:#756c7a}
    *{box-sizing:border-box} body{margin:0;background:var(--paper);color:var(--plum);font-family:"Segoe UI",Aptos,Arial,sans-serif;line-height:1.65}
    a{color:var(--pink)} .chapter{width:min(1120px,calc(100% - 40px));margin:auto;padding:44px 0 80px}
    .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:28px}
    .top a{font-weight:800;text-decoration:none}.top-links{display:flex;align-items:center;gap:16px}.top-wrapped-link{color:var(--pink)!important}.kicker{color:var(--pink);text-transform:uppercase;letter-spacing:.14em;font-size:.75rem;font-weight:900}
    .layout{display:grid;grid-template-columns:300px 1fr;gap:48px;align-items:start}
    .visual{position:sticky;top:24px;border-radius:6px 6px 60px 6px;overflow:hidden;box-shadow:14px 14px 0 var(--soft);background:var(--plum)}
    .visual img{width:100%;display:block} article{min-width:0} h1{margin:.35rem 0 26px;font-family:Georgia,"Times New Roman",serif;font-size:clamp(2.6rem,6vw,5rem);line-height:.98;letter-spacing:-.04em}
    article p{font-size:1.08rem;margin:0 0 1.15em} strong{color:var(--pink)} code{font-family:Consolas,monospace;background:#fff;border-radius:4px;padding:2px 5px}
    .chapter-navigation{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:42px;padding-top:24px;border-top:1px solid #ddd4df}
    .chapter-navigation-link{display:flex;flex-direction:column;min-height:88px;justify-content:center;padding:14px 16px;border:1px solid #ddd4df;border-radius:8px;text-decoration:none;background:#fffdf9}
    .chapter-navigation-link span{color:#756c7a;font-size:.75rem;text-transform:uppercase;letter-spacing:.08em;font-weight:800}
    .chapter-navigation-link strong{font-family:Georgia,"Times New Roman",serif;font-size:1.12rem}
    .chapter-navigation-next{text-align:right}
    .chapter-next-actions{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}
    .chapter-action{min-height:112px;display:flex;flex-direction:column;justify-content:center;padding:18px 20px;border:1px solid #ddd4df;border-radius:10px;text-decoration:none;background:#fffdf9}
    .chapter-action span{margin-bottom:6px;color:#756c7a;font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;font-weight:900}
    .chapter-action strong{font-family:Georgia,"Times New Roman",serif;font-size:1.08rem;line-height:1.2}
    .chapter-action-primary{border-color:#290e30;background:#290e30;color:white}.chapter-action-primary span{color:#fecd6c}.chapter-action-primary strong{color:#fffdf9}
    .chapter-action-full{grid-column:1/-1}
    .chapter-action-secondary{background:#f1edf3}.chapter-action-secondary strong{color:#b5137e}
    .chapter-action:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(41,14,48,.12)}
    @media(max-width:760px){.chapter{width:min(100% - 28px,1120px);padding-top:24px}.layout{grid-template-columns:1fr;gap:24px}.visual{position:static;width:min(280px,85%);margin:0 auto 18px}.top{align-items:flex-start}.top-links{align-items:flex-end;flex-direction:column;gap:6px}.top span{max-width:200px;text-align:right}.chapter-next-actions{grid-template-columns:1fr}.chapter-action{min-height:96px}}
  </style>
</head>
<body>
  <main class="chapter" data-release-day="${day}">
    <nav class="top"><a href="../index.html">← Back to the North Pole</a><div class="top-links"><span class="kicker">Chapter ${number} / 24</span></div></nav>
    <div class="layout">
      <aside class="visual"><img src="../assets/chapters/Day_${number}.webp" alt="Mission image for ${escapeHtml(title)}"></aside>
      <article><div class="kicker">The North Pole Data Crisis</div><h1>${escapeHtml(title)}</h1>${body}${navigation}</article>
    </div>
  </main>
  <script src="../availability.js"></script>
  <script src="../analytics.js"></script>
</html>`;

  writeFileSync(path.join(outDir, `Day_${number}.html`), html);
}

console.log("Generated 24 chapter pages.");
