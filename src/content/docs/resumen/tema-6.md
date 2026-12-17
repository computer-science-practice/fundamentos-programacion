---
title: 'Tema 6. Funciones'
description: Resumen del tema 6 de Fundamentos de la Programación para repasar.
sidebar:
  label: '6. Funciones'
  order: 6
---

## Escribirlas

| | Pseudocódigo | C |
|---|---|---|
| [[funcion\|Función]] | `function f(a: integer): integer … end function` | `int f(int a) { … }` |
| [[accion\|Acción]] | `action g(a: integer) … end action` | `void g(int a) { … }` |
| Sin datos | `action g()` | `void g(void)` |
| Resultado | `return a * 2;` | `return a * 2;` |

- La cabecera dice el nombre, los datos y el tipo del resultado; el cuerpo, cómo se calcula.
- [[valor-de-retorno|`return`]] da el valor y **termina la función**. Todos los caminos tienen que llegar a uno.
- En C, la función va encima de quien la usa, o arriba su [[prototipo]]: la cabecera con `;`.

## Usarlas

- [[llamada|Llamada]]: quien llama espera, la función se ejecuta y la llamada vale su resultado.
- [[parametros-y-argumentos|Parámetros]] en la cabecera y argumentos en la llamada. Se emparejan **por orden**.
- Una función va dentro de una expresión; una acción, sola en su línea.

## Qué ve cada una

- Las variables y los parámetros son [[ambito|locales]]: nacen en cada llamada y desaparecen al terminar.
- [[paso-por-valor|Paso por valor]]: llega una copia. Para dar un valor nuevo, se devuelve: `x = f(x);`.

## Diseñar con funciones

- [[descomposicion|Dividir]]: una función, una cosa; que devuelva en vez de escribir; con su especificación.
- [[funcion-booleana|Función booleana]]: `if (esPrimo(n))`. Al buscar, el "no" dentro del bucle y el "sí" fuera.
- [[funciones-de-biblioteca|De biblioteca]]: `abs` (`stdlib.h`); `toupper`, `tolower`, `isdigit`, `isalpha` e `isspace` (`ctype.h`).

## Errores típicos

- Escribir el resultado en vez de devolverlo.
- Esperar que cambie la variable que se pasa.
- Poner los tipos en la llamada, o un solo tipo para dos parámetros de C.
- `;` detrás de la cabecera cuando sigue el cuerpo.
- Llamar a la función y no hacer nada con lo que devuelve.
