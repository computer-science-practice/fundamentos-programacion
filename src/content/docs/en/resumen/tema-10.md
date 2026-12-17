---
title: 'Topic 10. Pointers'
description: Summary of topic 10 of Programming Fundamentals for revision.
sidebar:
  label: '10. Pointers'
  order: 10
---

## The basics

| | Pseudocode | C |
|---|---|---|
| [[puntero\|Declare]] | `p: pointer to integer;` | `int *p;` |
| [[direccion-de-memoria\|Address of `n`]] | `address(n)` | `&n` |
| [[contenido-de-un-puntero\|What is in `p`]] | `p^` | `*p` |
| [[puntero-nulo\|Points to nothing]] | `null` | `NULL` |
| [[puntero-a-estructura\|Field]] | `p^.field` | `p->field` |

- `p = q;` moves the arrow; `*p = *q;` copies the value. With [[dos-punteros-un-dato|two to the same data]], what one changes the other sees.
- [[puntero-no-valido|Invalid]]: without a value, or to a variable that no longer exists. C does not always detect it.

## Parameters

| | Pseudocode | C | In the C call |
|---|---|---|---|
| Input | `a: integer` | `int a` | `f(x)` |
| [[parametros-de-salida\|Output]] | `out a: integer` | `int *a` | `f(&x)` |
| Input and output | `inout a: integer` | `int *a` | `f(&x)` |
| [[puntero-constante\|Large, read only]] | `t: tTable` | `const tTable *t` | `f(&t)` |

[[paso-por-referencia|Pass by reference]]: pointer in the header, `*` inside and `&` in the call. All three.

## With arrays

- [[punteros-y-vectores|The name of an array]] is the address of its first box.
- `v[i]` is `*(v + i)`, and `&v[i]` is `v + i`.
- `*p + 1` is the value plus 1; `*(p + 1)`, the next box.

## Common mistakes

- `int *p, q;`: `q` is not a pointer.
- `*p = 3;` without having given `p` an address.
- Calling `swap(x, y)` without `&`.
- `p.field` with a pointer.
- Returning `&local`.
