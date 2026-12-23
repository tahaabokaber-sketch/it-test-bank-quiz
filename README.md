# PharmaPrep - Information Technology Test Bank

An interactive practice test for pharmacy students, built from a 100-question
Information Technology test bank (4 chapters, 4 options each, answer key included).

Live site: https://tahaabokaber-sketch.github.io/it-test-bank-quiz/

## What it does

- Start screen with a full 100-question run or a focused run per chapter (28 / 30 / 24 / 18 questions)
- One question at a time, answers lock on click and the correct key is shown instantly
- Running timer, progress bar and a live correct/answered counter
- Optional timed mode with a per-question countdown (30 / 45 / 60 / 90 seconds)
- Optional question shuffle
- Result screen: score ring, per-chapter breakdown and a review of every wrong or skipped answer
- Retake the same run, or practise only the questions you missed
- Progress, answers and past results are saved in the browser (localStorage), so a run can be resumed later
- Keyboard support: 1-4 or A-D to answer, Enter / arrow keys to move

## Content

Questions and options are reproduced word for word from the source PDF, including
its original spelling. The correct answer for each question was extracted from the
green highlight in the PDF (matched to text spans), not typed by hand.

## Build

React + Tailwind CSS, built with Vite. The deployed `index.html` is a single
self-contained file (CSS and JS inlined) so GitHub Pages can serve it with no
build step and no backend.

Prepared by Nour Karam. Site built for Taha's pharmacy study group.
