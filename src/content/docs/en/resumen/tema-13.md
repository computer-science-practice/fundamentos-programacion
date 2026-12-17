---
title: 'Topic 13. Recursion'
description: Summary of topic 13 of Programming Fundamentals for revision.
sidebar:
  label: '13. Recursion'
  order: 13
---

## The two parts

- [[recursividad|Recursion]]: a function that calls itself for a smaller case.
- [[caso-base|Base case]]: answered without a call. It must be impossible to skip.
- [[caso-recursivo|Recursive case]]: the data gets closer to the base case and the result is used.

```c
int factorial(int n) {
  if (n == 0) {
    return 1;                    /* base case */
  }
  return n * factorial(n - 1);   /* recursive case */
}
```

## How it works

- [[pila-de-llamadas|Call stack]]: each unfinished call keeps its own variables.
- [[antes-y-despues|Before and after]]: what is before the call goes on the way in; what is after, on the way back and in reverse order.
- [[recursion-infinita|No base case]]: the stack fills up and the program stops.

## How to write it

[[pensar-en-recursivo|Three questions]]: the simplest case, how to make it smaller and what is missing if the small one is already solved.

| Problem | Base case | Recursive case |
|---|---|---|
| Sum from 1 to `n` | `n == 0`: 0 | `n + sum(n - 1)` |
| Digits of `n` | `n < 10`: 1 | `1 + digits(n / 10)` |
| [[recursion-con-vectores\|Sum of an array]] | `n == 0`: 0 | `sum(v, n - 1) + v[n - 1]` |
| Length of a string | `*s == '\0'`: 0 | `1 + size(s + 1)` |
| Binary search | Empty zone: −1 | Search in one half |

## When

- A [[recursion-o-bucle|loop]] if you only have to traverse or accumulate; recursion if the problem splits into others of the same kind.
- [[recursion-multiple|Two calls]] that repeat work are very slow. In the towers of Hanoi nothing is repeated: 2ⁿ − 1 moves.

## Common mistakes

- Forgetting the `return` of the call.
- Calling with the same data.
- A base case that can be skipped.
