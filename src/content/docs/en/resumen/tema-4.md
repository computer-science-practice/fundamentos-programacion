---
title: 'Topic 4. Conditionals'
description: Summary of topic 4 of Programming Fundamentals for revision.
sidebar:
  label: '4. Conditionals'
  order: 4
---

## How they are written

| | Pseudocode | C |
|---|---|---|
| [[condicional\|Conditional]] | `if c then … end if` | `if (c) { … }` |
| [[condicional-doble\|With two paths]] | `if c then … else … end if` | `if (c) { … } else { … }` |
| [[elegir-entre-varios\|With several]] | Another `if` inside the `else` | `if (c) { … } else if (d) { … } else { … }` |
| [[switch\|By an exact value]] | With `if` | `switch (x) { case 1: … break; default: … }` |

## How they work

- With `else`, exactly one of the two paths is always taken.
- In a chain of `else if`s, the first one that holds is carried out and the rest are skipped. The order matters: the most specific goes first.
- Several `if`s in a row are all checked.
- In [[condicionales-anidados|nested ones]], the inner one is only checked if the program reaches it. In C, an `else` belongs to the nearest `if`.
- `switch` jumps to the matching case and carries on until a `break`. Only integers, characters and enumerations.
- A [[bloque|block]] goes between braces in C. Without them only one statement is in, whatever the indentation says.

## Checking

- Test the [[valor-limite|boundary values]]: for "under 18", 17 and 18.
- "Up to" is `<=`, "less than" is `<`, "at least" is `>=`, "more than" is `>`.
- [[validar-datos|Validate]] the data before using them.

## Common mistakes

- `if (a > b);` with a semicolon: the conditional is left empty.
- `if (a = 5)`: it assigns, it does not compare.
- Two statements without braces.
- Forgetting a `break`.
- Putting the broader condition first.
