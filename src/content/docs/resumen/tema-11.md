---
title: 'Tema 11. Memoria dinámica'
description: Resumen del tema 11 de Fundamentos de la Programación para repasar.
sidebar:
  label: '11. Memoria dinámica'
  order: 11
---

## Pedir y devolver

| Para | Pseudocódigo | C (`stdlib.h`) |
|---|---|---|
| [[reservar-memoria\|Reservar uno]] | `alloc(p);` | `p = malloc(sizeof(int));` |
| [[vector-dinamico\|Reservar `n`]] | `alloc(v, n);` | `v = malloc(n * sizeof(int));` |
| [[comprobar-la-reserva\|Comprobar]] | No hace falta | `if (v == NULL) { … }` |
| [[cambiar-el-tamano\|Cambiar el tamaño]] | Reservar otro, copiar y liberar | `mas = realloc(v, bytes);` |
| [[liberar-memoria\|Liberar]] | `free(v);` | `free(v);` |

- [[memoria-dinamica|Memoria dinámica]]: se decide el tamaño al ejecutar y dura hasta que se libera.
- [[tamano-en-bytes|`sizeof`]] da lo que ocupa un tipo. No dice cuántas casillas tiene un vector dinámico.
- Lo reservado no empieza a 0.

## Reglas

- Un `free` por cada `malloc`, con la dirección que dio.
- `realloc` en otra variable: si da `NULL`, el bloque viejo sigue ahí.
- [[estructuras-dinamicas|Estructuras]]: se libera primero lo de dentro.
- [[quien-libera|Quién libera]]: se decide y se escribe en el comentario.

## Los cuatro fallos

| | Qué pasa |
|---|---|
| [[fuga-de-memoria\|Fuga]] | Se pierde la dirección sin liberar |
| [[usar-tras-liberar\|Usar después de liberar]] | La memoria ya no es tuya |
| Liberar dos veces | Se estropea la gestión de la memoria |
| Pedir pocos bytes | `malloc(n)` en lugar de `malloc(n * sizeof(int))` |
