---
title: 'Topic 12. Searching and sorting'
description: Summary of topic 12 of Programming Fundamentals for revision.
sidebar:
  label: '12. Searching and sorting'
  order: 12
---

## Searching

| | [[busqueda-lineal\|Linear]] | [[busqueda-binaria\|Binary]] |
|---|---|---|
| How | One by one | Look at the middle and discard half the zone |
| Needs | Nothing | The array to be [[vector-ordenado\|sorted]] |
| With 1000 items | Up to 1000 comparisons | Up to 10 |

In the binary one: it goes on while `low <= high`, and the middle is removed with `m + 1` or `m - 1`.

## Sorting

| Method | Idea | [[parte-ordenada\|Sorted part]] | [[ordenacion-estable\|Stable]] |
|---|---|---|---|
| [[ordenacion-por-seleccion\|Selection]] | The smallest of the rest, to its place | In front, final | No |
| [[ordenacion-por-insercion\|Insertion]] | Put each one among the earlier ones | In front, not final | Yes |
| [[ordenacion-por-burbuja\|Bubble]] | Swap neighbours in the wrong order | Behind, final | Yes |

All three turn 29 10 14 37 13 into 10 13 14 29 37. First pass:

- Selection: 10 29 14 37 13.
- Insertion: 10 29 14 37 13.
- Bubble: 10 14 29 13 37.

## Also

- [[criterio-de-orden|Sort order]]: a Boolean function that says which goes first. Whole structures are moved.
- [[mezclar-vectores-ordenados|Merging]]: take the smaller of the two first items; when one runs out, copy the rest of the other.

## Common mistakes

- Binary search in an unsorted array.
- `low = m` instead of `low = m + 1`.
- Looking at `v[j]` before `j >= 0`.
- In bubble sort, getting to compare `v[n - 1]` with `v[n]`.
- Saying it is not there inside the loop.
