// ===== Language Translation Tool =====
// Uses the free MyMemory Translation API (https://mymemory.translated.net)
// No API key required.

const LANGUAGES = {
  en: "English",
  ar: "Arabic",
  bn: "Bengali",
  zh: "Chinese (Simplified)",
  nl: "Dutch",
  fr: "French",
  de: "German",
  el: "Greek",
  hi: "Hindi",
  id: "Indonesian",
  it: "Italian",
  ja: "Japanese",
  ko: "Korean",
  fa: "Persian",
  pl: "Polish",
  pt: "Portuguese",
  ru: "Russian",
  es: "Spanish",
  sw: "Swahili",
  tr: "Turkish",
  ur: "Urdu",
  vi: "Vietnamese",
};

// ----- DOM elements -----
const sourceLangEl = document.getElementById("source-lang");
const targetLangEl = document.getElementById("target-lang");
const sourceTextEl = document.getElementById("source-text");
const translatedTextEl = document.getElementById("translated-text");
const translateBtn = document.getElementById("translate-btn");
const swapBtn = document.getElementById("swap-btn");
const clearBtn = document.getElementById("clear-btn");
const copyBtn = document.getElementById("copy-btn");
const speakSourceBtn = document.getElementById("speak-source");
const speakTargetBtn = document.getElementById("speak-target");
const charCountEl = document.getElementById("char-count");
const statusEl = document.getElementById("status");
const toastEl = document.getElementById("toast");

// ----- Populate language dropdowns -----
function populateDropdowns() {
  for (const [code, name] of Object.entries(LANGUAGES)) {
    sourceLangEl.add(new Option(name, code));
    targetLangEl.add(new Option(name, code));
  }
  sourceLangEl.value = "en";
  targetLangEl.value = "es";
}

// ----- Translation via MyMemory API -----
async function translateText() {
  const text = sourceTextEl.value.trim();
  const source = sourceLangEl.value;
  const target = targetLangEl.value;

  if (!text) {
    setStatus("Please enter some text first.", "error");
    return;
  }
  if (source === target) {
    setStatus("Source and target languages are the same.", "error");
    return;
  }

  translateBtn.disabled = true;
  translateBtn.textContent = "Translating...";
  setStatus("Translating...", "loading");

  const url =
    "https://api.mymemory.translated.net/get" +
    `?q=${encodeURIComponent(text)}` +
    `&langpair=${source}|${target}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    const translated = data?.responseData?.translatedText;

    if (data.responseStatus !== 200 || !translated) {
      throw new Error(data.responseDetails || "No translation returned");
    }

    showTranslation(decodeHtmlEntities(translated));
    setStatus("");
  } catch (err) {
    console.error("Translation failed:", err);
    setStatus("Translation failed. Check your connection and try again.", "error");
  } finally {
    translateBtn.disabled = false;
    translateBtn.textContent = "Translate";
  }
}

function showTranslation(text) {
  translatedTextEl.textContent = text;
}

function getTranslation() {
  const placeholder = translatedTextEl.querySelector(".placeholder");
  return placeholder ? "" : translatedTextEl.textContent.trim();
}

// MyMemory sometimes returns HTML entities like &#39;
function decodeHtmlEntities(text) {
  const doc = new DOMParser().parseFromString(text, "text/html");
  return doc.documentElement.textContent;
}

function setStatus(message, type = "") {
  statusEl.textContent = message;
  statusEl.className = type;
}

// ----- Copy to clipboard -----
async function copyTranslation() {
  const text = getTranslation();
  if (!text) {
    setStatus("Nothing to copy yet.", "error");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast("✅ Copied to clipboard!");
  } catch {
    setStatus("Copy failed — your browser blocked clipboard access.", "error");
  }
}

// ----- Text-to-speech (Web Speech API) -----
function speak(text, langCode) {
  if (!text) {
    setStatus("Nothing to read aloud.", "error");
    return;
  }
  if (!("speechSynthesis" in window)) {
    setStatus("Text-to-speech is not supported in this browser.", "error");
    return;
  }
  window.speechSynthesis.cancel(); // stop any ongoing speech
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langCode;
  window.speechSynthesis.speak(utterance);
}

// ----- Swap languages (and text, if a translation exists) -----
function swapLanguages() {
  [sourceLangEl.value, targetLangEl.value] = [targetLangEl.value, sourceLangEl.value];

  const translation = getTranslation();
  if (translation) {
    sourceTextEl.value = translation;
    translatedTextEl.innerHTML = '<span class="placeholder">Translation will appear here...</span>';
    updateCharCount();
  }
  setStatus("");
}

function clearAll() {
  sourceTextEl.value = "";
  translatedTextEl.innerHTML = '<span class="placeholder">Translation will appear here...</span>';
  updateCharCount();
  setStatus("");
  sourceTextEl.focus();
}

function updateCharCount() {
  charCountEl.textContent = `${sourceTextEl.value.length} / 500`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2000);
}

// ----- Event listeners -----
translateBtn.addEventListener("click", translateText);
swapBtn.addEventListener("click", swapLanguages);
clearBtn.addEventListener("click", clearAll);
copyBtn.addEventListener("click", copyTranslation);
speakSourceBtn.addEventListener("click", () => speak(sourceTextEl.value.trim(), sourceLangEl.value));
speakTargetBtn.addEventListener("click", () => speak(getTranslation(), targetLangEl.value));
sourceTextEl.addEventListener("input", updateCharCount);

// Ctrl+Enter to translate
sourceTextEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.ctrlKey) {
    e.preventDefault();
    translateText();
  }
});

populateDropdowns();
