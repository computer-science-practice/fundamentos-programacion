---
title: 'Tema 5. Bucles'
description: Resumen del tema 5 de Fundamentos de la Programación para repasar.
sidebar:
  label: '5. Bucles'
  order: 5
---

## Los tres bucles

| | Pseudocódigo | C | Se usa |
|---|---|---|---|
| [[bucle-while\|while]] | `while c do … end while` | `while (c) { … }` | Si puede no haber ninguna vuelta |
| [[bucle-do-while\|do-while]] | No hay | `do { … } while (c);` | Si hay al menos una |
| [[bucle-for\|for]] | `for i := a to b do … end for` | `for (i = a; i <= b; i++) { … }` | Si se sabe cuántas son |

- La condición se mira al empezar cada vuelta, una vez más que vueltas se dan. En `do-while`, al terminar.
- De `a` a `b`, los dos incluidos, son `b - a + 1` vueltas. `for (i = 0; i < n; i++)` da `n`.
- El `for` de C: inicio; condición antes de cada vuelta; avance al terminarla. En pseudocódigo, `step` cambia el avance.

## Formas de usarlos

- [[contador-y-acumulador|Contador y acumulador]]: valor inicial **antes** del bucle, 0 para sumar y 1 para multiplicar.
- [[centinela|Centinela]]: se lee antes del bucle y al final de cada vuelta.
- [[variable-bandera|Bandera]]: un booleano que cambia una vez y no vuelve atrás.
- [[bucles-anidados|Anidados]]: el de dentro da todas sus vueltas por cada una del de fuera. Con límites fijos, se multiplican.
- [[break-y-continue|`break` y `continue`]]: salir del bucle, o pasar a la vuelta siguiente. Solo en C y solo en el más interior.

## Que termine

Un bucle [[bucle-infinito|no acaba]] si nada cambia lo que se mira. Pregunta siempre: ¿qué vale al empezar, qué lo cambia y llega seguro al final?

## Errores típicos

- Una vuelta de más o de menos: `<` por `<=`.
- `for (…);` o `while (…);` con punto y coma.
- Poner el valor inicial dentro del bucle.
- Contar el centinela.
- La misma variable en dos bucles anidados.
