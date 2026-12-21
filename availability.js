(function () {
  "use strict";

  const releaseYear = 2026;

  function isReleased(day) {
    if (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost") {
      const previewParams = new URLSearchParams(window.location.search);
      const previewDay = Number(previewParams.get("preview"));
      if (previewDay && previewDay >= day) return true;
    }
    const now = new Date();
    if (now.getFullYear() > releaseYear) return true;
    if (now.getFullYear() < releaseYear) return false;
    if (now.getMonth() !== 11) return false;
    return now.getDate() >= day;
  }

  function isFieldbookReleased() {
    return isReleased(24);
  }

  function injectStyles() {
    if (document.getElementById("north-pole-availability-styles")) return;
    const style = document.createElement("style");
    style.id = "north-pole-availability-styles";
    style.textContent = `
      .np-chapter.locked,.np-lesson-card.locked{cursor:not-allowed}
      .np-chapter.locked .np-chapter-media img,.np-lesson-card.locked{opacity:.72}
      .np-chapter.locked:hover,.np-lesson-card.locked:hover{transform:none;box-shadow:none}
      .np-chapter-lock,.np-lesson-card-lock{display:inline-flex;align-items:center;min-height:34px;margin-top:auto;color:var(--muted);font-size:.82rem;font-weight:900}
      .np-lesson-card-lock{color:var(--soft-gold)}
      .np-fieldbook-lock{display:inline-flex;align-items:center;min-height:44px;padding:.7rem 1rem;border:1px solid var(--line);border-radius:8px;color:var(--muted);font-weight:850;background:var(--paper)}
      .np-direct-lock{min-height:70vh;display:grid;place-items:center;padding:56px 20px;text-align:center}
      .np-direct-lock-card{max-width:620px;padding:38px;border:1px solid #ddd4df;border-radius:12px;background:#fffdf9;box-shadow:14px 14px 0 #fecd6c}
      .np-direct-lock-card .kicker{color:#b5137e;font-size:.75rem;text-transform:uppercase;letter-spacing:.14em;font-weight:900}
      .np-direct-lock-card h1{margin:.35rem 0 12px;font-family:Georgia,"Times New Roman",serif;font-size:clamp(2.2rem,6vw,4.2rem);line-height:1}
      .np-direct-lock-card p{margin:0 0 22px;color:#756c7a}
      .np-direct-lock-card a{display:inline-flex;align-items:center;min-height:48px;padding:.7rem 1rem;border-radius:8px;background:#290e30;color:#fff;text-decoration:none;font-weight:850}
    `;
    document.head.appendChild(style);
  }

  function lockDirectPage() {
    const main = document.querySelector("main[data-release-day]");
    if (!main) return;
    const day = Number(main.dataset.releaseDay);
    if (!day || isReleased(day)) return;
    injectStyles();
    const isLesson = main.classList.contains("lesson");
    const isElfWrapped = main.classList.contains("elf-wrapped-page");
    const isReadinessCheck = main.classList.contains("ai-readiness-page");
    main.className = "np-direct-lock";
    main.innerHTML =
      '<div class="np-direct-lock-card">' +
      '<div class="kicker">' + (isElfWrapped ? "ELF-GPT · Wrapped 2026" : isReadinessCheck ? "Data Therapy AI Readiness Check" : "North Pole " + (isLesson ? "lesson" : "chapter") + " " + String(day).padStart(2, "0")) + '</div>' +
      '<h1>This ' + (isElfWrapped ? "ELF-GPT Wrapped page" : isReadinessCheck ? "AI readiness check" : (isLesson ? "lesson" : "chapter")) + ' opens on December ' + day + '.</h1>' +
      '<p>Come back on December ' + day + ' to continue the North Pole journey.</p>' +
      '<a href="' + (isElfWrapped || isReadinessCheck ? "index.html#wrapped" : "../index.html#" + (isLesson ? "lessons" : "chapters")) + '">' + (isElfWrapped ? "Back to North Pole Wrapped" : isReadinessCheck ? "Back to North Pole Wrapped" : "Back to all " + (isLesson ? "lessons" : "chapters")) + '</a>' +
      '</div>';
  }

  function lockFieldbook() {
    if (isFieldbookReleased()) return;
    const download = document.getElementById("fieldbook-download");
    if (download) {
      download.removeAttribute("href");
      download.removeAttribute("download");
      download.className = "np-fieldbook-lock";
      download.textContent = "Available December 24";
      download.removeAttribute("aria-label");
    }
    const journey = document.getElementById("fieldbook-journey-link");
    if (journey) {
      journey.setAttribute("href", "#fieldbook");
      journey.querySelector("span:last-child").textContent = "Available December 24";
    }
    document.addEventListener("click", function (event) {
      const link = event.target.closest("a");
      if (!link) return;
      if (link.href && link.href.includes("Clara-Claus-Fieldbook.pdf")) {
        event.preventDefault();
        document.getElementById("fieldbook")?.scrollIntoView({behavior:"smooth"});
      }
    });
  }

  injectStyles();
  lockDirectPage();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", lockFieldbook);
  } else {
    lockFieldbook();
  }

  window.NorthPoleAvailability = {
    releaseYear: releaseYear,
    isReleased: isReleased,
    isFieldbookReleased: isFieldbookReleased
  };
})();
