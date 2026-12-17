---
title: 'Topic 9. Structures and tables'
description: Summary of topic 9 of Programming Fundamentals for revision.
sidebar:
  label: '9. Structures and tables'
  order: 9
---

## Structures

| | Pseudocode | C |
|---|---|---|
| [[definir-una-estructura\|Describe]] | `tTime = record h: integer; m: integer; end record` | `typedef struct { int h; int m; } tTime;` |
| Declare | `t: tTime;` | `tTime t;` |
| With values | None | `tTime t = {9, 30};` |
| [[campo\|Use a field]] | `t.h := 9;` | `t.h = 9;` |
| [[copiar-y-comparar-estructuras\|Copy]] | `b := a;` | `b = a;` |
| Compare | Field by field | Field by field |

- [[estructura|Structure]]: different data that belong together, chosen by name. Array: data of the same kind, chosen by position.
- [[estructuras-y-funciones|In functions]]: a copy arrives. A whole one can be returned, which is how you return several pieces of data.
- [[estructuras-anidadas|Nested]]: from the outside in, `c.when.month`, `c.prices[0]`.
- [[vector-de-estructuras|In an array]]: box and then field, `v[i].price`.

## Tables in C

- [[tabla|Table]]: `typedef struct { tProduct v[MAX]; int n; } tTable;`. It starts with `t.n = 0;`.
- [[insertar-en-una-tabla|Adding]]: if `t.n < MAX`, `t.v[t.n] = p; t.n++;`.
- [[buscar-en-una-tabla|Searching]]: it returns the position, or −1 if it is not there. Check it before using it.
- [[filtrar-una-tabla|Filtering]]: another table with its own count, which only advances on storing.

## Common mistakes

- Forgetting the `;` of `} tTime;`.
- `tTime.h = 9;`: a type stores nothing.
- `p.name = "ficus";` in C.
- `v.price[i]` instead of `v[i].price`.
- Not setting the count to 0.
