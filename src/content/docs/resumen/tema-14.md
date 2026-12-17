---
title: 'Tema 14. Pilas y colas'
description: Resumen del tema 14 de Fundamentos de la Programación para repasar.
sidebar:
  label: '14. Pilas y colas'
  order: 14
---

## Las dos estructuras

| | [[pila\|Pila]] | [[cola\|Cola]] |
|---|---|---|
| Sale primero | El último que entró | El primero que entró |
| Con el orden | Le da la vuelta | Lo conserva |
| [[operaciones-de-pila\|Meter]] | Apilar: encima | Encolar: al final |
| [[operaciones-de-cola\|Sacar]] | Desapilar: de encima | Desencolar: del principio |
| Ejemplos | Deshacer, llamadas, paréntesis | Turnos, impresora |

- [[tipo-abstracto|Tipo abstracto]]: se usa por sus operaciones, sin tocar lo de dentro.
- [[vacia-o-llena|Vacía o llena]]: se pregunta antes de sacar o de meter.

## Con un vector, en C

| | [[pila-con-vector\|Pila]] | [[cola-circular\|Cola circular]] |
|---|---|---|
| Guarda | `v` y `n` | `v`, `primero` y `n` |
| Meter | `v[n] = x; n++;` | `v[(primero + n) % MAX] = x; n++;` |
| Sacar | `n--; x = v[n];` | `x = v[primero]; primero = (primero + 1) % MAX; n--;` |
| Vacía | `n == 0` | `n == 0` |
| Llena | `n == MAX` | `n == MAX` |

## Usos de la pila

- [[parentesis-equilibrados|Paréntesis]]: al abrir se apila; al cerrar se desapila y tiene que hacer pareja. Al final, vacía.
- [[expresion-postfija|Postfija]]: un número se apila; un operador saca dos y apila el resultado. El primero que sale es el segundo de la cuenta.

## Errores típicos

- Sacar de una vacía.
- En la cola, olvidar el `% MAX`.
- En la resta postfija, cambiar el orden.
- Dar por buenos unos paréntesis sin mirar si queda alguno abierto.
