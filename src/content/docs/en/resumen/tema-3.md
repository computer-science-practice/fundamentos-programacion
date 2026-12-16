---
title: 'Topic 3. Expressions'
description: Summary of topic 3 of Programming Fundamentals for revision.
sidebar:
  label: '3. Expressions'
  order: 3
---

An [[expresion|expression]] gives a single value and does not change the variables. To change them you have to store the result:
`a = a + 1;`.

## Operators

| | Pseudocode | C |
|---|---|---|
| [[operadores-aritmeticos\|Arithmetic]] | `+` `-` `*` `/` (reals) | `+` `-` `*` `/` |
| [[division-entera-y-resto\|Integer division and remainder]] | `div`, `mod` | `/` (between integers), `%` |
| [[operadores-de-comparacion\|Comparison]] | `=` `≠` `<` `≤` `>` `≥` | `==` `!=` `<` `<=` `>` `>=` |
| [[operadores-logicos\|Logical]] | `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| [[asignacion-compuesta\|Shortcuts]] | None | `+=` `-=` `*=` `/=` `%=` `++` `--` |

[[prioridad-de-operadores|Precedence]], from highest to lowest: parentheses; sign, negation and casts; `*` `/` `%`; `+` `-`; comparisons; "and"; "or";
assignment. With equal precedence, from left to right.

## Division and types

- In C, there are no decimals between two integers: `7 / 2` is 3. `n % 10` is the last digit and `n / 10`, the rest of the number.
- `n % k == 0` says whether `n` is a multiple of `k`.
- [[conversion-de-tipos|Conversion]]: in C, `(double) a / b`; in pseudocode, `integerToReal(a) / integerToReal(b)`.
- Removing decimals: `(int) x` in C, `realToInteger(x)` in pseudocode. It does not round.

## Conditions

- Between two values: `x > 0 && x < 10`, never `0 < x < 10`.
- De Morgan: `!(p && q)` is `!p || !q`; `!(p || q)` is `!p && !q`. The opposite of `<` is `>=`.
- `&&` and `||` stop calculating as soon as the result is known: `b != 0 && a / b > 2` does not divide by zero.
- [[comparar-reales|Reals are not compared with "equal"]]: you check whether their difference is smaller than a margin.

## Characters

In C you [[operaciones-con-caracteres|work with the codes]]: `'a' + 1` is `'b'`, `'7' - '0'` is 7 and `c - 'a' + 'A'` turns it into a capital. In
pseudocode, with `charToCode` and `codeToChar`.

## Common mistakes

- The average without parentheses: `a + b / 2`.
- Converting too late: `(double) (a / b)`.
- Comparing with `=` in C.
- Half conditions: `x == 1 || 2`.
