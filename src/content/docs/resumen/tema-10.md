---
title: 'Tema 10. Punteros'
description: Resumen del tema 10 de Fundamentos de la Programación para repasar.
sidebar:
  label: '10. Punteros'
  order: 10
---

## Lo básico

| | Pseudocódigo | C |
|---|---|---|
| [[puntero\|Declarar]] | `p: pointer to integer;` | `int *p;` |
| [[direccion-de-memoria\|Dirección de `n`]] | `address(n)` | `&n` |
| [[contenido-de-un-puntero\|Lo que hay en `p`]] | `p^` | `*p` |
| [[puntero-nulo\|No apunta a nada]] | `null` | `NULL` |
| [[puntero-a-estructura\|Campo]] | `p^.campo` | `p->campo` |

- `p = q;` mueve la flecha; `*p = *q;` copia el valor. Con [[dos-punteros-un-dato|dos al mismo dato]], lo que cambia uno lo ve el otro.
- [[puntero-no-valido|No válido]]: sin valor, o hacia una variable que ya no existe. C no siempre lo detecta.

## Parámetros

| | Pseudocódigo | C | En la llamada de C |
|---|---|---|---|
| Entrada | `a: integer` | `int a` | `f(x)` |
| [[parametros-de-salida\|Salida]] | `out a: integer` | `int *a` | `f(&x)` |
| Entrada y salida | `inout a: integer` | `int *a` | `f(&x)` |
| [[puntero-constante\|Grande, solo leer]] | `t: tTabla` | `const tTabla *t` | `f(&t)` |

[[paso-por-referencia|Paso por referencia]]: puntero en la cabecera, `*` dentro y `&` en la llamada. Las tres cosas.

## Con vectores

- [[punteros-y-vectores|El nombre de un vector]] es la dirección de su primera casilla.
- `v[i]` es `*(v + i)`, y `&v[i]` es `v + i`.
- `*p + 1` es el valor más 1; `*(p + 1)`, la casilla siguiente.

## Errores típicos

- `int *p, q;`: `q` no es un puntero.
- `*p = 3;` sin haber dado antes una dirección a `p`.
- Llamar a `cambiar(x, y)` sin `&`.
- `p.campo` con un puntero.
- Devolver `&local`.
