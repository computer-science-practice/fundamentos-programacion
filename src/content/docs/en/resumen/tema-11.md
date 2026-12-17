---
title: 'Topic 11. Dynamic memory'
description: Summary of topic 11 of Programming Fundamentals for revision.
sidebar:
  label: '11. Dynamic memory'
  order: 11
---

## Asking and giving back

| To | Pseudocode | C (`stdlib.h`) |
|---|---|---|
| [[reservar-memoria\|Reserve one]] | `alloc(p);` | `p = malloc(sizeof(int));` |
| [[vector-dinamico\|Reserve `n`]] | `alloc(v, n);` | `v = malloc(n * sizeof(int));` |
| [[comprobar-la-reserva\|Check]] | Not needed | `if (v == NULL) { … }` |
| [[cambiar-el-tamano\|Resize]] | Reserve another, copy and free | `bigger = realloc(v, bytes);` |
| [[liberar-memoria\|Free]] | `free(v);` | `free(v);` |

- [[memoria-dinamica|Dynamic memory]]: the size is decided when running and it lasts until it is freed.
- [[tamano-en-bytes|`sizeof`]] gives what a type takes up. It does not say how many boxes a dynamic array has.
- What is reserved does not start at 0.

## Rules

- One `free` for each `malloc`, with the address it gave.
- `realloc` into another variable: if it gives `NULL`, the old block is still there.
- [[estructuras-dinamicas|Structures]]: what is inside is freed first.
- [[quien-libera|Who frees]]: it is decided and written in the comment.

## The four mistakes

| | What happens |
|---|---|
| [[fuga-de-memoria\|Leak]] | The address is lost without freeing |
| [[usar-tras-liberar\|Use after free]] | The memory is no longer yours |
| Freeing twice | Memory management is damaged |
| Asking for too few bytes | `malloc(n)` instead of `malloc(n * sizeof(int))` |
