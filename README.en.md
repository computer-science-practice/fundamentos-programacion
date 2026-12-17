# Programming Fundamentals

The Programming Fundamentals subject of **Computer Science Practice**, a project with study material for
the Computer Engineering degree. It teaches programming from scratch: each algorithm comes first in
pseudocode and next to it in C. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/fundamentos-programacion/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, statements, methods… |
| Summary | A condensed version of each topic, for revision, and a quick reference for pseudocode and C. |
| Exercises | Interactive practice with hints and explanations, and one exam per topic. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Videos, open books, external tools and courses. |
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Fifteen topics in four blocks:

**First programs**

1. From problem to program
2. Variables and data types
3. Expressions
4. Conditionals
5. Loops

**Organizing code and data**

6. Functions
7. Arrays and matrices
8. Strings
9. Structures and tables

**Memory**

10. Pointers
11. Dynamic memory

**Algorithms and data structures**

12. Searching and sorting
13. Recursion
14. Stacks and queues
15. Lists

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one per YAML file, in a folder per topic)
src/exercises/           ← exercise types with programs: "What does it show?", gap filling, fixing and writing
src/figures/             ← flowcharts, side-by-side code, trace tables and memory drawings
src/language/            ← pseudocode and C interpreter, with its messages in src/content/i18n/
src/programs/            ← programs on the pages, which can be edited and run
test/                    ← tests: the interpreter is compared with a C compiler
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer, formulas and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
