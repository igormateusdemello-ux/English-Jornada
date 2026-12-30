document.addEventListener("DOMContentLoaded", () => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const PER_ROUND = 15;
  const usedQuestionIndexes = { A1: new Set(), A2: new Set(), B1: new Set(), B2: new Set() };
  let currentLevel = "A1", quizQuestions = [], currentQuestion = 0, selectedAnswer = false, quizCorrect = 0, listeningIndex = 0, isReviewMode = false;
  const FLASH_KEY = "englishJornadaFlashcards";
  const CUSTOM_VOCAB_KEY = "englishJornadaCustomVocabulary";
  let flashSession = null, flashFlipped = false;
  try {
    const customItems = JSON.parse(localStorage.getItem(CUSTOM_VOCAB_KEY) || "[]");
    if (Array.isArray(customItems)) customItems.forEach(item => {
      const validId = item && (typeof item.id === "string" || (typeof item.id === "number" && Number.isFinite(item.id))) && String(item.id).trim() !== "";
      const validText = value => typeof value === "string" && value.trim().length >  0;
      if (validId && validText(item.word) && validText(item.translation) && validText(item.example) &&
          !vocabulary.some(v => String(v.id) === String(item.id))) {
        vocabulary.push({ ...item, word: item.word.trim(), translation: item.translation.trim(), example: item.example.trim(), examplePt: typeof item.examplePt === "string" ? item.examplePt.trim() : "" });
      }
    });
  } catch { /* Ignore malformed custom vocabulary and keep the built-in collection available. */ }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }
  function showToast(message) {
    const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  }
  function updateStats() {
    const data = getProgress();
    updateReviewTools();
    $("#wordsStat").textContent = data.savedWords.length;
    $("#completedStat").textContent = data.completed;
    $("#accuracyStat").textContent = data.total ? `${Math.round(data.correct / data.total * 100)}%` : "—";
    $("#progressWords").textContent = data.savedWords.length;
    $("#progressCompleted").textContent = data.completed;
    $("#progressCorrect").textContent = data.correct;
  }
  function navigate(view) {
    $$(".page-view").forEach(s => s.classList.toggle("active", s.id === `${view}View`));
    $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    syncPageLanguage(view);
    $("#sidebar").classList.remove("open"); window.scrollTo({top:0,behavior:"smooth"});
    if (view === "progress") updateStats();
    if (view === "vocabulary") renderVocabulary();
    if (view === "flashcards") updateFlashSaveStatus();
  }
  $$(".nav-item").forEach(b => b.addEventListener("click", () => navigate(b.dataset.view)));
  $$("[data-go]").forEach(b => b.addEventListener("click", () => navigate(b.dataset.go)));
  $("#mobileMenu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));


  // Settings: translate only the Home/Dashboard page without changing study content.
  const HOME_TRANSLATIONS = {
    "#pageName": "Início",
    "#dashboardView .welcome-row .eyebrow": "MOTIVAÇÃO PARA TODOS OS DIAS",
    "#dashboardView .welcome-row h1": 'Sua jornada começa <span>aqui.</span>',
    "#dashboardView .welcome-row .muted": "Pequenos passos hoje. Mais confiança amanhã.",
    "#dashboardView .hero-tag": "SUA META DIÁRIA",
    "#dashboardView .hero-copy h2": "Faça do inglês<br>parte do seu dia.",
    "#dashboardView .hero-copy p": "Aprenda algumas palavras, pratique um pouco e construa um hábito duradouro.",
    "#dashboardView .hero-copy button": "Começar a aprender →",
    "#dashboardView .section-heading .eyebrow": "SEU RESUMO",
    "#dashboardView .section-heading h2": "Resumo de aprendizagem",
    "#dashboardView .stat-card:nth-child(1) .stat-top span:first-child": "Palavras aprendidas",
    "#dashboardView .stat-card:nth-child(1) small": "Palavras na sua coleção",
    "#dashboardView .stat-card:nth-child(2) .stat-top span:first-child": "Exercícios concluídos",
    "#dashboardView .stat-card:nth-child(2) small": "Continue avançando",
    "#dashboardView .stat-card:nth-child(3) .stat-top span:first-child": "Precisão",
    "#dashboardView .stat-card:nth-child(3) small": "Seu desempenho nos exercícios",
    "#dashboardView .content-grid .panel:first-child .eyebrow": "AMPLIE SEU VOCABULÁRIO",
    "#dashboardView .content-grid .panel:first-child h2": "Palavra do dia",
    "#dashboardView .content-grid .panel:first-child .text-btn": "Explorar vocabulário →",
    "#dashboardView .content-grid .panel:last-child .eyebrow": "SEU PRÓXIMO PASSO",
    "#dashboardView .content-grid .panel:last-child h2": "Prática rápida",
    "#dashboardView .content-grid .panel:last-child > .muted": "Pratique inglês do dia a dia, vocabulário e gramática no seu nível.",
    "#dashboardView .practice-preview strong": "Desafio de gramática CEFR",
    "#dashboardView .practice-preview span": "15 questões por rodada · Escolha seu nível",
    "#dashboardView .content-grid .panel:last-child .full-btn": "Ir para a prática →"
  };
  const homeOriginal = new Map();
  Object.keys(HOME_TRANSLATIONS).forEach(selector => { const el = $(selector); if (el) homeOriginal.set(selector, el.innerHTML); });
  let homeInPortuguese = localStorage.getItem("englishJornadaHomeLanguage") === "pt-BR";
  let activitiesInPortuguese = localStorage.getItem("englishJornadaActivityLanguage") === "pt-BR";
  const tx = (english, portuguese) => activitiesInPortuguese ? portuguese : english;
  const activityText = {
    ".sidebar-label": ["LEARN", "APRENDER"],
    ".daily-tip .eyebrow": ["A LITTLE REMINDER", "UM LEMBRETE"],
    ".daily-tip p:last-child": ["Consistency beats perfection. Keep going!", "A constância vale mais que a perfeição. Continue!"],
    ".profile strong": ["English learner", "Estudante de inglês"],
    ".profile span": ["Beginner · A1", "Iniciante · A1"],
    "#vocabularyView .page-intro .eyebrow": ["WORDS THAT OPEN DOORS", "PALAVRAS QUE ABREM PORTAS"],
    "#vocabularyView .page-intro h1": ["Build your <span>vocabulary.</span>", "Amplie seu <span>vocabulário.</span>"],
    "#vocabularyView .page-intro .muted": ["Explore an expanding collection of words and expressions, with examples in English and Portuguese.", "Explore uma coleção crescente de palavras e expressões, com exemplos em inglês e português."],
    "#practiceView .page-intro .eyebrow": ["LEARN BY DOING", "APRENDA NA PRÁTICA"],
    "#practiceView .page-intro h1": ["Time to <span>practice.</span>", "Hora de <span>praticar.</span>"],
    "#practiceView .page-intro .muted": ["Choose the correct answer. Each round has 15 questions, drawn without repeating until you complete that level’s question bank.", "Escolha a resposta correta. Cada rodada tem 15 questões, sem repetição até concluir o banco daquele nível."],
    "#flashcardsView .page-intro .eyebrow": ["BUILD YOUR WORD POWER", "FORTALEÇA SEU VOCABULÁRIO"],
    "#flashcardsView .page-intro h1": ["Flash <span>cards.</span>", "Cartões de <span>memorização.</span>"],
    "#flashcardsView .page-intro .muted": ["Read the English word and example first, then reveal the Portuguese meaning and its translated example.", "Leia primeiro a palavra e o exemplo em inglês; depois revele o significado e o exemplo traduzido em português."],
    "#listeningView .page-intro .eyebrow": ["TRAIN YOUR EARS", "TREINE SEUS OUVIDOS"],
    "#listeningView .page-intro h1": ["Listen and <span>repeat.</span>", "Ouça e <span>repita.</span>"],
    "#listeningView .page-intro .muted": ["Use your browser's text-to-speech voice to hear beginner English words.", "Use a voz de leitura do navegador para ouvir palavras em inglês."],
    "#listeningView .listening-panel .eyebrow": ["PRONUNCIATION PRACTICE", "PRÁTICA DE PRONÚNCIA"],
    "#listeningView .tiny-note": ["Audio availability depends on the voices installed in your browser or operating system.", "A disponibilidade do áudio depende das vozes instaladas no navegador ou no sistema operacional."],
    "#progressView .page-intro .eyebrow": ["EVERY STEP COUNTS", "CADA PASSO CONTA"],
    "#progressView .page-intro h1": ["Your <span>progress.</span>", "Seu <span>progresso.</span>"],
    "#progressView .page-intro .muted": ["A simple overview of the work you've done in this browser.", "Um resumo do que você já realizou neste navegador."],
    "#progressView .progress-panel .eyebrow": ["YOUR LEARNING HABIT", "SEU HÁBITO DE APRENDIZAGEM"],
    "#progressView .progress-panel h2": ["Keep showing up.", "Continue praticando."],
    "#progressView .progress-panel .muted": ["Your saved progress stays in this browser using local storage. It is not synced between devices yet.", "Seu progresso fica salvo neste navegador. Ainda não há sincronização entre dispositivos."],
    "#flashcardStage .flashcard-empty h2": ["Ready to train your memory?", "Pronto para treinar sua memória?"],
    "#flashcardStage .flashcard-empty p": ["Choose a level, category and number of words, then start a session.", "Escolha um nível, uma categoria e a quantidade de palavras; depois, inicie a sessão."],
    ".footer span:last-child": ["Learn a little. Grow a lot. ✦", "Aprenda um pouco. Evolua muito. ✦"]
  };
  const activityOriginal = new Map();
  Object.entries(activityText).forEach(([selector, pair]) => { const el = $(selector); if (el) activityOriginal.set(selector, el.innerHTML); });
  const navLabels = { dashboard:["Dashboard","Início"], vocabulary:["Vocabulary","Vocabulário"], flashcards:["Flash cards","Flash cards"], practice:["Practice","Atividades"], listening:["Listening","Escuta"], progress:["My progress","Meu progresso"] };
  function syncPageLanguage(view = document.querySelector('.page-view.active')?.id.replace('View','') || 'dashboard') {
    const pageName = view === "dashboard"
      ? ((homeInPortuguese || activitiesInPortuguese) ? "Início" : "Dashboard")
      : (navLabels[view]?.[activitiesInPortuguese ? 1 : 0] || "Dashboard");
    $("#pageName").textContent = pageName;
    document.documentElement.lang = (homeInPortuguese || activitiesInPortuguese) ? "pt-BR" : "en";
  }
  function applyActivityLanguage() {
    Object.entries(activityText).forEach(([selector, pair]) => { const el=$(selector); if(el) el.innerHTML=activitiesInPortuguese?pair[1]:activityOriginal.get(selector); });
    $$(".nav-item").forEach(button => { const view=button.dataset.view; const icon=button.querySelector(".nav-icon"); const label=navLabels[view]?.[activitiesInPortuguese?1:0] || view; if(icon) button.innerHTML=`<span class="nav-icon">${icon.textContent}</span> ${label}`; });
    syncPageLanguage();
    const labelTranslations = [
      ["#wordSearch","Search a word, phrase or example...","Busque uma palavra, expressão ou exemplo..."],
      ["#vocabLevel","Filter by CEFR level","Filtrar por nível CEFR"],
      ["#categoryFilter","Filter by category","Filtrar por categoria"],
      ["#flashLevel","Level","Nível"],["#flashCategory","Category","Categoria"],["#flashQuantity","Words per session","Palavras por sessão"]
    ];
    labelTranslations.forEach(([selector,en,pt])=>{const el=$(selector);if(!el)return;if(selector==="#wordSearch"){el.placeholder=activitiesInPortuguese?pt:en;el.setAttribute("aria-label",activitiesInPortuguese?"Buscar vocabulário":"Search vocabulary");}else if(el.parentElement){const label=el.parentElement;const textNode=[...label.childNodes].find(n=>n.nodeType===Node.TEXT_NODE);if(textNode)textNode.textContent=(activitiesInPortuguese?pt:en)+" ";}});
    const options = [["#vocabLevel",[["All levels","Todos os níveis"]]],["#categoryFilter",[["All categories","Todas as categorias"]]],["#flashLevel",[["All levels","Todos os níveis"]]],["#flashCategory",[["All categories","Todas as categorias"]]]];
    options.forEach(([selector,pairs])=>pairs.forEach(([en,pt])=>{const opt=[...$(selector).options].find(o=>o.textContent===en||o.textContent===pt);if(opt)opt.textContent=activitiesInPortuguese?pt:en;}));
    const buttonLabels = {
      "#startFlashcards":["Start session ↗","Iniciar sessão ↗"], "#saveFlashProgress":["Save progress","Salvar progresso"],
      "#resumeFlashcards":["Resume saved session","Retomar sessão salva"], "#speakButton":["▶ Listen","▶ Ouvir"],
      "#nextListen":["Next word ↗","Próxima palavra ↗"], "#resetProgress":["Reset my progress","Redefinir meu progresso"]
    };
    Object.entries(buttonLabels).forEach(([selector,pair])=>{const el=$(selector);if(el)el.textContent=pair[activitiesInPortuguese?1:0];});
    const quantityLabels = [["15 words · Short","15 palavras · Curta"],["25 words · Regular","25 palavras · Regular"],["35 words · Extended","35 palavras · Estendida"],["50 words · Intensive","50 palavras · Intensiva"],["75 words · Long","75 palavras · Longa"],["All available words","Todas as palavras disponíveis"]];
    [...$("#flashQuantity").options].forEach(opt=>{const pair=quantityLabels.find(p=>p[0]===opt.textContent||p[1]===opt.textContent);if(pair)opt.textContent=pair[activitiesInPortuguese?1:0];});
    const staticLabels = [
      [".add-vocabulary-panel summary","＋ Add your own word or phrase","＋ Adicione sua própria palavra ou expressão"],
      [".custom-vocab-note","Your personal words are saved in this browser and added to search and flashcard sessions.","Suas palavras pessoais ficam salvas neste navegador e entram na busca e nas sessões de flashcards."],
      ["#reviewMistakes","Review mistakes ↻","Revisar erros ↻"]
    ];
    staticLabels.forEach(([selector,en,pt])=>{const el=$(selector);if(el){if(selector==="#reviewMistakes")updateReviewTools();else el.textContent=activitiesInPortuguese?pt:en;}});
    const formLabels = [["#customWord","English word or phrase","Palavra ou expressão em inglês"],["#customMeaning","Portuguese meaning","Significado em português"],["#customExample","Example in English","Exemplo em inglês"],["#customExamplePt","Example in Portuguese","Exemplo em português"],["#customLevel","Level","Nível"],["#customCategory","Category","Categoria"]];
    formLabels.forEach(([selector,en,pt])=>{const input=$(selector);if(input?.parentElement){const node=[...input.parentElement.childNodes].find(n=>n.nodeType===Node.TEXT_NODE);if(node)node.textContent=(activitiesInPortuguese?pt:en);}});
    const customSave=$("#customVocabForm button[type='submit']");if(customSave)customSave.textContent=tx("Save to my vocabulary ↗","Salvar no meu vocabulário ↗");
    const practiceIntro=$("#practiceView .page-intro .muted");
    if(practiceIntro)practiceIntro.textContent=tx("Choose the correct answer. Each round has 15 questions, drawn without repeating until you complete that level’s question bank.","Escolha a resposta correta. Cada rodada tem 15 questões, sem repetição até concluir o banco daquele nível.");
    const levelSpans={Beginner:"Iniciante",Elementary:"Elementar",Intermediate:"Intermediário","Upper-intermediate":"Intermediário avançado"};
    $$(".level-choice span").forEach(el=>{const en=Object.keys(levelSpans).find(k=>k===el.textContent||levelSpans[k]===el.textContent);if(en)el.textContent=activitiesInPortuguese?levelSpans[en]:en;});
    if($("#quizPanel .question-label")) $("#quizPanel .question-label").textContent=isReviewMode?tx("MISTAKE REVIEW · CHOOSE THE BEST ANSWER","REVISÃO DE ERROS · ESCOLHA A MELHOR RESPOSTA"):tx("CHOOSE THE BEST ANSWER","ESCOLHA A MELHOR RESPOSTA");
    if($("#nextQuestion")) $("#nextQuestion").textContent=currentQuestion===quizQuestions.length-1?tx("See my results ✓","Ver resultado ✓"):tx("Next question →","Próxima questão →");
    if(flashSession && $("#flashcardsView").classList.contains("active")) renderFlashcard();
    $("#toggleActivityLanguage").textContent=activitiesInPortuguese?"Show activity pages in English":"Translate activity pages to Portuguese";
    $("#activityLanguageStatus").textContent=activitiesInPortuguese?"Current: Portuguese":"Current: English";
    syncPageLanguage();
    renderVocabulary(); updateListening(); updateReviewTools();
  }
  $("#toggleActivityLanguage").addEventListener("click",()=>{ activitiesInPortuguese=!activitiesInPortuguese; localStorage.setItem("englishJornadaActivityLanguage",activitiesInPortuguese?"pt-BR":"en"); applyActivityLanguage(); $("#settingsMenu").open=false; showToast(activitiesInPortuguese ? "Páginas de atividades traduzidas para português." : "Activity pages are now in English."); });
  function applyHomeLanguage() {
    Object.entries(HOME_TRANSLATIONS).forEach(([selector, translated]) => {
      const el = $(selector); if (el) el.innerHTML = homeInPortuguese ? translated : homeOriginal.get(selector);
    });
    $("#toggleHomeLanguage").textContent = homeInPortuguese ? "Show Home in English" : "Translate Home to Portuguese";
    $("#homeLanguageStatus").textContent = homeInPortuguese ? "Current: Portuguese" : "Current: English";
    syncPageLanguage();
  }
  $("#toggleHomeLanguage").addEventListener("click", () => {
    homeInPortuguese = !homeInPortuguese;
    localStorage.setItem("englishJornadaHomeLanguage", homeInPortuguese ? "pt-BR" : "en");
    applyHomeLanguage();
    $("#settingsMenu").open = false;
    showToast(homeInPortuguese ? "Home page translated into Portuguese." : "Home page is now in English.");
  });
  applyHomeLanguage();
  applyActivityLanguage();

  const now = new Date();
  $("#todayDate").textContent = now.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});
  const day = Math.floor((now - new Date(now.getFullYear(),0,0))/86400000);
  const daily = vocabulary[day % vocabulary.length];
  $("#wordOfDay").innerHTML = `<div><h3>${escapeHtml(daily.word)}</h3><p class="translation">${escapeHtml(daily.translation)}</p><p class="example">${escapeHtml(daily.example)}</p><p class="example-translation">${escapeHtml(daily.examplePt || "")}</p></div><span class="word-category">${escapeHtml(daily.level)} · ${escapeHtml(daily.category)}</span>`;

  function renderVocabulary() {
    const search = $("#wordSearch").value.trim().toLowerCase();
    const level = $("#vocabLevel").value;
    const category = $("#categoryFilter").value;
    const saved = getProgress().savedWords;
    const items = vocabulary.filter(v => (level === "all" || v.level === level) &&
      (category === "all" || v.category === category) &&
      [v.word,v.translation,v.example,v.examplePt || ""].some(x => x.toLowerCase().includes(search)));
    $("#vocabularyGrid").innerHTML = items.length ? items.map(v => `
      <article class="vocab-card"><div class="vocab-card-top"><span class="word-category">${escapeHtml(v.level)} · ${escapeHtml(v.category)}</span><button class="save-word ${saved.includes(v.id)?"saved":""}" data-save="${v.id}">${saved.includes(v.id)?"✓ "+tx("Saved","Salvo"):"+ "+tx("Save word","Salvar palavra")}</button></div>
      <h3>${escapeHtml(v.word)}</h3><p class="translation">${escapeHtml(v.translation)}</p><p class="example">${escapeHtml(v.example)}</p><p class="example-translation">${escapeHtml(v.examplePt || "")}</p></article>`).join("") : `<div class="empty-state">${tx("No expressions found for this filter.","Nenhuma expressão encontrada para este filtro.")}</div>`;
    $$("[data-save]").forEach(b => b.addEventListener("click", () => {
      const savedNow = toggleSavedWord(Number(b.dataset.save)); b.textContent = savedNow ? "✓ "+tx("Saved","Salvo") : "+ "+tx("Save word","Salvar palavra");
      b.classList.toggle("saved",savedNow); updateStats(); showToast(savedNow ? "Saved to your collection." : "Removed from your collection.");
    }));
  }
  $("#wordSearch").addEventListener("input",renderVocabulary);
  $("#categoryFilter").addEventListener("change",renderVocabulary);
  $("#vocabLevel").addEventListener("change",renderVocabulary);
  function initCustomVocabulary() {
    const form = $("#customVocabForm");
    if (!form) return;
    form.addEventListener("submit", event => {
      event.preventDefault();
      const word = $("#customWord").value.trim();
      const meaning = $("#customMeaning").value.trim();
      const example = $("#customExample").value.trim();
      const examplePt = $("#customExamplePt").value.trim();
      if (!word || !meaning || !example || !examplePt) { showToast("Complete both examples and the meaning first."); return; }
      if (vocabulary.some(v => v.word.toLowerCase() === word.toLowerCase())) { showToast("This word or phrase is already in your library."); return; }
      const custom = { id: Date.now(), level: $("#customLevel").value, word, translation: meaning, category: $("#customCategory").value.trim() || "My vocabulary", example, examplePt, custom: true };
      const existing = JSON.parse(localStorage.getItem(CUSTOM_VOCAB_KEY) || "[]");
      existing.push(custom);
      try { localStorage.setItem(CUSTOM_VOCAB_KEY, JSON.stringify(existing)); }
      catch { showToast("Browser storage is full. Export or remove some saved data."); return; }
      vocabulary.push(custom);
      const categoryFilter = $("#categoryFilter");
      if (![...categoryFilter.options].some(o => o.value === custom.category)) { const option = document.createElement("option"); option.value = custom.category; option.textContent = custom.category; categoryFilter.appendChild(option); }
      const flashCategory = $("#flashCategory");
      if (![...flashCategory.options].some(o => o.value === custom.category)) { const option = document.createElement("option"); option.value = custom.category; option.textContent = custom.category; flashCategory.appendChild(option); }
      form.reset(); $("#customLevel").value = custom.level; $("#customCategory").value = "My vocabulary";
      renderVocabulary();
      const countLabel = $("#vocabularyCount"); if (countLabel) countLabel.textContent = `${vocabulary.length} words and expressions available · A growing library`;
      showToast("Saved to your personal vocabulary library.");
    });
  }
  initCustomVocabulary();

  function setLevel(level) {
    currentLevel = level; isReviewMode = false;
    $$(".level-choice").forEach(b => b.classList.toggle("selected",b.dataset.level === level));
    const descriptions = {
      A1:["Core phrases, basic grammar and everyday vocabulary.","Expressões essenciais, gramática básica e vocabulário do dia a dia."],
      A2:["Daily situations, past and future forms, articles and prepositions.","Situações cotidianas, passado e futuro, artigos e preposições."],
      B1:["More natural conversations, conditionals, verb patterns and phrasal verbs.","Conversas mais naturais, condicionais, padrões verbais e phrasal verbs."],
      B2:["Nuance, inversion, advanced conditionals, collocations and idiomatic language.","Nuances, inversão, condicionais avançadas, combinações de palavras e expressões idiomáticas."]
    };
    $("#levelDescription").textContent = descriptions[level][activitiesInPortuguese?1:0];
    $(".level-pill").textContent = `LEVEL ${level}`;
    startQuiz();
  }
  function startQuiz() {
    isReviewMode = false;
    const bank = exercises.filter(q => q.level === currentLevel);
    let available = bank.map((q, index) => ({ q, index })).filter(item => !usedQuestionIndexes[currentLevel].has(item.index));
    const roundSize = Math.min(PER_ROUND, bank.length);
    if (available.length < roundSize && bank.length > 0) {
      usedQuestionIndexes[currentLevel].clear();
      available = bank.map((q, index) => ({ q, index }));
      showToast("A fresh question cycle is starting so the round can be completed.");
    }
    // Fisher–Yates shuffle avoids the bias of sort(() => Math.random() - .5).
    for (let i = available.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [available[i], available[j]] = [available[j], available[i]];
    }
    const selected = available.slice(0, Math.min(PER_ROUND, available.length));
    selected.forEach(item => usedQuestionIndexes[currentLevel].add(item.index));
    quizQuestions = selected.map(item => item.q);
    currentQuestion = 0; quizCorrect = 0;
    renderQuizShell(); renderQuestion();
  }
  function renderQuizShell() {
    const levelNames = {A1:"Beginner",A2:"Elementary",B1:"Intermediate",B2:"Upper-intermediate"};
    $("#quizPanel").innerHTML = `<div class="quiz-top"><span class="pill" id="quizLevelLabel">${currentLevel} · ${levelNames[currentLevel]}</span><span id="questionCounter"></span></div>
    <div class="progress-track"><div class="progress-fill" id="quizProgress"></div></div><p class="eyebrow question-label">${isReviewMode ? tx("MISTAKE REVIEW · CHOOSE THE BEST ANSWER","REVISÃO DE ERROS · ESCOLHA A MELHOR RESPOSTA") : tx("CHOOSE THE BEST ANSWER","ESCOLHA A MELHOR RESPOSTA")}</p><h2 id="questionText"></h2><div class="answer-list" id="answerList"></div><div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div><div class="quiz-actions"><button class="secondary-btn" id="nextQuestion" disabled>Next question →</button></div>`;
    $("#nextQuestion").addEventListener("click",advanceQuestion);
  }
  function renderQuestion() {
    selectedAnswer = false; const item = quizQuestions[currentQuestion];
    $("#questionCounter").textContent = tx(`Question ${currentQuestion+1} of ${quizQuestions.length}`,`Questão ${currentQuestion+1} de ${quizQuestions.length}`);
    $("#quizProgress").style.width = `${(currentQuestion+1)/quizQuestions.length*100}%`;
    $("#questionText").textContent = item.question; $("#quizFeedback").textContent = "";
    $("#quizFeedback").className = "quiz-feedback"; $("#nextQuestion").disabled = true;
    $("#nextQuestion").textContent = currentQuestion === quizQuestions.length-1 ? tx("See my results ✓","Ver resultado ✓") : tx("Next question →","Próxima questão →");
    $("#answerList").innerHTML = item.options.map((o,i)=>`<button class="answer-option" data-answer="${escapeHtml(o)}"><span class="letter">${String.fromCharCode(65+i)}</span>${escapeHtml(o)}</button>`).join("");
    $$(".answer-option").forEach(b=>b.addEventListener("click",()=>chooseAnswer(b,item)));
  }
  function chooseAnswer(button,item) {
    if(selectedAnswer)return; selectedAnswer=true;
    const correct=button.dataset.answer===String(item.answer); if(correct){quizCorrect++; resolveWrongQuestion(item);} else { rememberWrongQuestion(item); }
    updateReviewTools();
    $$(".answer-option").forEach(b=>{b.disabled=true;if(b.dataset.answer===item.answer)b.classList.add("correct");});
    if(!correct)button.classList.add("wrong");
    $("#quizFeedback").textContent=`${correct?tx("Correct! ","Correto! "):tx("Not quite. ","Ainda não. ")}${item.explanation}`;
    $("#quizFeedback").classList.add(correct?"good":"bad"); $("#nextQuestion").disabled=false;
  }
  function advanceQuestion() {
    if(!selectedAnswer)return;
    if(currentQuestion<quizQuestions.length-1){currentQuestion++;renderQuestion();}
    else finishQuiz();
  }
  function finishQuiz() {
    recordQuizResult(quizCorrect,quizQuestions.length); const pct=Math.round(quizCorrect/quizQuestions.length*100);
    const title=pct>=90?tx("Excellent work!","Excelente trabalho!"):pct>=70?tx("Good progress!","Bom progresso!"):tx("Keep practicing!","Continue praticando!");
    $("#quizPanel").innerHTML=`<div class="listening-panel"><div class="listen-visual">✦</div><p class="eyebrow">${isReviewMode ? tx("MISTAKE REVIEW COMPLETED","REVISÃO DE ERROS CONCLUÍDA") : tx(`${currentLevel} ROUND COMPLETED`,`${currentLevel} · RODADA CONCLUÍDA`)}</p><h2>${title}</h2><p class="muted">${tx("You got","Você acertou")} <strong>${quizCorrect} ${tx("out of","de")} ${quizQuestions.length}</strong> ${tx("correct.","questões.")}</p><p class="translation">${pct}% ${tx("accuracy","de acertos")}</p><p class="muted">${isReviewMode ? tx("Correctly answered questions have been removed from your notebook.","As questões respondidas corretamente foram removidas do seu caderno.") : tx("Questions you missed have been saved in your mistake notebook.","As questões que você errou foram salvas no seu caderno de revisão.")}</p><button class="primary-btn" id="retryQuiz">${isReviewMode ? tx("Review remaining mistakes ↻","Revisar erros restantes ↻") : tx("Try another set ↻","Tentar outra rodada ↻")}</button></div>`;
    $("#retryQuiz").addEventListener("click",()=>{ if(isReviewMode) startReview(); else startQuiz(); }); updateStats();
  }
  function updateReviewTools() {
    const count = getProgress().wrongQuestions.length;
    const label = count === 1 ? tx("1 question to review","1 questão para revisar") : tx(`${count} questions to review`,`${count} questões para revisar`);
    if ($("#reviewCount")) $("#reviewCount").textContent = label;
    if ($("#reviewMistakes")) { $("#reviewMistakes").disabled = count === 0; $("#reviewMistakes").textContent = count ? tx(`Review mistakes (${count}) ↻`,`Revisar erros (${count}) ↻`) : tx("No mistakes to review ✓","Nenhum erro para revisar ✓"); }
  }
  function startReview() {
    const mistakes = getProgress().wrongQuestions;
    if (!mistakes.length) { showToast("Your mistake notebook is empty. Great work!"); updateReviewTools(); return; }
    isReviewMode = true;
    quizQuestions = [...mistakes];
    for (let i = quizQuestions.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [quizQuestions[i], quizQuestions[j]] = [quizQuestions[j], quizQuestions[i]]; }
    currentQuestion = 0; quizCorrect = 0;
    renderQuizShell(); renderQuestion();
    showToast(`Reviewing ${quizQuestions.length} saved mistake${quizQuestions.length === 1 ? "" : "s"}.`);
  }
  $("#reviewMistakes").addEventListener("click",startReview);
  updateReviewTools();
  $$(".level-choice").forEach(b=>b.addEventListener("click",()=>setLevel(b.dataset.level)));

  // Flashcards use the full vocabulary library and persist session state locally.
  function initFlashcards() {
    const categories = [...new Set(vocabulary.map(v => v.category))].sort();
    const countLabel = $("#vocabularyCount");
    if (countLabel) countLabel.textContent = `${vocabulary.length} words and expressions available · A growing library`;
    categories.forEach(category => {
      const option = document.createElement("option"); option.value = category; option.textContent = category;
      $("#flashCategory").appendChild(option);
    });
    $("#startFlashcards").addEventListener("click", startFlashSession);
    $("#saveFlashProgress").addEventListener("click", () => { persistFlashSession(); showToast("Flashcard progress saved."); updateFlashSaveStatus(); });
    $("#resumeFlashcards").addEventListener("click", resumeFlashSession);
    updateFlashSaveStatus();
  }
  function persistFlashSession() {
    if (!flashSession) return;
    flashSession.savedAt = new Date().toISOString();
    localStorage.setItem(FLASH_KEY, JSON.stringify(flashSession));
    updateFlashSaveStatus();
  }
  function updateFlashSaveStatus() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(FLASH_KEY)); } catch {}
    const status = $("#flashSaveStatus");
    const resume = $("#resumeFlashcards");
    if (saved && Array.isArray(saved.ids) && saved.ids.length) {
      status.textContent = tx(`Saved session · ${Math.min(saved.index + 1, saved.ids.length)} of ${saved.ids.length} · ${saved.known || 0} mastered`,`Sessão salva · ${Math.min(saved.index + 1, saved.ids.length)} de ${saved.ids.length} · ${saved.known || 0} dominadas`);
      resume.disabled = false;
    } else {
      status.textContent = tx("Your session progress is saved automatically in this browser.","O progresso da sessão é salvo automaticamente neste navegador.");
      resume.disabled = true;
    }
  }
  function startFlashSession() {
    const level = $("#flashLevel").value;
    const category = $("#flashCategory").value;
    const quantityValue = $("#flashQuantity").value;
    let pool = vocabulary.filter(v => (level === "all" || v.level === level) && (category === "all" || v.category === category));
    if (!pool.length) { showToast("No words match these filters."); return; }
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const quantity = quantityValue === "all" ? pool.length : Math.min(Number(quantityValue), pool.length);
    flashSession = { ids: pool.slice(0, quantity).map(v => v.id), index: 0, known: 0, needsPractice: [], level, category, quantity: quantityValue };
    flashFlipped = false; persistFlashSession(); renderFlashcard();
  }
  function resumeFlashSession() {
    try {
      const saved = JSON.parse(localStorage.getItem(FLASH_KEY));
      if (!saved || !Array.isArray(saved.ids) || !saved.ids.length) { showToast("There is no saved session yet."); return; }
      flashSession = saved; flashSession.index = Math.min(Number(saved.index) || 0, saved.ids.length - 1);
      flashFlipped = false; renderFlashcard(); showToast("Your saved session has been restored.");
    } catch { showToast("The saved session could not be read."); }
  }
  function renderFlashcard() {
    if (!flashSession) return;
    const item = vocabulary.find(v => v.id === flashSession.ids[flashSession.index]);
    if (!item) { $("#flashcardStage").innerHTML = `<div class="flashcard-empty"><h2>Session unavailable</h2><p>Start a new session to continue.</p></div>`; return; }
    const total = flashSession.ids.length;
    $("#flashcardStage").innerHTML = `
      <div class="flashcard-progress"><span>WORD ${flashSession.index + 1} / ${total}</span><span>${flashSession.known} mastered</span></div>
      <div class="flashcard" id="activeFlashcard" role="button" tabindex="0" aria-label="Flashcard. Activate to reveal the answer.">
        <div class="flashcard-face"><span class="flashcard-level">${escapeHtml(item.level)} · ${escapeHtml(item.category)}</span><span class="flashcard-hint">${flashFlipped ? tx("PORTUGUESE · MEANING & EXAMPLE","PORTUGUÊS · SIGNIFICADO E EXEMPLO") : tx("ENGLISH · WORD & EXAMPLE","INGLÊS · PALAVRA E EXEMPLO")}</span><h2>${escapeHtml(flashFlipped ? item.translation : item.word)}</h2><div class="flash-example"><strong>${flashFlipped ? tx("Example in Portuguese","Exemplo em português") : tx("Example in English","Exemplo em inglês")}</strong><p>${escapeHtml(flashFlipped ? (item.examplePt || "Tradução do exemplo indisponível.") : item.example)}</p></div><span class="flashcard-turn">${flashFlipped ? tx("↻ Show English side","↻ Mostrar lado em inglês") : tx("↻ Tap to reveal Portuguese","↻ Toque para revelar o português")}</span></div>
      </div>
      <div class="flashcard-actions"><button class="secondary-btn" id="flashPrevious" ${flashSession.index === 0 ? "disabled" : ""}>${tx("← Previous","← Anterior")}</button><button class="secondary-btn" id="flashFlip">${flashFlipped ? tx("Show word","Mostrar palavra") : tx("Reveal answer","Revelar resposta")}</button><button class="secondary-btn" id="flashNext">${tx("Next →","Próximo →")}</button></div>
      <div class="flashcard-rating"><button class="flash-again" id="flashAgain">${tx("↻ Practise again","↻ Praticar novamente")}</button><button class="flash-known" id="flashKnown">${tx("✓ I knew it","✓ Eu sabia")}</button></div>
      <p class="flashcard-note">${tx("Your position and results are saved automatically as you study.","Sua posição e seus resultados são salvos automaticamente durante o estudo.")}</p>`;
    const flip = () => { flashFlipped = !flashFlipped; renderFlashcard(); };
    $("#activeFlashcard").addEventListener("click", flip);
    $("#activeFlashcard").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    $("#flashFlip").addEventListener("click", flip);
    $("#flashPrevious").addEventListener("click", () => { flashSession.index = Math.max(0, flashSession.index - 1); flashFlipped = false; persistFlashSession(); renderFlashcard(); });
    $("#flashNext").addEventListener("click", () => moveFlashNext());
    $("#flashAgain").addEventListener("click", () => { if (!flashSession.needsPractice.includes(item.id)) flashSession.needsPractice.push(item.id); moveFlashNext(); });
    $("#flashKnown").addEventListener("click", () => { flashSession.known = (flashSession.known || 0) + 1; flashSession.needsPractice = flashSession.needsPractice.filter(id => id !== item.id); moveFlashNext(); });
  }
  function moveFlashNext() {
    if (!flashSession) return;
    if (flashSession.index < flashSession.ids.length - 1) {
      flashSession.index++; flashFlipped = false; persistFlashSession(); renderFlashcard();
    } else {
      persistFlashSession();
      $("#flashcardStage").innerHTML = `<div class="flashcard-empty"><div class="flashcard-symbol">✦</div><h2>${tx("Session completed!","Sessão concluída!")}</h2><p>${tx(`You marked ${flashSession.known} word(s) as known. ${flashSession.needsPractice.length} word(s) need another look.`,`Você marcou ${flashSession.known} palavra(s) como conhecidas. ${flashSession.needsPractice.length} palavra(s) precisam de outra revisão.`)}</p><button class="primary-btn" id="flashRepeat">${tx("Practise this set again ↻","Praticar este conjunto novamente ↻")}</button></div>`;
      $("#flashRepeat").addEventListener("click", () => { flashSession.ids = [...flashSession.ids].filter(id => flashSession.needsPractice.includes(id)); if (!flashSession.ids.length) { showToast("Excellent! You knew every word."); return; } flashSession.index = 0; flashSession.known = 0; flashSession.needsPractice = []; persistFlashSession(); renderFlashcard(); });
      showToast("Flashcard session completed. Your progress is saved.");
    }
  }

  function updateListening() {
    if (!Array.isArray(vocabulary) || vocabulary.length === 0) {
      $("#listenWord").textContent = "No vocabulary available";
      $("#listenTranslation").textContent = "Add or restore vocabulary to begin.";
      $("#listenExample").textContent = "";
      $("#listenExamplePt").textContent = "";
      return;
    }
    const item = vocabulary[((listeningIndex % vocabulary.length) + vocabulary.length) % vocabulary.length];
    $("#listenWord").textContent = item.word || "";
    $("#listenTranslation").textContent = item.translation || "";
    $("#listenExample").textContent = typeof item.example === "string" ? item.example.trim() : "";
    $("#listenExamplePt").textContent = typeof item.examplePt === "string" ? item.examplePt.replace(/<[^>]*>/g, "").trim() : "";
  }
  $("#speakButton").addEventListener("click",()=>{
    if(!("speechSynthesis" in window)){showToast("Text-to-speech is not supported in this browser.");return;}
    window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance($("#listenWord").textContent);
    utterance.lang="en-US";utterance.rate=.88;window.speechSynthesis.speak(utterance);
  });
  $("#nextListen").addEventListener("click",()=>{listeningIndex++;updateListening();});
  $("#resetProgress").addEventListener("click",()=>{
    if(confirm("Reset all saved progress? This will clear your learning statistics, saved words, and any saved flashcard session in this browser. Your custom vocabulary will be kept.")){
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(FLASH_KEY);
      flashSession = null;
      flashFlipped = false;
      updateStats(); renderVocabulary(); updateFlashSaveStatus();
      if($("#flashcardsView").classList.contains("active")) {
        $("#flashcardStage").innerHTML = `<div class="flashcard-empty"><div class="flashcard-symbol">▣</div><h2>${tx("Ready to train your memory?","Pronto para treinar sua memória?")}</h2><p>${tx("Choose a level, category and number of words, then start a session.","Escolha um nível, uma categoria e a quantidade de palavras; depois, inicie a sessão.")}</p></div>`;
      }
      showToast("Progress and saved flashcard session reset.");
    }
  });
  renderVocabulary(); updateListening(); updateStats(); initFlashcards(); setLevel("A2");
});
