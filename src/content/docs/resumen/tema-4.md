---
title: 'Tema 4. Condicionales'
description: Resumen del tema 4 de Fundamentos de la Programación para repasar.
sidebar:
  label: '4. Condicionales'
  order: 4
---

## Cómo se escriben

| | Pseudocódigo | C |
|---|---|---|
| [[condicional\|Condicional]] | `if c then … end if` | `if (c) { … }` |
| [[condicional-doble\|Con dos caminos]] | `if c then … else … end if` | `if (c) { … } else { … }` |
| [[elegir-entre-varios\|Con varios]] | Otro `if` dentro del `else` | `if (c) { … } else if (d) { … } else { … }` |
| [[switch\|Por un valor exacto]] | Con `if` | `switch (x) { case 1: … break; default: … }` |

## Cómo funcionan

- Con `else` se hace siempre uno de los dos caminos, y solo uno.
- En una cadena de `else if` se hace el primero que se cumple y se saltan los demás. El orden importa: primero, lo más concreto.
- Varios `if` seguidos se miran todos.
- En los [[condicionales-anidados|anidados]], el de dentro solo se mira si se llega a él. En C, un `else` es del `if` más cercano.
- `switch` salta al caso que coincide y sigue hasta un `break`. Solo enteros, caracteres y enumerados.
- Un [[bloque|bloque]] va entre llaves en C. Sin ellas solo entra una instrucción, diga lo que diga la sangría.

## Comprobar

- Prueba los [[valor-limite|valores límite]]: para "menor de 18", el 17 y el 18.
- "Hasta" es `<=`, "menos de" es `<`, "al menos" es `>=`, "más de" es `>`.
- [[validar-datos|Valida]] los datos antes de usarlos.

## Errores típicos

- `if (a > b);` con punto y coma: el condicional se queda vacío.
- `if (a = 5)`: asigna, no compara.
- Dos instrucciones sin llaves.
- Olvidar un `break`.
- Poner antes la condición más amplia.
