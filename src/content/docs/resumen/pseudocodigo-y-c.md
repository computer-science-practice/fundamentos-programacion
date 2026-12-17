---
title: Pseudocódigo y C
description: Consulta rápida de Fundamentos de la Programación, para ver cómo se escribe cada cosa en pseudocódigo y en C.
sidebar:
  label: Pseudocódigo y C
  order: 16
---

Cómo se escribe cada cosa en los dos lenguajes, para consultarlo mientras programas. El pseudocódigo es la notación que usamos aquí; en otros sitios puede cambiar.

## El programa

Tema [1](../../temario/tema-1/).

| Para | Pseudocódigo | C |
|---|---|---|
| Empezar y acabar | `algorithm nombre … end algorithm` | `int main(void) { … return 0; }` |
| Comentario | `{ así }` | `/* así */` |
| Bibliotecas | No hacen falta | `#include <stdio.h>` |

## Variables y tipos

Tema [2](../../temario/tema-2/).

| Para | Pseudocódigo | C |
|---|---|---|
| Entero | `n: integer;` | `int n;` |
| Real | `x: real;` | `float x;` |
| Carácter | `c: char;` | `char c;` |
| Booleano | `b: boolean;` | `bool b;`, con `stdbool.h` |
| Dónde se declaran | `var … end var` | Antes de usarlas |
| Constante | `const MAX: integer = 10; end const` | `#define MAX 10` |
| Enumerado | `tColor = { ROJO, VERDE };` | `typedef enum { ROJO, VERDE } tColor;` |
| Dar un valor | `n := 5;` | `n = 5;` |
| Leer | `n := readInteger();` | `scanf("%d", &n);` |
| Escribir | `writeInteger(n);` | `printf("%d", n);` |

En C, los formatos son `%d` para `int`, `%f` para `float`, `%lf` para leer un `double`, `%c` para `char` y `%s` para textos. En pseudocódigo hay una función para cada tipo: `readReal`, `readChar`, `readBoolean`, `readString`, y lo mismo con `write`.

## Expresiones

Tema [3](../../temario/tema-3/).

| Para | Pseudocódigo | C |
|---|---|---|
| División entera y resto | `a div b`, `a mod b` | `a / b`, `a % b` |
| División con decimales | `x / y`, entre reales | `x / y`, con algún real |
| Igual y distinto | `=`, `≠` | `==`, `!=` |
| Menor o igual, mayor o igual | `≤`, `≥` | `<=`, `>=` |
| Y, o, no | `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| De entero a real | `integerToReal(n)` | `(float) n` |
| De real a entero | `realToInteger(x)` | `(int) x` |
| Sumar 1 | `n := n + 1;` | `n++;` |

## Elegir y repetir

Temas [4](../../temario/tema-4/), [5](../../temario/tema-5/).

| Para | Pseudocódigo | C |
|---|---|---|
| Condicional | `if c then … else … end if` | `if (c) { … } else { … }` |
| Según un valor | No hay | `switch (n) { case 1: … break; default: … }` |
| Mientras | `while c do … end while` | `while (c) { … }` |
| Al menos una vez | No hay | `do { … } while (c);` |
| De 1 a `n` | `for i := 1 to n do … end for` | `for (i = 1; i <= n; i++) { … }` |
| Hacia atrás | `for i := n to 1 step -1 do` | `for (i = n; i >= 1; i--)` |

## Funciones

Temas [6](../../temario/tema-6/), [10](../../temario/tema-10/).

| Para | Pseudocódigo | C |
|---|---|---|
| Función | `function f(a: integer): integer … end function` | `int f(int a) { … }` |
| Acción | `action g(a: integer) … end action` | `void g(int a) { … }` |
| Devolver | `return a;` | `return a;` |
| Parámetro que cambia | `inout a: integer` o `out a: integer` | `int *a` |
| Llamada | `g(x);` | `g(x);`, o `g(&x);` si cambia |
| Usarla antes de escribirla | Se puede | Con su prototipo: `int f(int a);` |

## Vectores, textos y estructuras

Temas [7](../../temario/tema-7/), [8](../../temario/tema-8/), [9](../../temario/tema-9/).

| Para | Pseudocódigo | C |
|---|---|---|
| Vector | `v: vector [5] of integer;` | `int v[5];` |
| Primera y última | `v[1]`, `v[5]` | `v[0]`, `v[4]` |
| Matriz | `m: vector [2, 3] of real;` · `m[i, j]` | `float m[2][3];` · `m[i][j]` |
| Vector como parámetro | `v: vector of integer` | `const int v[]` |
| Vector que cambia | `inout v: vector of integer` | `int v[]` |
| Texto | `s: string;` | `char s[20];` |
| Longitud | `length(s)` | `strlen(s)` |
| Copiar un texto | `t := s;` | `strcpy(t, s);` |
| Unir dos textos | `t := concat(t, s);` | `strcat(t, s);` |
| ¿Iguales? ¿Va antes? | `s = t`, `s < t` | `strcmp(s, t) == 0`, `strcmp(s, t) < 0` |
| Estructura | `tHora = record h: integer; m: integer; end record` | `typedef struct { int h; int m; } tHora;` |
| Campo | `t.h` | `t.h` |

## Punteros y memoria

Temas [10](../../temario/tema-10/), [11](../../temario/tema-11/).

| Para | Pseudocódigo | C |
|---|---|---|
| Puntero | `p: pointer to integer;` | `int *p;` |
| Dirección | `p := address(n);` | `p = &n;` |
| Lo que hay | `p^` | `*p` |
| Campo desde un puntero | `p^.h` | `p->h` |
| Nada | `null` | `NULL` |
| Reservar uno | `alloc(p);` | `p = malloc(sizeof(int));` |
| Reservar `n` | `alloc(p, n);` | `p = malloc(n * sizeof(int));` |
| Liberar | `free(p);` | `free(p);` |

## Lo que más se confunde

- `=` compara en pseudocódigo y **asigna** en C.
- `/` es solo para reales en pseudocódigo. En C, entre dos enteros, quita los decimales.
- Los vectores y los textos empiezan en **1** en pseudocódigo y en **0** en C.
- El pseudocódigo no mezcla enteros y reales; C los convierte sin avisar.
- En C, los textos se comparan y se copian con funciones, y necesitan una casilla más para el `\0`.
