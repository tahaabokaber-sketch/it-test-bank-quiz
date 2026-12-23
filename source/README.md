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

`public/` holds the PWA files (service worker, manifest, icons). They are copied into `dist-single/`
too, so after a build copy `dist-single/sw.js` to the repository root as well. **Bump the cache name in
`public/sw.js` (`pharmaprep-vN`) with every deploy**, otherwise returning visitors keep the old version.

## Add or edit questions

Everything the app shows comes from three files:

- `src/data/questions.json` — the questions. Each entry has `n` (number), `chapter` (1-4), `text`,
  `options` (four objects with `key` A-D, `text`, and `correct: true` on exactly one), and `correct`
  (the letter of the right answer). Keep the text exactly as written in the source PDF.
- `src/data/explanations.json` — the short English "why" shown under each answer, keyed by question number.
- `src/data/explanations.ar.json` — the same explanations in Arabic, same keys. The Arabic one is shown
  when the interface is in Arabic; the question and options always stay in English.

If you add a question, add its number to both explanation files (or it simply shows no explanation).

Subscripts and superscripts use the markers `~2~` (sub) and `^2^` (sup), so `(10101)~2~` renders as
(10101)₂.

Chapters are listed in `src/data/questions.json` under `chapters`, with the question range each one covers.

## Screens and features

- Start screen: settings, exam simulation, mastery panel with per-chapter bars and due reviews, chapter
  cards, and the extra practice tools (speed drill, weak-spots sheet, keyword search).
- Practice run: one question at a time, instant feedback, explanation, per-question timer.
- Speed drill: 10 questions, 6 minutes, live ahead/behind pace against the 36-seconds-per-question target.
- Exam simulation: all 100 questions, one 60-minute clock, no feedback until submit.
- Result screen: score ring, per-chapter split, review tabs, result card image, compare link, notes.
- Weak spots: the questions missed most, with explanation and your note, printable / save as PDF.
- Search: keyword search across question text, options and both explanations, results open the question.
- Answer key: every question with the key and explanation, printable.
- Arabic interface toggle (RTL) — interface strings only; questions and options stay English.
- Offline / installable: service worker plus manifest.

## Layout

- `src/App.jsx` — screens, run state, exam and drill clocks, mastery updates, notes, compare links
- `src/lib/data.js` — question bank helpers, explanation picker, keyword search
- `src/lib/i18n.js` — English and Arabic interface strings (questions stay in English)
- `src/lib/storage.js` — localStorage: session, history, mastery, notes, settings
- `src/components/` — StartScreen, QuizScreen, ExamScreen, ResultScreen, ResultCard, AnswerKey,
  CompareScreen, WeakSpots, SearchScreen, QuestionDetail, NoteField, Credit, WhatsAppLink

## Contact link

The WhatsApp link points at Taha's number, defined once in `src/components/WhatsAppLink.jsx`
(`WHATSAPP_NUMBER = '201274839375'`, international format, no plus). Change it there and it updates in
the header, the footer on every screen, and the result screen.
