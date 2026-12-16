---
title: 'Topic 2. Variables and data types'
description: Summary of topic 2 of Programming Fundamentals for revision.
sidebar:
  label: '2. Variables and data types'
  order: 2
---

## Variables

- A [[variable|variable]] has a name, a type and a value. Only one value fits: when another is stored, the previous one is lost.
- It is [[declaracion|declared]] before it is used: `age: integer;` in pseudocode, `int age;` in C.
- Its name is an [[identificador|identifier]]: unaccented letters, digits and `_`; it does not start with a digit. Capital letters
  matter.
- Until it is given a value, its value is unknown. In C, `int age = 17;` declares and initializes it.

## Basic types

| [[tipo-de-dato\|Type]] | Pseudocode | C | Read in C | Write in C |
|---|---|---|---|---|
| Integer | `integer` | `int` | `%d` | `%d` |
| Real | `real` | `double` | `%lf` | `%f` |
| Real | `real` | `float` | `%f` | `%f` |
| Character | `char` | `char` | `" %c"` | `%c` |
| Boolean | `boolean` | `bool` (with `stdbool.h`) | None | `%d` (1 or 0) |

Decimals are written with a point: `3.75`. Characters, with single quotes: `'A'`.

## Instructions

| | Pseudocode | C |
|---|---|---|
| [[asignacion\|Assign]] | `a := b;` | `a = b;` |
| [[leer-datos\|Read]] | `n := readInteger();` | `scanf("%d", &n);` |
| [[escribir-valores\|Write]] | `writeInteger(n);` | `printf("%d", n);` |
| [[constante\|Constant]] | `const` `N: integer = 5;` `end const` | `#define N 5` |
| [[tipo-enumerado\|Enumerated]] | `type` `tLight = {RED, GREEN}` `end type` | `typedef enum { RED, GREEN } tLight;` |

- An assignment copies the value on the right into the variable on the left.
- Swapping two variables needs a third one: `temp = a; a = b; b = temp;`.
- `%.2f` writes with two decimals, rounding. The variable does not change.
- In C, an integer that receives a real loses the decimals without rounding: `3.9` becomes `3`.

A [[tabla-de-seguimiento|trace table]] has one row per instruction and one column per variable, with its value after the
instruction.

## Limits

The [[limites-de-los-tipos|limits of types]]:

- 32-bit `int`: from −2 147 483 648 to 2 147 483 647. If it does not fit, there is an overflow.
- `float`, about 7 digits; `double`, about 15. Many decimals, such as 0,1, are approximate.
- A `char` stores the code of a character: `'A'` is 65.

## Common mistakes

- Using a variable without a value.
- Forgetting the `&` in `scanf`, or using it in `printf`.
- Reading a `double` with `%f`.
- Reading a character with `%c`, without the space in front, after another piece of data.
- Putting `=` or `;` in a `#define`.
