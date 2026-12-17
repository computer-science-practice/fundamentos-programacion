---
title: 'Topic 8. Strings'
description: Summary of topic 8 of Programming Fundamentals for revision.
sidebar:
  label: '8. Strings'
  order: 8
---

## In both languages

| To | Pseudocode | C |
|---|---|---|
| [[cadena-de-texto\|Declare]] | `s: string;` | `char s[20];` |
| [[leer-y-escribir-textos\|Read a word]] | `s := readString();` | `scanf("%19s", s);` |
| Read a line | `s := readString();` | `fgets(s, 20, stdin);` |
| Write | `writeString(s);` | `printf("%s", s);` |
| [[longitud-de-un-texto\|Length]] | `length(s)` | `strlen(s)` |
| [[copiar-y-unir-textos\|Copy]] | `t := s;` | `strcpy(t, s);` |
| Join | `t := concat(t, s);` | `strcat(t, s);` |
| [[comparar-textos\|Equal?]] | `s = t` | `strcmp(s, t) == 0` |
| Does it go first? | `s < t` | `strcmp(s, t) < 0` |

## Specific to C

- [[marca-de-final|Null terminator]]: `\0` after the last letter. **One more box** than letters is needed.
- [[caracter-o-texto|`'a'` is not `"a"`]]: a character and a text of two boxes.
- [[recorrer-un-texto|Traversing]]: `for (i = 0; s[i] != '\0'; i++)`. No need for the size.
- [[texto-que-no-cabe|Making it fit]]: nobody checks. Set the limit when reading and add up before joining.
- `fgets` stores the `\n`; `scanf` with `%s` stops at the first space and takes no `&`.

## Recipes

- [[de-texto-a-numero|From string to number]]: `n = n * 10 + (s[i] - '0');`.
- [[vector-de-textos|Several strings]]: `char v[howMany][length + 1];`. `v[i]` is a string and `v[i][j]`, a letter.
- Counting words: a flag, and you only count on entering one.

## Common mistakes

- `s = "hello";` after declaring.
- `if (a == b)` or `if (strcmp(a, b))` to see whether they are equal.
- `scanf("%s", &s)`.
- Forgetting the `\0` when building a text letter by letter.
- `strcat` on an array without a text.
