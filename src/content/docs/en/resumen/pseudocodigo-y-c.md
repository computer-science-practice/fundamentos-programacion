---
title: Pseudocode and C
description: Programming Fundamentals quick reference, showing how to write each thing in pseudocode and in C.
sidebar:
  label: Pseudocode and C
  order: 16
---

How to write each thing in both languages, to check while you program. The pseudocode is the notation we use here; elsewhere it may differ.

## The program

Topic [1](../../temario/tema-1/).

| To | Pseudocode | C |
|---|---|---|
| Start and end | `algorithm name … end algorithm` | `int main(void) { … return 0; }` |
| Comment | `{ like this }` | `/* like this */` |
| Libraries | Not needed | `#include <stdio.h>` |

## Variables and types

Topic [2](../../temario/tema-2/).

| To | Pseudocode | C |
|---|---|---|
| Integer | `n: integer;` | `int n;` |
| Real | `x: real;` | `float x;` |
| Character | `c: char;` | `char c;` |
| Boolean | `b: boolean;` | `bool b;`, with `stdbool.h` |
| Where they are declared | `var … end var` | Before using them |
| Constant | `const MAX: integer = 10; end const` | `#define MAX 10` |
| Enumerated | `tColour = { RED, GREEN };` | `typedef enum { RED, GREEN } tColour;` |
| Give a value | `n := 5;` | `n = 5;` |
| Read | `n := readInteger();` | `scanf("%d", &n);` |
| Write | `writeInteger(n);` | `printf("%d", n);` |

In C, the formats are `%d` for `int`, `%f` for `float`, `%lf` for reading a `double`, `%c` for `char` and `%s` for strings. In pseudocode there is a function for each type: `readReal`, `readChar`, `readBoolean`, `readString`, and the same with `write`.

## Expressions

Topic [3](../../temario/tema-3/).

| To | Pseudocode | C |
|---|---|---|
| Integer division and remainder | `a div b`, `a mod b` | `a / b`, `a % b` |
| Division with decimals | `x / y`, between reals | `x / y`, with at least one real |
| Equal and not equal | `=`, `≠` | `==`, `!=` |
| Less or equal, greater or equal | `≤`, `≥` | `<=`, `>=` |
| And, or, not | `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| From integer to real | `integerToReal(n)` | `(float) n` |
| From real to integer | `realToInteger(x)` | `(int) x` |
| Add 1 | `n := n + 1;` | `n++;` |

## Choosing and repeating

Topics [4](../../temario/tema-4/), [5](../../temario/tema-5/).

| To | Pseudocode | C |
|---|---|---|
| Conditional | `if c then … else … end if` | `if (c) { … } else { … }` |
| By a value | None | `switch (n) { case 1: … break; default: … }` |
| While | `while c do … end while` | `while (c) { … }` |
| At least once | None | `do { … } while (c);` |
| From 1 to `n` | `for i := 1 to n do … end for` | `for (i = 1; i <= n; i++) { … }` |
| Backwards | `for i := n to 1 step -1 do` | `for (i = n; i >= 1; i--)` |

## Functions

Topics [6](../../temario/tema-6/), [10](../../temario/tema-10/).

| To | Pseudocode | C |
|---|---|---|
| Function | `function f(a: integer): integer … end function` | `int f(int a) { … }` |
| Action | `action g(a: integer) … end action` | `void g(int a) { … }` |
| Return | `return a;` | `return a;` |
| Parameter that changes | `inout a: integer` or `out a: integer` | `int *a` |
| Call | `g(x);` | `g(x);`, or `g(&x);` if it changes |
| Use it before writing it | Allowed | With its prototype: `int f(int a);` |

## Arrays, strings and structures

Topics [7](../../temario/tema-7/), [8](../../temario/tema-8/), [9](../../temario/tema-9/).

| To | Pseudocode | C |
|---|---|---|
| Array | `v: vector [5] of integer;` | `int v[5];` |
| First and last | `v[1]`, `v[5]` | `v[0]`, `v[4]` |
| Matrix | `m: vector [2, 3] of real;` · `m[i, j]` | `float m[2][3];` · `m[i][j]` |
| Array as a parameter | `v: vector of integer` | `const int v[]` |
| Array that changes | `inout v: vector of integer` | `int v[]` |
| String | `s: string;` | `char s[20];` |
| Length | `length(s)` | `strlen(s)` |
| Copy a string | `t := s;` | `strcpy(t, s);` |
| Join two strings | `t := concat(t, s);` | `strcat(t, s);` |
| Equal? Goes first? | `s = t`, `s < t` | `strcmp(s, t) == 0`, `strcmp(s, t) < 0` |
| Structure | `tTime = record h: integer; m: integer; end record` | `typedef struct { int h; int m; } tTime;` |
| Field | `t.h` | `t.h` |

## Pointers and memory

Topics [10](../../temario/tema-10/), [11](../../temario/tema-11/).

| To | Pseudocode | C |
|---|---|---|
| Pointer | `p: pointer to integer;` | `int *p;` |
| Address | `p := address(n);` | `p = &n;` |
| What is there | `p^` | `*p` |
| Field from a pointer | `p^.h` | `p->h` |
| Nothing | `null` | `NULL` |
| Reserve one | `alloc(p);` | `p = malloc(sizeof(int));` |
| Reserve `n` | `alloc(p, n);` | `p = malloc(n * sizeof(int));` |
| Free | `free(p);` | `free(p);` |

## What gets mixed up most

- `=` compares in pseudocode and **assigns** in C.
- `/` is only for reals in pseudocode. In C, between two integers, it drops the decimals.
- Arrays and strings start at **1** in pseudocode and at **0** in C.
- Pseudocode does not mix integers and reals; C converts them without warning.
- In C, strings are compared and copied with functions, and need one more box for the `\0`.
