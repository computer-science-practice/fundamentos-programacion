---
title: 'Topic 14. Stacks and queues'
description: Summary of topic 14 of Programming Fundamentals for revision.
sidebar:
  label: '14. Stacks and queues'
  order: 14
---

## The two structures

| | [[pila\|Stack]] | [[cola\|Queue]] |
|---|---|---|
| First out | The last one in | The first one in |
| The order | Is reversed | Is kept |
| [[operaciones-de-pila\|Putting in]] | Push: on top | Enqueue: at the back |
| [[operaciones-de-cola\|Taking out]] | Pop: from the top | Dequeue: from the front |
| Examples | Undo, calls, brackets | Turns, printer |

- [[tipo-abstracto|Abstract type]]: used through its operations, without touching the inside.
- [[vacia-o-llena|Empty or full]]: ask before taking out or putting in.

## With an array, in C

| | [[pila-con-vector\|Stack]] | [[cola-circular\|Circular queue]] |
|---|---|---|
| Keeps | `v` and `n` | `v`, `front` and `n` |
| Put in | `v[n] = x; n++;` | `v[(front + n) % MAX] = x; n++;` |
| Take out | `n--; x = v[n];` | `x = v[front]; front = (front + 1) % MAX; n--;` |
| Empty | `n == 0` | `n == 0` |
| Full | `n == MAX` | `n == MAX` |

## Uses of the stack

- [[parentesis-equilibrados|Brackets]]: push on opening; on closing, pop and they must match. Empty at the end.
- [[expresion-postfija|Postfix]]: a number is pushed; an operator takes two and pushes the result. The first one out is the second in the calculation.

## Common mistakes

- Taking from an empty one.
- In the queue, forgetting the `% MAX`.
- In postfix subtraction, swapping the order.
- Accepting brackets without checking whether any are still open.
