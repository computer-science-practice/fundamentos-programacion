---
title: 'Tema 7. Vectores y matrices'
description: Resumen del tema 7 de Fundamentos de la Programación para repasar.
sidebar:
  label: '7. Vectores y matrices'
  order: 7
---

## Vectores

| | Pseudocódigo | C |
|---|---|---|
| [[declarar-un-vector\|Declarar]] | `v: vector [5] of integer;` | `int v[5];` |
| Con valores | No hay | `int v[5] = {3, 8};`, y el resto a 0 |
| [[indice\|Primera y última]] | `v[1]` y `v[5]` | `v[0]` y `v[4]` |
| [[recorrer-un-vector\|Recorrer]] | `for i := 1 to n do` | `for (i = 0; i < n; i++)` |
| [[vector-como-parametro\|Parámetro]] | `v: vector of integer`, con `inout` si cambia | `int v[]`, con `const` si no cambia |

- [[vector|Todas las casillas]] son del mismo tipo, y el tamaño es fijo.
- [[fuera-de-rango|Fuera de rango]]: C no avisa. Con 5 casillas no existe `v[5]`.
- Una función de C recibe el vector **original**, y hay que pasarle también cuántas casillas tiene.
- [[copiar-y-comparar-vectores|Copiar y comparar]]: casilla a casilla, con un bucle.

## Recetas en C

- [[buscar-el-mayor|El mayor]]: `pos = 0;` y, desde `i = 1`, `if (v[i] > v[pos]) { pos = i; }`.
- [[vector-de-contadores|Contar]]: `cuenta[dato - primero]++;`, con todo a 0 al empezar.
- [[capacidad-y-ocupacion|Añadir]]: si `n < MAX`, `v[n] = dato; n++;`. Se recorre hasta `n`.
- [[desplazar-elementos|Quitar]]: `for (i = pos; i < n - 1; i++) { v[i] = v[i + 1]; }` y `n--`.
- Hacer hueco: `for (i = n; i > pos; i--) { v[i] = v[i - 1]; }`. Desde el final.

## Matrices

- [[matriz|Declarar y usar]]: `int m[2][3];` y `m[fila][columna]`. En pseudocódigo, `vector [2, 3]` y `m[fila, columna]`.
- [[recorrer-una-matriz|Recorrer]]: el bucle de fuera fija la fila y el de dentro pasa por las columnas. Al revés, por columnas.
- El acumulador de cada fila se pone a 0 entre los dos bucles.
- Diagonal: `m[i][i]`.

## Errores típicos

- `i <= n` en C.
- Contar con que un vector empieza a 0 sin decirlo.
- Confundir `v[i + 1]` con `v[i] + 1`.
- Pasar `v[n]` o `v[]` en lugar de `v`.
- `m[i, j]` en C.
