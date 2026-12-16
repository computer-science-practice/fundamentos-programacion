---
title: 'Topic 1. From problem to program'
description: Summary of topic 1 of Programming Fundamentals for revision.
sidebar:
  label: '1. From problem to program'
  order: 1
---

## Algorithm

- [[algoritmo|Algorithm]]: ordered list of steps that solves a problem. It is precise, it can be carried out, it
  ends and it gives a result.
- [[secuencia|Sequence]]: the steps are executed one at a time, in the order in which they are written.

## The stages

The four [[fases-de-la-programacion|stages of programming]]. If a test fails, you go back to the stage where the
mistake is.

1. Specify. The [[especificacion|specification]] states the input, the output and the conditions: what is
   wanted, not how.
2. Design the algorithm, with a drawing or in [[pseudocodigo|pseudocode]].
3. Write the program in a [[lenguaje-de-programacion|programming language]].
4. Test with [[caso-de-prueba|test cases]]: data and a result worked out beforehand. The limits too.

## Flowchart

In a [[diagrama-de-flujo|flowchart]], each shape is a step:

| Shape | What it is |
|---|---|
| Oval | Start or end |
| Parallelogram | Input or output |
| Rectangle | Action |
| Diamond | Question, with one arrow for "yes" and another for "no" |

An arrow that goes back up repeats steps.

## Pseudocode and C

| | Pseudocode | C |
|---|---|---|
| Libraries | Not needed | `#include <stdio.h>` |
| Starts | `algorithm name` | `int main(void) {` |
| Writes a text | `writeString("Hello.\n");` | `printf("Hello.\n");` |
| [[comentario\|Comment]] | `{ … }` | `/* … */` or `// …` |
| Ends | `end algorithm` | `return 0;` and `}` |

- Every instruction ends in `;`. In C, `#include <stdio.h>` and `int main(void)` do not have one (see the
  [[programa-en-c|structure of a C program]]).
- When [[escribir-texto|writing a text]], neither the space nor the line break is added for you.
- [[secuencia-de-escape|Escape sequences]]: `\n` line break, `\t` tab, `\"` quotation mark, `\\` backslash.
- In `printf`, the percentage sign is written `%%`.

## Compiling

- To [[compilacion|compile]] is to translate the source code into instructions for the processor: preprocess,
  compile and link. The result is an executable.
- An interpreter executes the program without creating an executable.
- If the code changes, you have to compile again.

## Errors

The three [[tipos-de-error|types of error]]:

| Type | What happens |
|---|---|
| Compilation | It never runs |
| Runtime | It fails while running and is usually interrupted |
| Logic | It finishes, but the result is wrong |

- Compiling does not mean being correct: the compiler does not see logic errors.
- With several messages, start with the first. The mistake may be on the line before the one it gives.
