---
title: 'Topic 6. Functions'
description: Summary of topic 6 of Programming Fundamentals for revision.
sidebar:
  label: '6. Functions'
  order: 6
---

## Writing them

| | Pseudocode | C |
|---|---|---|
| [[funcion\|Function]] | `function f(a: integer): integer … end function` | `int f(int a) { … }` |
| [[accion\|Action]] | `action g(a: integer) … end action` | `void g(int a) { … }` |
| No data | `action g()` | `void g(void)` |
| Result | `return a * 2;` | `return a * 2;` |

- The header says the name, the data and the type of the result; the body, how it is calculated.
- [[valor-de-retorno|`return`]] gives the value and **ends the function**. Every path must reach one.
- In C, the function goes above whoever uses it, or its [[prototipo|prototype]] goes at the top: the header with `;`.

## Using them

- [[llamada|Call]]: the caller waits, the function runs and the call is worth its result.
- [[parametros-y-argumentos|Parameters]] in the header and arguments in the call. They are matched **by order**.
- A function goes inside an expression; an action, on its own line.

## What each one sees

- Variables and parameters are [[ambito|local]]: they are created in each call and disappear when it ends.
- [[paso-por-valor|Pass by value]]: a copy arrives. To give a new value, return it: `x = f(x);`.

## Designing with functions

- [[descomposicion|Splitting]]: one function, one thing; let it return instead of writing; with its specification.
- [[funcion-booleana|Boolean function]]: `if (isPrime(n))`. When searching, the "no" inside the loop and the "yes" outside.
- [[funciones-de-biblioteca|Library ones]]: `abs` (`stdlib.h`); `toupper`, `tolower`, `isdigit`, `isalpha` and `isspace` (`ctype.h`).

## Common mistakes

- Writing the result instead of returning it.
- Expecting the variable you pass to change.
- Putting the types in the call, or a single type for two C parameters.
- `;` after the header when the body follows.
- Calling the function and doing nothing with what it returns.
