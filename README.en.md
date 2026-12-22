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

1. [From problem to program](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-1/)
2. [Variables and data types](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-2/)
3. [Expressions](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-3/)
4. [Conditionals](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-4/)
5. [Loops](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-5/)

**Organizing code and data**

6. [Functions](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-6/)
7. [Arrays and matrices](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-7/)
8. [Strings](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-8/)
9. [Structures and tables](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-9/)

**Memory**

10. [Pointers](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-10/)
11. [Dynamic memory](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-11/)

**Algorithms and data structures**

12. [Searching and sorting](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-12/)
13. [Recursion](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-13/)
14. [Stacks and queues](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-14/)
15. [Lists](https://computer-science-practice.github.io/fundamentos-programacion/en/temario/tema-15/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one per YAML file, in a folder per topic)
src/programs/            ← programs on the pages, which can be edited and run
test/                    ← tests: every program is compared with a C compiler
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer, formulas, pseudocode and C interpreter (with its
figures and exercise types) and deployment come from the shared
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
