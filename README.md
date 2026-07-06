# 🌐 Language Translation Tool — CodeAlpha Internship

A clean, responsive web app that translates text between 20+ languages in real time.

## Features

- ✅ Enter text and select **source & target languages** from dropdowns
- ✅ Translation powered by the **MyMemory Translation API** (free, no API key needed)
- ✅ Translated text displayed clearly in a dedicated output panel
- ✅ **Copy button** — copies the translation to the clipboard with a toast confirmation
- ✅ **Text-to-speech** — listen to both the source text and the translation (Web Speech API)
- ✅ Language **swap** button, character counter, clear button, and `Ctrl+Enter` shortcut
- ✅ Fully responsive — works on desktop and mobile

## Tech Stack

| Layer | Technology |
|-------|------------|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox) |
| Logic | Vanilla JavaScript (ES6+, `fetch`, async/await) |
| Translation | [MyMemory API](https://mymemory.translated.net/doc/spec.php) |
| Speech | Web Speech API (`speechSynthesis`) |

## How to Run

1. Download or clone this folder.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox).
3. Type text, pick your languages, and hit **Translate**.

> No build step, no dependencies, no API key required.

## How It Works

1. The user's text and language pair are URL-encoded and sent to
   `https://api.mymemory.translated.net/get?q=<text>&langpair=<src>|<tgt>`.
2. The JSON response's `responseData.translatedText` field is decoded and rendered
   in the output panel.
3. Errors (network failure, empty input, same language pair) are surfaced in a
   status line under the output panel.
