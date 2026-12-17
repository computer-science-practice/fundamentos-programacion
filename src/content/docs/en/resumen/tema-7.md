---
title: 'Topic 7. Arrays and matrices'
description: Summary of topic 7 of Programming Fundamentals for revision.
sidebar:
  label: '7. Arrays and matrices'
  order: 7
---

## Arrays

| | Pseudocode | C |
|---|---|---|
| [[declarar-un-vector\|Declare]] | `v: vector [5] of integer;` | `int v[5];` |
| With values | None | `int v[5] = {3, 8};`, and the rest at 0 |
| [[indice\|First and last]] | `v[1]` and `v[5]` | `v[0]` and `v[4]` |
| [[recorrer-un-vector\|Traverse]] | `for i := 1 to n do` | `for (i = 0; i < n; i++)` |
| [[vector-como-parametro\|Parameter]] | `v: vector of integer`, with `inout` if it changes | `int v[]`, with `const` if it does not change |

- [[vector|All the boxes]] are of the same type, and the size is fixed.
- [[fuera-de-rango|Out of range]]: C does not warn you. With 5 boxes there is no `v[5]`.
- A C function receives the **original** array, and must also be told how many boxes it has.
- [[copiar-y-comparar-vectores|Copying and comparing]]: box by box, with a loop.

## Recipes in C

- [[buscar-el-mayor|The largest]]: `pos = 0;` and, from `i = 1`, `if (v[i] > v[pos]) { pos = i; }`.
- [[vector-de-contadores|Counting]]: `count[item - first]++;`, with everything at 0 at the start.
- [[capacidad-y-ocupacion|Adding]]: if `n < MAX`, `v[n] = item; n++;`. Traverse up to `n`.
- [[desplazar-elementos|Removing]]: `for (i = pos; i < n - 1; i++) { v[i] = v[i + 1]; }` and `n--`.
- Making room: `for (i = n; i > pos; i--) { v[i] = v[i - 1]; }`. From the end.

## Matrices

- [[matriz|Declaring and using]]: `int m[2][3];` and `m[row][column]`. In pseudocode, `vector [2, 3]` and `m[row, column]`.
- [[recorrer-una-matriz|Traversing]]: the outer loop fixes the row and the inner one goes through the columns. The other way round, by columns.
- The accumulator of each row is set to 0 between the two loops.
- Diagonal: `m[i][i]`.

## Common mistakes

- `i <= n` in C.
- Counting on an array starting at 0 without saying so.
- Confusing `v[i + 1]` with `v[i] + 1`.
- Passing `v[n]` or `v[]` instead of `v`.
- `m[i, j]` in C.
