---
title: 'Topic 15. Lists'
description: Summary of topic 15 of Programming Fundamentals for revision.
sidebar:
  label: '15. Lists'
  order: 15
---

## The pieces

- [[nodo|Node]]: an item and a pointer to the next. In C, `typedef struct node { int item; struct node *next; } tNode;`.
- [[lista-enlazada|List]]: a pointer to the first. The last points to `NULL`; the empty one is `first == NULL`.

## Operations in C

| To | How |
|---|---|
| [[recorrer-una-lista\|Traverse]] | `for (p = l->first; p != NULL; p = p->next)` |
| [[buscar-en-una-lista\|Search]] | `while (p != NULL && p->item != x) { p = p->next; }` |
| [[insertar-al-principio\|Insert at the front]] | `n->next = l->first; l->first = n;` |
| [[insertar-en-una-lista\|Insert after `prev`]] | `n->next = prev->next; prev->next = n;` |
| [[borrar-un-nodo\|Remove `p`]] | `prev->next = p->next; free(p);` |
| [[vaciar-una-lista\|Clear]] | `p = l->first; l->first = p->next; free(p);`, while there are any left |

- If there is no previous one, what changes is `l->first`.
- First hook up the new and then let go of the old.
- Always test with: empty, a single node, at the beginning and at the end.

## Stacks and queues

- Stack: add and remove at the front.
- [[cola-enlazada|Queue]]: another pointer to the last. On becoming empty, both go to `NULL`.

## List or array

[[lista-o-vector|The array]] reaches any item directly. The list adds and removes without moving anything, but you have to go through it.

## Common mistakes

- `p++` to move on.
- Traversing by moving `l->first`.
- Looking at `p->next` after `free(p)`.
- Looking at `p->item` without checking that `p` is not `NULL`.
- Freeing only the first node.
