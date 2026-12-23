# PharmaPrep — source project

This folder is the editable Vite + React + Tailwind project behind the site that GitHub Pages serves
from the repository root (`index.html`).

## Run it

```bash
npm install
npm run dev          # local dev server
npm run build:single # rebuild the single self-contained index.html
```

`npm run build:single` writes `dist-single/index.html`: one file with the CSS and JS inlined, which is
what gets committed to the repository root for GitHub Pages. Copy it to the root after a build:

```bash
npm run build:single && cp dist-single/index.html ../index.html
```

## Add or edit questions

Everything the app shows comes from two files:

- `src/data/questions.json` — the questions. Each entry has `n` (number), `chapter` (1-4), `text`,
  `options` (four objects with `key` A-D, `text`, and `correct: true` on exactly one), and `correct`
  (the letter of the right answer). Keep the text exactly as written in the source PDF.
- `src/data/explanations.json` — the short "why" shown under each answer, keyed by question number.

Subscripts and superscripts use the markers `~2~` (sub) and `^2^` (sup), so `(10101)~2~` renders as
(10101)₂.

Chapters are listed in `src/data/questions.json` under `chapters`, with the question range each one covers.

## Layout

- `src/App.jsx` — screens, run state, exam clock, mastery updates, compare links
- `src/lib/data.js` — question bank helpers
- `src/lib/i18n.js` — English and Arabic interface strings (questions stay in English)
- `src/lib/storage.js` — localStorage: session, history, mastery, settings
- `src/components/` — StartScreen, QuizScreen, ExamScreen, ResultScreen, ResultCard, AnswerKey, CompareScreen
- `public/` in the root of this project holds the PWA files (service worker, manifest, icons); they are
  copied into the build output.
