---
title: 'Tema 13. Recursividad'
description: Resumen del tema 13 de Fundamentos de la Programación para repasar.
sidebar:
  label: '13. Recursividad'
  order: 13
---

## Las dos partes

- [[recursividad|Recursividad]]: una función que se llama a sí misma para un caso más pequeño.
- [[caso-base|Caso base]]: se contesta sin llamar. Tiene que ser imposible saltárselo.
- [[caso-recursivo|Caso recursivo]]: el dato se acerca al caso base y se usa el resultado.

```c
int factorial(int n) {
  if (n == 0) {
    return 1;                    /* caso base */
  }
  return n * factorial(n - 1);   /* caso recursivo */
}
```

## Cómo funciona

- [[pila-de-llamadas|Pila de llamadas]]: cada llamada sin terminar guarda sus propias variables.
- [[antes-y-despues|Antes y después]]: lo de antes de la llamada va a la ida; lo de después, a la vuelta y en orden contrario.
- [[recursion-infinita|Sin caso base]]: se llena la pila y el programa se interrumpe.

## Cómo se escribe

[[pensar-en-recursivo|Tres preguntas]]: el caso más sencillo, cómo hacerlo más pequeño y qué falta si el pequeño ya está resuelto.

| Problema | Caso base | Caso recursivo |
|---|---|---|
| Suma de 1 a `n` | `n == 0`: 0 | `n + suma(n - 1)` |
| Cifras de `n` | `n < 10`: 1 | `1 + cifras(n / 10)` |
| [[recursion-con-vectores\|Suma de un vector]] | `n == 0`: 0 | `suma(v, n - 1) + v[n - 1]` |
| Longitud de un texto | `*s == '\0'`: 0 | `1 + largo(s + 1)` |
| Búsqueda binaria | Zona vacía: −1 | Buscar en una mitad |

## Cuándo

- [[recursion-o-bucle|Bucle]] si solo hay que recorrer o acumular; recursión si el problema se parte en otros iguales.
- [[recursion-multiple|Dos llamadas]] que repiten trabajo son muy lentas. En las torres de Hanói no se repite: 2ⁿ − 1 movimientos.

## Errores típicos

- Olvidar el `return` de la llamada.
- Llamar con el mismo dato.
- Un caso base que se puede saltar.
