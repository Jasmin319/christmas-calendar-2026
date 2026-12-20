import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(repo, "lessons");
mkdirSync(lessonsDir, { recursive: true });

const lessons = [
  {day:1,category:"decision",question:"Your Dashboard Is Green. But Is Your Business Really Doing Well?",subtitle:"Why successful data work starts with decisions, not dashboards.",takeaway:"Before building a report, clarify who must decide, what action may follow and which uncertainty the data should reduce."},
  {day:2,category:"decision",question:"Why More Dashboards Don't Lead to Better Decisions",subtitle:"How report proliferation creates complexity instead of clarity.",takeaway:"Reporting complexity disappears only when organizations remove low-value outputs and keep the information that supports decisions."},
  {day:3,category:"decision",question:"Same KPI, Different Numbers: Why Your Business Needs Shared Definitions",subtitle:"How consistent business definitions build trust in your data.",takeaway:"A KPI is useful only when people agree on its purpose, business scope, calculation and time horizon."},
  {day:4,category:"change",question:"What Happens When the Only Person Who Understands Your Data Leaves?",subtitle:"Why undocumented business knowledge becomes an organizational risk.",takeaway:"Make business knowledge visible through documentation, shared ownership and direct conversations with domain experts."},
  {day:5,category:"semantic",question:"Why Your Data Quality KPIs Should Lead to Action, Not Just Alerts",subtitle:"How to make data quality monitoring meaningful and actionable.",takeaway:"A data-quality alert needs an affected population, a known owner and a clear remediation path."},
  {day:6,category:"decision",question:"Are You Measuring Your Employees Against KPIs They Cannot Influence?",subtitle:"Why controllability and fairness matter in performance measurement.",takeaway:"Before setting a KPI, verify that people can influence the outcome and that the measure does not reward harmful behavior."},
  {day:7,category:"change",question:"Why Nobody Uses Your Power BI Reports",subtitle:"Understanding the real reasons behind low report adoption.",takeaway:"Observe real users and decision flows before adding features; report usage follows usefulness and trust."},
  {day:8,category:"decision",question:"You Have Three Seconds to Make Your Dashboard Matter",subtitle:"Applying the 3–30–300 principle to dashboard design.",takeaway:"Prioritize information so users can understand status quickly, then inspect causes and evidence when needed."},
  {day:9,category:"platform",question:"When Power BI Slicers Create More Confusion Than Clarity",subtitle:"Why predictable filter behavior is essential for trustworthy reporting.",takeaway:"Filters should behave predictably, produce relevant selections and never hide an important invalid or empty state."},
  {day:10,category:"change",question:"How Poorly Designed KPIs Reward the Wrong Behavior",subtitle:"Understanding the unintended consequences of performance incentives.",takeaway:"Test a KPI against workload, complexity and possible gaming behavior before using it for recognition or rewards."},
  {day:11,category:"change",question:"Why Red KPIs Aren't Always Bad News",subtitle:"How meaningful conditional formatting supports better decisions.",takeaway:"Use color to communicate meaning, not decoration; every accent should help explain status or urgency."},
  {day:12,category:"semantic",question:"How Regional Date Formats Can Silently Corrupt Your Data",subtitle:"Why locale settings and data validation matter in Power Query.",takeaway:"Validate source formats and locale assumptions before parsing dates or comparing periods."},
  {day:13,category:"semantic",question:"Why Your Power BI Semantic Model Keeps Returning the Wrong Numbers",subtitle:"Understanding granularity, relationships and the foundations of reliable semantic models.",takeaway:"A reliable model starts by defining what one row represents and how facts and dimensions should connect."},
  {day:14,category:"semantic",question:"Can You Still Explain Your Own DAX Measures?",subtitle:"How to validate, document and maintain calculations your organization can trust.",takeaway:"Document business meaning, calculation logic, exclusions and dependencies; test measures against approved examples."},
  {day:15,category:"platform",question:"Why AI Needs Business Context, Not Just Data",subtitle:"How business definitions and independent verification help assess AI-generated answers.",takeaway:"AI needs verified business context, controlled evidence and human judgment; confidence is not correctness."},
  {day:16,category:"decision",question:"When Better KPIs Lead to Worse Business Results",subtitle:"Why measuring the whole process matters more than optimizing one department.",takeaway:"Optimize the complete process and find bottlenecks instead of encouraging local teams to maximize isolated KPIs."},
  {day:17,category:"change",question:"Who Are You Excluding With Your Power BI Reports?",subtitle:"How accessible report design helps more people participate in decisions.",takeaway:"Accessibility is a design requirement: test keyboard use, contrast, language, layout and assistive technology."},
  {day:18,category:"semantic",question:"The Hidden Cost of Unused DAX Measures",subtitle:"How to identify technical debt and investigate dependencies before cleaning up a semantic model.",takeaway:"Before removing a measure, inspect usage, dependencies and business meaning; unused is not automatically obsolete."},
  {day:19,category:"decision",question:"How Do Your KPIs Support the Decisions That Matter?",subtitle:"Turning operational measures into a coherent KPI tree.",takeaway:"Connect each operational measure to a strategic objective and the decision that its movement should trigger."},
  {day:20,category:"decision",question:"What Changed Behind the Red KPI?",subtitle:"Why a useful response starts with investigation, not judgment.",takeaway:"Interpret KPI change through plausible explanations, evidence and process knowledge before assigning blame."},
  {day:21,category:"decision",question:"All I Want Is One Good Dashboard — What Should It Do?",subtitle:"Starting report design with audience, questions and decisions.",takeaway:"Sketch the audience and decisions before opening a report builder; a blank page is safer than a blank dashboard."},
  {day:22,category:"change",question:"Why Do People Resist Trusted Data?",subtitle:"How trust, participation and communication support adoption.",takeaway:"Adoption grows through transparent decisions, user participation and evidence that people can challenge or understand."},
  {day:23,category:"platform",question:"How Do You Test a Report Before Something Goes Wrong?",subtitle:"Why scenario validation protects Christmas and everyday operations.",takeaway:"Test unusual, incomplete and worst-case scenarios, not only the happy path."},
  {day:24,category:"decision",question:"What Is the Real Purpose of Data?",subtitle:"Why data matters most when it helps people make better decisions.",takeaway:"Data creates value when people understand it, trust it appropriately and use it to decide and act."}
];

const categoryNames = {
  decision:"Decision Architecture",
  semantic:"Semantic Architecture",
  change:"Change & Communication",
  platform:"Microsoft Data Platform & AI"
};

function escapeHtml(value){
  return String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function slug(day){
  return `lesson-${String(day).padStart(2,"0")}`;
}

for(const lesson of lessons){
  const related = lessons
    .filter(item=>item.category===lesson.category && item.day!==lesson.day)
    .slice(0,3);
  const crossCategory = lessons
    .filter(item=>item.category!==lesson.category)
    .slice(lesson.day % 4, lesson.day % 4 + 3);
  const relatedItems = [...related, ...crossCategory.filter(item=>!related.includes(item))].slice(0,4);
  const relatedHtml = relatedItems.map(item=>`<a class="lesson-related-card" href="${slug(item.day)}.html"><span>Lesson ${String(item.day).padStart(2,"0")}</span><strong>${escapeHtml(item.question)}</strong></a>`).join("");

  const html=`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(lesson.question)} | The North Pole Data Crisis</title>
  <meta name="description" content="${escapeHtml(lesson.subtitle)}">
  <style>
    :root{--ink:#24152d;--plum:#290e30;--violet:#281c46;--paper:#f7f4ef;--white:#fffdf9;--pink:#b5137e;--gold:#fcab0e;--soft:#fecd6c;--muted:#756c7a;--line:#ddd4df}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font-family:"Segoe UI",Aptos,Arial,sans-serif;line-height:1.6}a{color:inherit}
    .lesson{overflow:hidden}.container{width:min(1120px,calc(100% - 40px));margin:auto}.kicker{color:var(--pink);font-size:.72rem;text-transform:uppercase;letter-spacing:.16em;font-weight:900}
    .hero{min-height:520px;display:grid;align-items:center;background:linear-gradient(135deg,var(--white),#f3eaf1);border-bottom:1px solid var(--line)}
    .hero-grid{display:grid;grid-template-columns:minmax(0,1.25fr) 300px;gap:36px;align-items:center}.hero h1{max-width:900px;margin:.45rem 0 1rem;font-family:Georgia,"Times New Roman",serif;font-size:clamp(3rem,6vw,6rem);line-height:.92;letter-spacing:-.055em;color:var(--plum)}
    .hero-subtitle{max-width:680px;font-family:Georgia,"Times New Roman",serif;font-size:clamp(1.2rem,2vw,1.5rem);color:var(--muted)}.hero-number{width:220px;height:220px;border:1px solid var(--pink);border-radius:50%;display:grid;place-items:center;margin-left:auto;text-align:center;background:rgba(181,19,126,.04)}
    .hero-number strong{display:block;color:var(--pink);font-family:Georgia,"Times New Roman",serif;font-size:5.5rem;line-height:.8}.hero-number span{display:block;margin-top:12px;text-transform:uppercase;font-size:.72rem;font-weight:900;letter-spacing:.12em}
    .section{padding:70px 0}.section-dark{background:var(--violet);color:white}.takeaway{display:grid;grid-template-columns:220px 1fr;gap:28px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:32px 0}
    .takeaway h2{margin:.25rem 0;font-family:Georgia,"Times New Roman",serif;font-size:2.4rem}.takeaway p{max-width:720px;margin:0;font-family:Georgia,"Times New Roman",serif;font-size:1.45rem;line-height:1.4}
    .journey-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.journey-card{min-height:210px;display:flex;flex-direction:column;padding:22px;border:1px solid var(--line);border-radius:8px;background:var(--white);text-decoration:none}
    .journey-card span{color:var(--pink);font-size:.72rem;font-weight:900;text-transform:uppercase;letter-spacing:.1em}.journey-card strong{margin-top:14px;font-family:Georgia,"Times New Roman",serif;font-size:1.25rem}.journey-card p{margin:10px 0 0;color:var(--muted);font-size:.88rem}.journey-card b{margin-top:auto;color:var(--pink)}
    .related-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.lesson-related-card{min-height:150px;display:flex;flex-direction:column;justify-content:center;padding:22px;border:1px solid rgba(254,205,108,.22);border-radius:8px;text-decoration:none;background:rgba(255,255,255,.04)}.lesson-related-card span{color:var(--soft);font-size:.72rem;text-transform:uppercase;letter-spacing:.1em}.lesson-related-card strong{margin-top:8px;font-family:Georgia,"Times New Roman",serif;font-size:1.2rem}
    .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}.button{min-height:48px;display:inline-flex;align-items:center;padding:.7rem 1rem;border:1px solid var(--plum);border-radius:8px;text-decoration:none;font-weight:850}.button-primary{background:var(--plum);color:white}
    @media(max-width:760px){.container{width:min(100% - 28px,1120px)}.hero{min-height:auto;padding:54px 0}.hero-grid{grid-template-columns:1fr}.hero-number{width:150px;height:150px;margin:0}.hero-number strong{font-size:4rem}.takeaway{grid-template-columns:1fr}.takeaway h2{font-size:2rem}.takeaway p{font-size:1.2rem}.journey-grid,.related-grid{grid-template-columns:1fr}.section{padding:52px 0}}
  </style>
</head>
<body>
  <main class="lesson">
    <header class="hero">
      <div class="container hero-grid">
        <div><div class="kicker">${escapeHtml(categoryNames[lesson.category])}</div><h1>${escapeHtml(lesson.question)}</h1><p class="hero-subtitle">${escapeHtml(lesson.subtitle)}</p><div class="actions"><a class="button button-primary" href="../chapters/Day_${String(lesson.day).padStart(2,"0")}.html">Read the Day ${String(lesson.day).padStart(2,"0")} story</a><a class="button" href="../index.html#lessons">All lessons</a></div></div>
        <div class="hero-number"><div><strong>${String(lesson.day).padStart(2,"0")}</strong><span>Business lesson</span></div></div>
      </div>
    </header>
    <section class="section"><div class="container"><div class="takeaway"><div><div class="kicker">The takeaway</div><h2>What to remember</h2></div><p>${escapeHtml(lesson.takeaway)}</p></div></div></section>
    <section class="section"><div class="container"><div class="takeaway" style="border-top:0"><div><div class="kicker">Take it further</div><h2>Your next step</h2></div><div><p style="font-size:1.25rem">Read the connected North Pole story, discuss the question with people who make or support the decision, and use it to review one real report, KPI or process.</p><div class="journey-grid"><a class="journey-card" href="../chapters/Day_${String(lesson.day).padStart(2,"0")}.html"><span>Chapter ${String(lesson.day).padStart(2,"0")}</span><strong>Back to the story</strong><p>See how this lesson unfolds at the North Pole.</p><b>Read chapter →</b></a><a class="journey-card" href="../index.html#lessons"><span>${escapeHtml(categoryNames[lesson.category])}</span><strong>Explore the category</strong><p>Compare this lesson with related organizational challenges.</p><b>View category →</b></a><a class="journey-card" href="../Clara-Claus-Fieldbook.pdf"><span>Clara's Fieldbook</span><strong>Do the practical exercise</strong><p>Turn the lesson into a reflection or team activity.</p><b>Open the Fieldbook →</b></a></div></div></div></div></section>
    <section class="section section-dark"><div class="container"><div class="takeaway" style="border:0"><div><div class="kicker" style="color:var(--soft)">Related lessons</div><h2>Continue learning</h2></div><div class="related-grid">${relatedHtml}</div></div></div></section>
  </main>
</body>
</html>`;

  writeFileSync(path.join(lessonsDir, `${slug(lesson.day)}.html`), html);
}

writeFileSync(path.join(repo,"lessons","lessons.json"), JSON.stringify(lessons,null,2));
console.log(`Generated ${lessons.length} business lesson pages.`);
