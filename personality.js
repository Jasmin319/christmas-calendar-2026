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
      characterReveal = "I'm " + primary.fullName + "!";
    }

    const mixRows = result.ranked.map(function (character) {
      return '<div class="np-mix-row"><div class="np-mix-name">' + escapeHtml(character.name) + '</div><div class="np-mix-track"><div class="np-mix-fill" style="width:' + result.percentages[character.id] + '%"></div></div><div class="np-mix-percent">' + result.percentages[character.id] + '%</div></div>';
    }).join("");

    const positiveForCard = result.ranked.filter(function (character) { return result.scores[character.id] > 0; }).slice(0,3);
    const cardText = positiveForCard.map(function (character) { return character.name + ": " + result.percentages[character.id] + "%"; }).join(" · ");
    let hybridChoice = "";
    if (result.hybrid) {
      const second = result.secondary[0] || result.ranked[1];
      hybridChoice =
        '<div class="np-hybrid-choice"><div class="np-kicker">Choose your card</div><p>Both characters tied. Which one feels more like you? You can switch up to 3 times.</p><div class="np-hybrid-options">' +
        '<button class="np-hybrid-option selected" type="button" data-character-id="' + escapeHtml(primary.id) + '">' + escapeHtml(primary.name) + '</button>' +
        '<button class="np-hybrid-option" type="button" data-character-id="' + escapeHtml(second.id) + '">' + escapeHtml(second.name) + '</button>' +
        '</div></div>';
    }

    resultSection.innerHTML =
      '<div class="np-container">' +
      '<div class="np-result-hero">' +
      '<div class="np-result-image"><img src="' + escapeHtml(primary.image) + '" alt="' + escapeHtml(primary.fullName) + ' North Pole character portrait" decoding="async"></div>' +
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
      '<div class="np-action-grid np-share-layout"><article class="np-action-card"><div class="np-kicker">Share your result</div><h2>Take the personality with you</h2><p>Download your personality card and share your result on LinkedIn.</p>' + hybridChoice + '<div class="np-card-preview"><img id="personality-card-preview" alt="Preview of your downloadable North Pole personality card" loading="lazy" decoding="async"></div><div class="np-share-row"><button class="np-button np-button-primary" id="download-card" type="button">Download my personality card</button></div></article>' +
      '<article class="np-action-card np-post-card"><div class="np-kicker">LinkedIn post</div><h2>Your personalized post</h2><label class="np-post-label" for="linkedin-post-preview">Ready to copy</label><textarea class="np-post-preview" id="linkedin-post-preview" readonly></textarea><p class="np-share-status" id="share-status" aria-live="polite"></p><div class="np-share-row np-post-share-row"><button class="np-button np-button-primary" id="copy-post" type="button">Copy my LinkedIn post</button><button class="np-button" id="share-linkedin" type="button">Share on LinkedIn</button></div></article></div>' +
      '<div class="np-action-card np-mix-summary"><div class="np-kicker">Your mix</div><h2>Three strongest matches</h2><p>' + escapeHtml(cardText) + '</p><p><a href="personality.html">Explore the quiz again →</a></p></div>' +
      '<div class="np-closing"><p>Every character brings something different to the North Pole. The magic happens when these perspectives work together.</p><p class="np-disclaimer">This personality experience is designed for entertainment and self-reflection. It is not a scientifically validated personality assessment. Your results reflect your selected answers, not a definitive classification of who you are.</p></div>' +
      '<div class="np-result-newsletter"><div class="np-kicker">Beyond Christmas</div><h2>Christmas ends. Curiosity doesn\'t.</h2><p>The North Pole may have solved its data crisis, but there are plenty of stories left to tell. Join me on Substack for more perspectives on data, decisions, AI and the wonderfully complicated humans behind them.</p><a class="np-button" href="https://datatherapywithjasmin.substack.com/?utm_source=substack&utm_medium=referral&utm_campaign=north_pole_quiz&utm_content=personality_result" target="_blank" rel="noopener">Continue the journey on Substack →</a><small>Free subscription. Unsubscribe any time.</small></div>' +
      '</div>';

    let sharePost = buildLinkedInPost(result);
    document.getElementById("linkedin-post-preview").value = sharePost;
    downloadCard(result, true);
    if (result.hybrid) {
      let hybridSwitchCount = 0;
      const maximumHybridSwitches = 3;
      const hybridCharacters = [primary, result.secondary[0] || result.ranked[1]];
      document.querySelectorAll(".np-hybrid-option").forEach(function (button) {
        button.addEventListener("click", function () {
          const selectedId = button.getAttribute("data-character-id");
          if (button.classList.contains("selected")) return;
          if (hybridSwitchCount >= maximumHybridSwitches) return;
          const selected = getCharacter(selectedId);
          const other = hybridCharacters.find(function (character) { return character.id !== selectedId; });
          if (!selected || !other) return;
          hybridSwitchCount += 1;
          result.primary = selected;
          result.secondary = [other];
          document.querySelectorAll(".np-hybrid-option").forEach(function (option) {
            option.classList.toggle("selected", option === button);
          });
          sharePost = buildLinkedInPost(result);
          document.getElementById("linkedin-post-preview").value = sharePost;
          downloadCard(result, true);
          const remaining = maximumHybridSwitches - hybridSwitchCount;
          document.getElementById("share-status").textContent = selected.name + " selected for your card and post." + (remaining > 0 ? " " + remaining + " switches remaining." : " No switches remaining.");
          if (hybridSwitchCount >= maximumHybridSwitches) {
            document.querySelectorAll(".np-hybrid-option").forEach(function (option) {
              option.disabled = true;
            });
          }
        });
      });
    }
    document.getElementById("download-card").addEventListener("click", function () { downloadCard(result); });
    document.getElementById("copy-post").addEventListener("click", function () { copyPost(sharePost); });
    document.getElementById("share-linkedin").addEventListener("click", function () {
      const quizUrl = "https://jasmin319.github.io/christmas-calendar-2026/personality.html";
      window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(quizUrl), "_blank", "noopener,noreferrer");
    });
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

  function buildLinkedInPost(result) {
    const primary = result.primary;
    if (result.multitalent) {
      return "Apparently, I'm a North Pole Multitalent.\n\nSeveral perspectives tied for the highest score, so " + primary.fullName + " was selected as my primary match and for the downloadable card.\n\nWhy choose just one North Pole personality when one situation might need a complete cast?\n\nDiscover your North Pole alter ego:\n\nhttps://jasmin319.github.io/christmas-calendar-2026/\n\n#DataTherapy #DataAnalytics";
    }
    if (result.hybrid) {
      const secondary = result.secondary[0];
      if (secondary) {
        return "Apparently, I'm a North Pole hybrid: " + primary.name + " and " + secondary.name + ".\n\nBoth perspectives tied for the highest score, so I chose " + primary.fullName + " as my primary match and for the downloadable card.\n\nWhy choose just one North Pole personality when one situation might need a complete cast?\n\nDiscover your North Pole alter ego:\n\nhttps://jasmin319.github.io/christmas-calendar-2026/\n\n#DataTherapy #DataAnalytics";
      }
    }
    const posts = {
      clara:"Apparently, I'm the Chief Why Officer of the North Pole.\n\nI connect data, people and decisions, ask uncomfortable questions and firmly believe that every dashboard should start with a \"why\".\n\nMy gingerbread consumption increases exponentially with the number of ad hoc requests.\n\nFinally, a KPI I don't want to optimize.\n\nWhat's your North Pole alter ego?\n\nhttps://jasmin319.github.io/christmas-calendar-2026/\n\n#DataTherapy #DataAnalytics",
      santa:"The results are in. I'm Santa Claus.\n\nI believe every deadline is achievable, every dashboard needs a little more Christmas spirit, and every red KPI could benefit from a more festive shade of green.\n\nMy team calls it scope creep.\nI call it Christmas magic.\n\nWhich North Pole character are you?\n\nhttps://jasmin319.github.io/christmas-calendar-2026/\n\n#DataTherapy #DataAnalytics",
      pixel:"Apparently, I'm Pixel, the North Pole's data analyst.\n\nI fix broken measures, investigate mysterious numbers and somehow become responsible for every spreadsheet containing more than three columns.\n\nThis Christmas, I'm finally taking a holiday.\n\nMy first since 2019.\n\nUnless someone finds another data discrepancy.\n\nFind your North Pole alter ego:\n\nhttps://jasmin319.github.io/christmas-calendar-2026/\n\n#DataTherapy #DataAnalytics",
      holly:"I'm Holly, the reason Christmas operations are still running.\n\nI believe in teamwork, practical solutions and our official single source of truth.\n\nI also have a secret folder of Excel exports for when that single source of truth stops telling the truth.\n\nIt's not shadow IT. It's Christmas insurance.\n\nWhich North Pole character are you?\n\nhttps://jasmin319.github.io/christmas-calendar-2026/\n\n#DataTherapy #DataAnalytics",
      rudolph:"Apparently, I'm Rudolph, Chief Reality Check Officer.\n\nMy superpower is spotting nonsense KPIs.\n\nMy coping mechanism is muttering into my scarf during management meetings.\n\nMy Christmas wish? A metric that actually measures what its name suggests.\n\nI'm not grumpy. I'm data-driven.\n\nDiscover your North Pole alter ego:\n\nhttps://jasmin319.github.io/christmas-calendar-2026/\n\n#DataTherapy #DataAnalytics",
      "elf-gpt":"I'm ELF-GPT, Chief Possibility Officer.\n\nI can analyze, automate, summarize, forecast, visualize and explain almost anything.\n\nDo I always know which of these skills to use?\n\nAbsolutely.\n\nConfidence: 100%.\nAccuracy: currently being investigated.\n\nWhich North Pole character are you?\n\nhttps://jasmin319.github.io/christmas-calendar-2026/\n\n#DataTherapy #DataAnalytics"
    };
    return posts[primary.id] || posts.clara;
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
    const primary = result.primary;
    const card = getShareableCard(primary);

    if (previewOnly) {
      const preview = document.getElementById("personality-card-preview");
      preview.src = card;
      return;
    }

    const link = document.createElement("a");
    link.href = card;
    link.download = "My North Pole Personality.png";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    link.remove();
    status.textContent = "Your personality card is ready.";
  }

  function getCardIllustration(character) {
    const illustrations = {
      clara:"assets/characters/Clara.webp",
      pixel:"assets/characters/Pixel.webp",
      "elf-gpt":"assets/characters/ELF-GPT.webp",
      santa:"assets/characters/Santa.webp",
      holly:"assets/characters/Holly.webp",
      rudolph:"assets/characters/Rudoloh.webp"
    };
    return illustrations[character.id];
  }

  function getShareableCard(primary) {
    const cards = {
      clara:"assets/personality/shareable-cards/Clara Claus.png",
      pixel:"assets/personality/shareable-cards/Pixel.png",
      "elf-gpt":"assets/personality/shareable-cards/ELF-GPT.png",
      santa:"assets/personality/shareable-cards/Santa Claus.png",
      holly:"assets/personality/shareable-cards/Holly.png",
      rudolph:"assets/personality/shareable-cards/Rudolph.png"
    };
    return cards[primary.id] || cards.clara;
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
