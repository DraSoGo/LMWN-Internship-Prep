# Prep Route · Internship 2027

[Open the practice site](https://drasogo.github.io/LMWN-Internship-Prep/)

Independent Thai and English study aid for the LINE MAN Wongnai CEDT Software Engineer internship. Use it **before** the assessment. No affiliation or official questions.

| Section | Mock | Practice bank |
| --- | ---: | ---: |
| Logic & Aptitude | 6 | 60 |
| Fundamentals | 10 | 128 |
| Code Reasoning | 8 | 84 |
| Product Judgement | 8 | 88 |

The invitation sets the section counts and 60-minute time limit. The 360 exercises include parameterized variants. The subtopics and one-point scoring are practice choices. No official pass mark is implied.

- English questions with Thai or English explanations, 36 lessons with interactive examples
- Mixed Python, JavaScript, C++ and pseudocode traces
- Three-day checklist, timed practice exams, saved answers, topic accuracy and retry queue
- Local browser storage only for study history. No login, camera or screen sharing. Fonts served by Google Fonts.

## Background reading

[Engineering role](https://careers.lmwn.com/junior-2027-summer-internship/1925-junior-2027-software-engineer) and a [2025 backend intern account](https://medium.com/@weerawong.v/what-its-like-to-interview-and-work-at-line-man-wongnai-60177bbe4755) provide context only.

## Local development

Run `python3 -m http.server 8000` from the repository root and open [localhost:8000](http://localhost:8000). Run tests with `node --test`. GitHub Pages serves `index.html` from the root of `main`.

## Project structure

| Path | Contents |
| --- | --- |
| `index.html` | Page entry point and script load order |
| `src/` | Navigation, practice sessions, lesson layout and answer explanations |
| `src/content/` | Question bank, lesson material and Thai translations |
| `src/visuals/` | Interactive diagrams, animation controls and code walkthroughs |
| `assets/` | Stylesheet and artwork |
| `tests/` | App tests that load scripts from the HTML entry point |
