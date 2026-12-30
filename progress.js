// Progress is stored locally in this browser, not on a server.
const STORAGE_KEY = "englishJornadaProgress";
function getProgress() {
  const empty = {savedWords: [], completed: 0, correct: 0, total: 0, level:"A1", wrongQuestions: []};
  try { const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)); return stored ? {...empty, ...stored} : empty; }
  catch { return empty; }
}
function saveProgress(progress) { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
function recordQuizResult(correct, total) {
  const progress = getProgress();
  progress.completed += 1; progress.correct += correct; progress.total += total;
  saveProgress(progress);
}
function toggleSavedWord(id) {
  const progress = getProgress(); const index = progress.savedWords.indexOf(id);
  if (index >= 0) progress.savedWords.splice(index, 1); else progress.savedWords.push(id);
  saveProgress(progress); return progress.savedWords.includes(id);
}

// Store missed questions by level and prompt, so the same mistake is listed only once.
function rememberWrongQuestion(question) {
  const progress = getProgress();
  const key = `${question.level}::${question.question}`;
  if (!progress.wrongQuestions.some(item => `${item.level}::${item.question}` === key)) {
    progress.wrongQuestions.push(question);
    saveProgress(progress);
  }
}
function resolveWrongQuestion(question) {
  const progress = getProgress();
  const key = `${question.level}::${question.question}`;
  progress.wrongQuestions = progress.wrongQuestions.filter(item => `${item.level}::${item.question}` !== key);
  saveProgress(progress);
}
