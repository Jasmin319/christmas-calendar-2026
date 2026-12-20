(function () {
  "use strict";

  const data = window.NorthPolePersonalityData;
  const storageKey = "northPolePersonalityQuiz";
  const intro = document.getElementById("personality-intro");
  const quiz = document.getElementById("personality-quiz");
  const loading = document.getElementById("personality-loading");
  const resultSection = document.getElementById("personality-result");
  const answerGrid = document.getElementById("answer-grid");
  const questionText = document.getElementById("question-text");
  const chapterTitle = document.getElementById("chapter-title");
  const progressCount = document.getElementById("progress-count");
  const progressFill = document.getElementById("progress-fill");
  const progressBar = document.querySelector(".np-progress-bar");
  const previousButton = document.getElementById("previous-question");

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved && Array.isArray(saved.answers) && Array.isArray(saved.order)) {
        return {
          current: Number.isInteger(saved.current) ? saved.current : 0,
          answers: saved.answers,
          order: saved.order,
          complete: Boolean(saved.complete)
        };
      }
    } catch (_) {}
    return {current:0, answers:new Array(data.questions.length).fill(null), order:{}, complete:false};
  }

  function saveState() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) {}
  }

  function clearState() {
    try { localStorage.removeItem(storageKey); } catch (_) {}
    state = {current:0, answers:new Array(data.questions.length).fill(null), order:{}, complete:false};
  }

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getCharacter(id) {
    return data.characters.find(function (character) { return character.id === id; });
  }

  function getChapter(id) {
    return data.chapters.find(function (chapter) { return chapter.id === id; });
  }

  function getOrderedOptions(question) {
    if (!Array.isArray(state.order[question.id])) {
      state.order[question.id] = shuffle(question.options.map(function (option) { return option[0]; }));
    }
    const byId = {};
    question.options.forEach(function (option) { byId[option[0]] = option; });
    return state.order[question.id].map(function (id) { return byId[id]; }).filter(Boolean);
  }

  function startQuiz() {
    intro.style.display = "none";
    quiz.classList.add("active");
    loading.classList.remove("active");
    resultSection.classList.remove("active");
    renderQuestion();
    saveState();
  }

  function restartQuiz() {
    clearState();
    resultSection.classList.remove("active");
    resultSection.innerHTML = "";
    loading.classList.remove("active");
    startQuiz();
  }

  function renderQuestion() {
    const question = data.questions[state.current];
    const chapter = getChapter(question.chapter);
    const options = getOrderedOptions(question);

    progressCount.textContent = "Question " + (state.current + 1) + " of " + data.questions.length;
    progressFill.style.width = (((state.current + 1) / data.questions.length) * 100) + "%";
    progressBar.setAttribute("aria-valuenow", String(state.current + 1));
    chapterTitle.textContent = chapter.title;
    questionText.textContent = question.text;
    previousButton.disabled = state.current === 0;
    answerGrid.innerHTML = "";

    options.forEach(function (option) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "np-answer";
      button.dataset.answerId = option[0];
      button.textContent = option[1];
      if (state.answers[state.current] === option[0]) button.classList.add("selected");
      button.addEventListener("click", function () { selectAnswer(option); });
      answerGrid.appendChild(button);
    });

    saveState();
    questionText.focus();
  }

  function selectAnswer(option) {
    state.answers[state.current] = option[0];
    answerGrid.querySelectorAll(".np-answer").forEach(function (button) {
      button.classList.toggle("selected", button.dataset.answerId === option[0]);
    });
    saveState();

    window.setTimeout(function () {
      if (state.current < data.questions.length - 1) {
        state.current += 1;
        renderQuestion();
      } else {
        state.complete = true;
        saveState();
        showLoading();
      }
    }, 180);
  }

  function escapeHtml(value) {
    return String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  }

  function calculateScores() {
    const scores = {};
    data.characters.forEach(function (character) { scores[character.id] = 0; });
    data.questions.forEach(function (question, index) {
      const answerId = state.answers[index];
      if (!answerId) return;
      question.options.forEach(function (option) {
        if (option[0] === answerId) scores[option[2]] += 1;
      });
    });
    return scores;
  }

  function largestRemainder(scores) {
    const total = data.questions.length;
    const raw = {};
    const floors = {};
    let remaining = 100;
    data.characters.forEach(function (character) {
      raw[character.id] = (scores[character.id] / total) * 100;
      floors[character.id] = Math.floor(raw[character.id]);
      remaining -= floors[character.id];
    });
    const ranked = data.characters.slice().sort(function (a, b) {
      const remainderDiff = (raw[b.id] - floors[b.id]) - (raw[a.id] - floors[a.id]);
      if (remainderDiff !== 0) return remainderDiff;
      return b.id.localeCompare(a.id);
    });
    const result = {};
    data.characters.forEach(function (character) { result[character.id] = floors[character.id]; });
    for (let i = 0; i < remaining; i += 1) result[ranked[i].id] += 1;
    return result;
  }

  function getCombination(primaryId, secondaryId) {
    if (!primaryId || !secondaryId) return null;
    const ordered = [primaryId,secondaryId].sort();
    let key = ordered[0] + "|" + ordered[1];
    if (!data.combinationKeys[key] && ordered[0] === "elf-gpt" && ordered[1] === "pixel") key = "elf-gpt|pixel";
    return data.combinationKeys[key] || null;
  }

  function buildResult(scores) {
    const ranked = data.characters.slice().sort(function (a, b) {
      const scoreDiff = scores[b.id] - scores[a.id];
      if (scoreDiff !== 0) return scoreDiff;
      return a.id.localeCompare(b.id);
    });
    const highest = scores[ranked[0].id];
    const top = ranked.filter(function (character) { return scores[character.id] === highest; });
    const positive = ranked.filter(function (character) { return scores[character.id] > 0; });
    const percentages = largestRemainder(scores);
    let result = {ranked, scores, percentages, primary:ranked[0], secondary:[], title:"", headline:"", hybrid:false, multitalent:false};

    if (top.length >= 3) {
      result.multitalent = true;
      result.title = "You're a North Pole Multitalent!";
      result.headline = "Why settle for one perspective when you can bring several?";
    } else if (top.length === 2) {
      result.hybrid = true;
      result.title = "You're a " + getCharacter(top[0].id).name + "–" + getCharacter(top[1].id).name + " hybrid!";
      const combo = getCombination(top[0].id, top[1].id);
      result.personalityTitle = combo ? combo[0] : "The North Pole Hybrid";
      result.headline = combo ? combo[1] : "Two perspectives. One very adaptable team member.";
      result.secondary = top.filter(function (character) { return character.id !== top[0].id; }).slice(0,1);
    } else {
      result.primary = top[0];
      result.title = "You're " + result.primary.name + "!";
      const secondaryOptions = ranked.slice(1).filter(function (character) { return scores[character.id] > 0; });
      const secondaryScore = secondaryOptions.length ? scores[secondaryOptions[0].id] : 0;
      const secondaryTied = secondaryOptions.filter(function (character) { return scores[character.id] === secondaryScore; });
      result.secondary = secondaryTied;
      if (secondaryOptions.length === 1) {
        const combo = getCombination(result.primary.id, secondaryOptions[0].id);
        if (combo) {
          result.personalityTitle = combo[0];
          result.headline = combo[1];
        }
      } else if (secondaryTied.length > 1) {
        result.headline = "Your strongest perspective leads, with " + secondaryTied.map(function (character) { return character.name; }).join(" and ") + " tied behind it.";
      }
      if (!result.personalityTitle) result.personalityTitle = result.primary.archetype;
    }
    result.positive = positive;
    return result;
  }

  function showLoading() {
    quiz.classList.remove("active");
    loading.classList.add("active");
    const messages = [
      "Analyzing your North Pole personality...",
      "Consulting the semantic model...",
      "Resolving conflicting personality KPIs...",
      "Checking whether Rudolph has found an alternative route...",
      "Asking ELF-GPT to stop generating additional personality types...",
      "Preparing your official North Pole personality report..."
    ];
    let index = 0;
    document.getElementById("loading-message").textContent = messages[index];
    const interval = window.setInterval(function () {
      index += 1;
      if (index < messages.length) document.getElementById("loading-message").textContent = messages[index];
    }, 320);
    window.setTimeout(function () {
      window.clearInterval(interval);
      loading.classList.remove("active");
      renderResult();
    }, 2000);
  }

  function renderResult() {
    const scores = calculateScores();
    const result = buildResult(scores);
    resultSection.classList.add("active");
    resultSection.innerHTML = "";

    const primary = result.primary;
    const secondaryNames = result.secondary.map(function (character) { return character.name; });
    let characterReveal = primary.fullName;
    let archetype = primary.archetype;
    let jobTitle = primary.jobTitle;
    let description = primary.description;
    let superpower = primary.superpower;
    let blindSpot = primary.blindSpot;
    let sideEffect = primary.sideEffect;

    if (result.hybrid) {
      const second = result.secondary[0] || result.ranked[1];
      characterReveal = "You're a " + primary.name + "–" + second.name + " hybrid!";
      archetype = result.personalityTitle || "The North Pole Hybrid";
      jobTitle = primary.jobTitle + " + " + second.jobTitle;
      description = primary.description + " " + second.description;
      superpower = primary.superpower + " " + second.superpower;
      blindSpot = primary.blindSpot + " " + second.blindSpot;
      sideEffect = primary.sideEffect + " " + second.sideEffect;
    } else if (result.multitalent) {
      characterReveal = "You're a North Pole Multitalent!";
      archetype = "Why settle for one perspective?";
      jobTitle = "Chief Adaptability Officer";
      description = "You adapt your approach depending on the situation and combine different ways of thinking.";
      superpower = "Bringing several strengths together without losing the bigger picture.";
      blindSpot = "May need to choose a clear perspective when a decision becomes urgent.";
      sideEffect = "Depending on the situation, becoming every character at once.";
    } else {
      characterReveal = "You're " + primary.name + "!";
    }

    const learningLinks = getLearningLinks(primary);
    const mixRows = result.ranked.map(function (character) {
      return '<div class="np-mix-row"><div class="np-mix-name">' + escapeHtml(character.name) + '</div><div class="np-mix-track"><div class="np-mix-fill" style="width:' + result.percentages[character.id] + '%"></div></div><div class="np-mix-percent">' + result.percentages[character.id] + '%</div></div>';
    }).join("");

    const positiveForCard = result.ranked.filter(function (character) { return result.scores[character.id] > 0; }).slice(0,3);
    const cardText = positiveForCard.map(function (character) { return character.name + ": " + result.percentages[character.id] + "%"; }).join(" · ");

    resultSection.innerHTML =
      '<div class="np-container">' +
      '<div class="np-result-hero">' +
      '<div class="np-result-image"><img src="' + escapeHtml(primary.image) + '" alt="' + escapeHtml(primary.fullName) + ' North Pole character portrait"></div>' +
      '<div class="np-result-copy"><div class="np-kicker">Your official North Pole personality report</div><h1>' + escapeHtml(characterReveal) + '</h1><p class="np-result-archetype">' + escapeHtml(archetype) + '</p><p class="np-result-job">' + escapeHtml(jobTitle) + '</p><p class="np-result-headline">' + escapeHtml(result.headline || "Every perspective brings something valuable.") + '</p></div>' +
      '</div>' +
      '<div class="np-result-grid">' +
      '<article class="np-result-card"><div class="np-kicker">What you have in common</div><h2>Your perspective</h2><p>' + escapeHtml(description) + '</p></article>' +
      '<article class="np-result-card"><div class="np-kicker">Your superpower</div><h2>' + escapeHtml(primary.name) + "'s strength</h2><p>" + escapeHtml(superpower) + '</p></article>' +
      '<article class="np-result-card"><div class="np-kicker">Potential blind spot</div><h2>A playful warning</h2><p>' + escapeHtml(blindSpot) + '</p></article>' +
      '</div>' +
      '<div class="np-mix"><h2>Your personality mix</h2>' + mixRows + '</div>' +
      '<div class="np-action-grid">' +
      '<article class="np-action-card"><div class="np-kicker">Known side effect</div><h2>A familiar North Pole habit</h2><p>' + escapeHtml(sideEffect) + '</p></article>' +
      '<article class="np-action-card"><div class="np-kicker">Complementary teammate</div><h2>' + escapeHtml(primary.complementary) + '</h2><p>' + escapeHtml(getComplementaryExplanation(primary)) + '</p></article>' +
      '</div>' +
      '<div class="np-action-card" style="margin-top:12px"><div class="np-kicker">Your personal learning path</div><h2>Continue the North Pole journey</h2><div class="np-link-list">' + learningLinks + '</div></div>' +
      '<div class="np-action-grid np-share-layout"><article class="np-action-card"><div class="np-kicker">Share your result</div><h2>Take the personality with you</h2><p>Download your personality card and share your result on LinkedIn.</p><div class="np-card-preview"><img id="personality-card-preview" alt="Preview of your downloadable North Pole personality card"></div><div class="np-share-row"><button class="np-button np-button-primary" id="download-card" type="button">Download my personality card</button><button class="np-button" id="quiz-again" type="button">Take the quiz again</button></div></article>' +
      '<article class="np-action-card np-post-card"><div class="np-kicker">LinkedIn post</div><h2>Your personalized post</h2><label class="np-post-label" for="linkedin-post-preview">Ready to copy</label><textarea class="np-post-preview" id="linkedin-post-preview" readonly></textarea><div class="np-share-row np-post-share-row"><button class="np-button np-button-primary" id="copy-post" type="button">Copy my LinkedIn post</button><button class="np-button" id="share-linkedin" type="button">Share on LinkedIn</button></div><p class="np-share-status" id="share-status" aria-live="polite"></p></article></div>' +
      '<div class="np-action-card np-mix-summary"><div class="np-kicker">Your mix</div><h2>Three strongest matches</h2><p>' + escapeHtml(cardText) + '</p><p><a href="personality.html">Explore the quiz again →</a></p></div>' +
      '<div class="np-closing"><p>Every character brings something different to the North Pole. The magic happens when these perspectives work together.</p><p class="np-disclaimer">This personality experience is designed for entertainment and self-reflection. It is not a scientifically validated personality assessment. Your results reflect your selected answers, not a definitive classification of who you are.</p></div>' +
      '</div>';

    const sharePost = buildLinkedInPost(result);
    document.getElementById("linkedin-post-preview").value = sharePost;
    downloadCard(result, true);
    document.getElementById("download-card").addEventListener("click", function () { downloadCard(result); });
    document.getElementById("copy-post").addEventListener("click", function () { copyPost(sharePost); });
    document.getElementById("share-linkedin").addEventListener("click", function () {
      const quizUrl = "https://jasmin319.github.io/christmas-calendar-2026/personality.html";
      window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(quizUrl), "_blank", "noopener,noreferrer");
    });
    document.getElementById("quiz-again").addEventListener("click", restartQuiz);
    window.scrollTo({top:0,behavior:"smooth"});
  }

  function getComplementaryExplanation(primary) {
    const map = {
      clara:"Pixel adds technical precision when Clara could keep asking just one more question.",
      pixel:"Clara provides purpose and questioning when technical optimization starts to outpace the need.",
      "elf-gpt":"Clara adds verification and careful purpose when possibilities arrive faster than evidence.",
      santa:"Pixel makes leadership priorities technically realistic and reliably executable.",
      holly:"Santa helps Holly turn empathy and collaboration into a clear shared direction.",
      rudolph:"Pixel gives Rudolph's unconventional ideas a practical and reliable path to implementation."
    };
    return map[primary.id];
  }

  function getLearningLinks(primary) {
    const links = {
      clara:'<a href="index.html#lessons">Decision Architecture</a><a href="lessons/lesson-01.html">Start with the Decision</a><a href="chapters/Day_01.html">Read Day 01</a>',
      pixel:'<a href="lessons/lesson-13.html">Semantic Model Grain</a><a href="lessons/lesson-14.html">Explainable DAX</a><a href="index.html#lessons">Semantic Architecture</a>',
      "elf-gpt":'<a href="lessons/lesson-15.html">AI and Business Context</a><a href="chapters/Day_15.html">Read Day 15</a><a href="index.html#lessons">Microsoft Data Platform &amp; AI</a>',
      santa:'<a href="lessons/lesson-19.html">KPI Alignment</a><a href="lessons/lesson-21.html">Useful Dashboards</a><a href="index.html#lessons">Decision Architecture</a>',
      holly:'<a href="lessons/lesson-17.html">Accessible Reporting</a><a href="lessons/lesson-22.html">Building Trust</a><a href="index.html#lessons">Change &amp; Communication</a>',
      rudolph:'<a href="lessons/lesson-20.html">Interpret the Red KPI</a><a href="lessons/lesson-23.html">Test Failure Scenarios</a><a href="index.html#lessons">Decision Architecture</a>'
    };
    return links[primary.id];
  }

  function buildLinkedInPost(result) {
    const primary = result.primary;
    const jobTitle = getCardJobTitle(result);
    return "Apparently, I'm the " + jobTitle + " of the North Pole.\n\n" +
      "My superpower? " + primary.superpower + "\n\n" +
      "My known side effect? " + primary.sideEffect + "\n\n" +
      "Sounds suspiciously accurate.\n\n" +
      "I discovered my North Pole alter ego in the Data Therapy Christmas personality quiz.\n\n" +
      "Which character are you?\n\n" +
      "https://jasmin319.github.io/christmas-calendar-2026/\n\n" +
      "#DataTherapy #DataAnalytics #Christmas";
  }

  async function copyPost(text) {
    const status = document.getElementById("share-status");
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = "LinkedIn post copied.";
    } catch (_) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch (_) {}
      textarea.remove();
      status.textContent = copied ? "LinkedIn post copied." : "Copy was blocked. Please select and copy the text below:\\n\\n" + text;
    }
  }

  function roundedRect(context, x, y, width, height, radius) {
    context.beginPath();
    context.roundRect(x,y,width,height,radius);
  }

  function drawWrappedText(context, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = text.split(" ");
    let line = "";
    let count = 0;
    for (let i = 0; i < words.length; i += 1) {
      const test = line ? line + " " + words[i] : words[i];
      if (context.measureText(test).width > maxWidth && line) {
        context.fillText(line, x, y);
        count += 1;
        y += lineHeight;
        line = words[i];
        if (count >= maxLines - 1) break;
      } else {
        line = test;
      }
    }
    if (line && count < maxLines) context.fillText(line, x, y);
  }

  async function downloadCard(result, previewOnly) {
    const status = document.getElementById("share-status");
    if (!previewOnly) status.textContent = "Preparing your personality card...";
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const context = canvas.getContext("2d");

    context.fillStyle = "#290e30";
    context.fillRect(0,0,1080,1350);

    context.fillStyle = "#fffdf9";
    roundedRect(context,24,24,1032,1302,18);
    context.fill();
    context.strokeStyle = "#290e30";
    context.lineWidth = 10;
    roundedRect(context,24,24,1032,1302,18);
    context.stroke();

    const primary = result.primary;
    const identity = getCardIdentity(result);
    const illustrationSrc = getCardIllustration(primary);
    const image = await loadImage(illustrationSrc);

    context.fillStyle = "#b5137e";
    context.font = "900 24px Segoe UI";
    context.textAlign = "left";
    context.fillText("DATA THERAPY",70,82);
    context.fillStyle = "#290e30";
    context.font = "900 24px Segoe UI";
    context.textAlign = "right";
    context.fillText("THE NORTH POLE DATA CRISIS",1010,82);
    context.strokeStyle = "#b5137e";
    context.lineWidth = 7;
    context.beginPath();
    context.moveTo(70,102);
    context.lineTo(330,102);
    context.stroke();

    context.textAlign = "left";
    context.fillStyle = "#fecd6c";
    context.font = "italic 900 74px Georgia";
    context.fillText("I'm",70,248);
    context.fillStyle = "#290e30";
    const nameSize = identity.length > 24 ? 78 : 100;
    context.font = "900 " + nameSize + "px Georgia";
    drawWrappedText(context,identity.replace(/^I'm\s*/i,"").replace(/!$/,""),220,248,760,nameSize+10,2);

    const jobTitle = getCardJobTitle(result);
    context.save();
    context.translate(610,348);
    context.rotate(-0.035);
    context.fillStyle = "#fecd6c";
    roundedRect(context,-18,-48,410,96,42);
    context.fill();
    context.fillStyle = "#290e30";
    context.textAlign = "center";
    context.font = "italic 900 34px Georgia";
    drawWrappedText(context,jobTitle,187,2,380,38,2);
    context.restore();

    const imageX = 66, imageY = 340, imageW = 510, imageH = 635;
    context.save();
    context.translate(imageX + imageW / 2,imageY + imageH / 2);
    context.rotate(-0.018);
    context.translate(-(imageX + imageW / 2),-(imageY + imageH / 2));
    context.fillStyle = "#d7cfe2";
    roundedRect(context,imageX+16,imageY+16,imageW,imageH,12);
    context.fill();
    context.fillStyle = "#fffdf9";
    roundedRect(context,imageX-8,imageY-8,imageW,imageH,12);
    context.fill();
    context.save();
    roundedRect(context,imageX,imageY,imageW,imageH,18);
    context.clip();
    drawContainImage(context,image,imageX,imageY,imageW,imageH);
    context.restore();
    context.strokeStyle = "#290e30";
    context.lineWidth = 12;
    roundedRect(context,imageX,imageY,imageW,imageH,12);
    context.stroke();
    context.restore();

    context.textAlign = "left";
    context.fillStyle = "#290e30";
    context.font = "900 32px Segoe UI";
    context.fillText("SUPERPOWER",610,620);
    context.fillStyle = "#290e30";
    context.font = "900 34px Georgia";
    drawWrappedText(context,primary.superpower,610,674,370,42,5);

    context.fillStyle = "#b5137e";
    context.font = "900 32px Segoe UI";
    context.fillText("KNOWN SIDE EFFECT",610,826);
    context.fillStyle = "#290e30";
    context.font = "900 34px Georgia";
    drawWrappedText(context,primary.sideEffect,610,880,370,42,5);

    context.fillStyle = "#290e30";
    context.beginPath();
    context.moveTo(58,1088);
    context.lineTo(1022,1088);
    context.lineTo(1010,1260);
    context.lineTo(70,1260);
    context.closePath();
    context.fill();
    context.textAlign = "center";
    context.fillStyle = "#fffdf9";
    context.font = "900 50px Georgia";
    context.fillText("Which North Pole character are you?",540,1152);

    context.fillStyle = "#fecd6c";
    roundedRect(context,310,1182,460,104,52);
    context.fill();
    context.fillStyle = "#290e30";
    context.font = "900 34px Segoe UI";
    context.fillText("TAKE THE QUIZ & FIND OUT!",540,1248);

    canvas.toBlob(function (blob) {
      if (!blob) {
        if (!previewOnly) status.textContent = "Your browser could not create the card.";
        return;
      }
      if (previewOnly) {
        const preview = document.getElementById("personality-card-preview");
        const previewUrl = URL.createObjectURL(blob);
        preview.src = previewUrl;
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const name = (result.hybrid ? "hybrid" : primary.id).replace(/[^a-z0-9-]/gi,"-");
      link.href = url;
      link.download = "north-pole-personality-" + name + ".png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      status.textContent = "Your personality card is ready.";
    }, "image/png");
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      const image = new Image();
      image.onload = function () { resolve(image); };
      image.onerror = reject;
      image.src = src;
    });
  }

  function drawCoverImage(context, image, x, y, width, height) {
    const scale = Math.max(width / image.width, height / image.height);
    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;
    context.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
  }

  function drawContainImage(context, image, x, y, width, height) {
    const sourceHeight = Math.floor(image.height * 0.68);
    const scale = Math.min(width / image.width, height / sourceHeight);
    const drawWidth = image.width * scale;
    const drawHeight = sourceHeight * scale;
    context.drawImage(
      image,
      0,
      0,
      image.width,
      sourceHeight,
      x + (width - drawWidth) / 2,
      y + (height - drawHeight) / 2,
      drawWidth,
      drawHeight
    );
  }

  function getCardIllustration(character) {
    const illustrations = {
      clara:"Characters/Clara.png",
      pixel:"Characters/Pixel.png",
      "elf-gpt":"Characters/ELF-GPT.png",
      santa:"Characters/Santa.png",
      holly:"Characters/Holly.png",
      rudolph:"Characters/Rudoloh.png"
    };
    return illustrations[character.id];
  }

  function getCardIdentity(result) {
    if (result.multitalent) return "I'm a North Pole Multitalent!";
    if (result.hybrid) {
      const secondary = result.secondary[0] || result.ranked[1];
      return "I'm " + result.primary.fullName + " and " + secondary.fullName + "!";
    }
    return "I'm " + result.primary.fullName + "!";
  }

  function getCardJobTitle(result) {
    if (result.multitalent) return "Chief Adaptability Officer";
    if (result.hybrid) {
      const secondary = result.secondary[0] || result.ranked[1];
      return result.primary.jobTitle + " · " + secondary.jobTitle;
    }
    return result.primary.jobTitle;
  }

  document.getElementById("start-personality").addEventListener("click", startQuiz);
  document.getElementById("restart-top").addEventListener("click", restartQuiz);
  previousButton.addEventListener("click", function () {
    if (state.current > 0) {
      state.current -= 1;
      renderQuestion();
    }
  });

  if (state.complete) {
    intro.style.display = "none";
    renderResult();
  } else if (state.answers.some(function (answer) { return answer !== null; })) {
    startQuiz();
  }
})();
