# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Gen Z and younger learners in India (decided 2026-11-28): mainly college students (B.Tech, BCA and similar) preparing for placements and coding interviews, and school students meeting DSA early. Many are first-time programmers. Many study on a phone, some on a laptop, often with patchy internet. They read English, and many think and talk in Hinglish.

## Product Purpose

"DSA with C++ for Beginners" is a book (PDF and DOCX, English and Hinglish editions) plus an interactive website built from the same source files. A learner reads a concept, sees it run, predicts outputs, fills dry-run tables, and solves a graded practice ladder that a judge checks in the browser. Success means a beginner can solve easy and medium array problems on their own, explain their approach, and debug their own compile and runtime errors.

## Positioning

Each feature answers a named beginner pain point (34 are catalogued in the plan): cryptic g++ errors are translated into plain English and Hinglish; Big-O is shown as a live race between algorithms, not a formula; practice hints come in three levels (nudge, approach, code) so learners do not jump to the solution; every concept opens with an Indian everyday example (train seats, a dictionary, a ticket queue). The book and site share one source, so code in the book is the same code that runs on the site, and every example is compiled and tested before release.

## Operating Context

- Learners alternate between the book and the site. Widgets in the site appear in the book as "interactive version on the website" notes.
- Code runs remotely on Compiler Explorer (godbolt.org, gcc 15.3, C++17). It needs internet; the book and downloads cover offline use.
- Progress lives in the learner's browser (localStorage). There are no accounts.

## Capabilities and Constraints

- Milestone 1: chapters 1 (C++ basics) and 2 (arrays and Big-O), Appendix A (setup), Appendix B (hints). Chapters 3 to 14 are outlined only.
- Site features: watch any book program run line by line (real gdb traces in content/traces, regenerate with npm run trace), chapter story intros, scroll-driven concept scenes, XP, daily streak and celebrations (browser only). Milestone 1 also has: chapter reader, code runner with predict-the-output, g++ error translator, array visualizer, Big-O race, dry-run table exercise, practice judge with hidden tests and three-level hints, pattern cards, roadmap, progress page, English/Hinglish switch.
- Stack: React + Vite (already scaffolded in `site/`). Content source: `book/*.md`, `code/**/*.cpp`, `content/practice/*.json`.
- Open decision: pricing and distribution. The site must not show prices, payment, or "buy" prompts until this is decided.

## Brand Commitments

- Name: "DSA with C++ for Beginners" (working title, kept by the user).
- Voice: friendly but clear (chosen 2026-11-28): warm, short sentences, everyday examples, no internet slang; safe for schools, parents and teachers. Hinglish reads like a senior explaining to a junior, not machine translation.
- The printed book (PDF/DOCX) has its own print styling: Source Serif 4 / Georgia and JetBrains Mono / Consolas, ligatures off. The website uses the Indian-textbook world chosen by the user on 2026-11-28 (see DESIGN.md); the two share content, not visual styling.

## Evidence on Hand

- Real content: two full chapters and two appendices in English and Hinglish (`book/`), 11 tested C++ examples (`code/ch01`, `code/ch02`), 9 practice problems with 48 tests (`content/practice/`).
- No testimonials, learner counts, reviews, or institution endorsements exist. Do not invent any.

## Product Principles

1. Every feature must name the beginner problem it solves.
2. Guess before you see: predict outputs, fill tables, take hints one level at a time.
3. One source of truth: the book and site never disagree.
4. Respect the learner's language: English and Hinglish are equal citizens.
5. Works on a cheap phone on a slow connection.

## Accessibility & Inclusion

Mobile-first at 360px width. Readable on low-end Android phones. Interactive widgets must work by keyboard and touch, and must not rely on colour alone (correct/incorrect also shown in text). Respect reduced-motion settings in visualizers.
