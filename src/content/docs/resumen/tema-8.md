---
title: 'Tema 8. Cadenas de texto'
description: Resumen del tema 8 de Fundamentos de la Programación para repasar.
sidebar:
  label: '8. Cadenas de texto'
  order: 8
---

## En los dos lenguajes

| Para | Pseudocódigo | C |
|---|---|---|
| [[cadena-de-texto\|Declarar]] | `s: string;` | `char s[20];` |
| [[leer-y-escribir-textos\|Leer una palabra]] | `s := readString();` | `scanf("%19s", s);` |
| Leer una línea | `s := readString();` | `fgets(s, 20, stdin);` |
| Escribir | `writeString(s);` | `printf("%s", s);` |
| [[longitud-de-un-texto\|Longitud]] | `length(s)` | `strlen(s)` |
| [[copiar-y-unir-textos\|Copiar]] | `t := s;` | `strcpy(t, s);` |
| Unir | `t := concat(t, s);` | `strcat(t, s);` |
| [[comparar-textos\|¿Iguales?]] | `s = t` | `strcmp(s, t) == 0` |
| ¿Va antes? | `s < t` | `strcmp(s, t) < 0` |

## Lo propio de C

- [[marca-de-final|Marca de final]]: `\0` detrás de la última letra. Hace falta **una casilla más** que letras.
- [[caracter-o-texto|`'a'` no es `"a"`]]: un carácter y un texto de dos casillas.
- [[recorrer-un-texto|Recorrer]]: `for (i = 0; s[i] != '\0'; i++)`. Sin necesidad del tamaño.
- [[texto-que-no-cabe|Que quepa]]: nadie lo comprueba. Pon el límite al leer y suma antes de unir.
- `fgets` guarda el `\n`; `scanf` con `%s` se para en el primer espacio y no lleva `&`.

## Recetas

- [[de-texto-a-numero|De texto a número]]: `n = n * 10 + (s[i] - '0');`.
- [[vector-de-textos|Varios textos]]: `char v[cuantos][largo + 1];`. `v[i]` es un texto y `v[i][j]`, una letra.
- Contar palabras: una bandera, y se cuenta solo al entrar en una.

## Errores típicos

- `s = "hola";` después de declarar.
- `if (a == b)` o `if (strcmp(a, b))` para ver si son iguales.
- `scanf("%s", &s)`.
- Olvidar el `\0` al montar un texto letra a letra.
- `strcat` sobre un vector sin texto.
