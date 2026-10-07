FIREFIGHTER STUDY COACH
Clean build — October 2026

UPLOADING

Upload these six files to the root of your GitHub repository:

  index.html
  styles.css
  app.js
  question-bank.js
  manifest.webmanifest
  sw.js

This README does not need to be uploaded, but it does no harm if it is.

If you deleted everything first, the root should contain nothing else. There
should be no question-bank-v27.js, v28, v30, v33 or v34 — the question bank is
now just question-bank.js and will keep that name from here on.

Cloudflare Pages redeploys on its own once the commit lands, usually in under a
minute.

AFTER IT DEPLOYS

On your phone, open the Listen tab and scroll to the App section at the bottom.
Tap "Check for update", then confirm Version reads 34.0. That button clears the
offline cache, which is what makes an already-open copy pick up new files.


WHAT IS IN THE APP

Five tabs across the bottom:

  Listen   Spoken study guide, one section at a time, with play/pause and
           speed control. Voice settings are in a drawer below the transcript.
  Notes    High-yield notes per chapter, with an exam tip on each card.
  Quiz     Multiple choice. Round length 10, 25, 50 or All. Shows the correct
           answer and an explanation after every question.
  Cards    Flashcards. Tap to flip, mark Got it or Need work.
  Review   Every question you have missed, with a "Quiz me on these" button.
           Scoped to the current chapter, with an All chapters switch.

Chapters are picked from the red header or the row under each page title.
It opens as a bottom sheet with a search box.

Progress is saved on each device: best score, missed questions, theme, voice,
and an unfinished quiz round. An unfinished round is dropped automatically when
the question bank changes, so you never resume a round built from old questions.


QUESTION COUNTS

  Chapters 1-7     32 to 44 questions each   (original hand-written set)
  Chapters 8-36    24 to 33 questions each   (written October 2026)
  EMS              26 questions              (written October 2026)
  Total            1,130 questions

Every question in the app is hand-written. The auto-generated questions that
asked which outline heading a fragment was filed under have been removed
entirely.


WHAT WAS CHECKED

Run against all 1,130 questions:

  - every question has exactly four distinct choices
  - every question has a correct answer and an explanation
  - no question repeats its stem within a chapter
  - no correct answer appears inside its own question text
  - every explanation matches its correct answer
  - for chapters 8-36 and EMS, every correct answer traces back to the
    source text of that chapter

All of these passed.


KNOWN LIMITATION

On roughly half the questions written in October 2026, the correct answer is
the longest of the four choices. Someone who always guessed the longest option
would score better than chance. This does not make any answer wrong, but it is
a pattern worth knowing about if you are using practice scores to judge
readiness.
