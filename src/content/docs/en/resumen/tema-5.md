---
title: 'Topic 5. Loops'
description: Summary of topic 5 of Programming Fundamentals for revision.
sidebar:
  label: '5. Loops'
  order: 5
---

## The three loops

| | Pseudocode | C | Used |
|---|---|---|---|
| [[bucle-while\|while]] | `while c do … end while` | `while (c) { … }` | If there may be no iterations |
| [[bucle-do-while\|do-while]] | None | `do { … } while (c);` | If there is at least one |
| [[bucle-for\|for]] | `for i := a to b do … end for` | `for (i = a; i <= b; i++) { … }` | If the number is known |

- The condition is checked at the start of each iteration, once more than the number of iterations. In `do-while`, at the end.
- From `a` to `b`, both included, there are `b - a + 1` iterations. `for (i = 0; i < n; i++)` gives `n`.
- The `for` of C: start; condition before each iteration; step at the end of it. In pseudocode, `step` changes the step.

## Ways to use them

- [[contador-y-acumulador|Counter and accumulator]]: initial value **before** the loop, 0 for adding and 1 for multiplying.
- [[centinela|Sentinel]]: read before the loop and at the end of each iteration.
- [[variable-bandera|Flag]]: a Boolean that changes once and does not go back.
- [[bucles-anidados|Nested]]: the inner one goes through all its iterations for each one of the outer one. With fixed limits, they multiply.
- [[break-y-continue|`break` and `continue`]]: leave the loop, or move on to the next iteration. Only in C and only in the innermost one.

## Making it end

A loop [[bucle-infinito|never ends]] if nothing changes what is checked. Always ask: what is it at the start, what changes it, and is it sure to reach the end?

## Common mistakes

- One iteration too many or too few: `<` for `<=`.
- `for (…);` or `while (…);` with a semicolon.
- Setting the initial value inside the loop.
- Counting the sentinel.
- The same variable in two nested loops.
