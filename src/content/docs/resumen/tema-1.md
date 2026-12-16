---
title: 'Tema 1. Del problema al programa'
description: Resumen del tema 1 de Fundamentos de la Programación para repasar.
sidebar:
  label: '1. Del problema al programa'
  order: 1
---

## Algoritmo

- [[algoritmo|Algoritmo]]: lista ordenada de pasos que resuelve un problema. Es preciso, se puede hacer,
  termina y da un resultado.
- [[secuencia|Secuencia]]: los pasos se ejecutan de uno en uno, en el orden en que están escritos.

## Las fases

Las cuatro [[fases-de-la-programacion|fases de la programación]]. Si una prueba falla, se vuelve a la fase
donde está el fallo.

1. Especificar. La [[especificacion|especificación]] dice la entrada, la salida y las condiciones: qué se
   quiere, no cómo.
2. Diseñar el algoritmo, con un dibujo o en [[pseudocodigo|pseudocódigo]].
3. Escribir el programa en un [[lenguaje-de-programacion|lenguaje de programación]].
4. Probar con [[caso-de-prueba|casos de prueba]]: datos y resultado calculado antes. También los límites.

## Diagrama de flujo

En un [[diagrama-de-flujo|diagrama de flujo]], cada figura es un paso:

| Figura | Qué es |
|---|---|
| Óvalo | Principio o final |
| Romboide | Entrada o salida |
| Rectángulo | Acción |
| Rombo | Pregunta, con una flecha para "sí" y otra para "no" |

Una flecha que vuelve hacia arriba repite pasos.

## Pseudocódigo y C

| | Pseudocódigo | C |
|---|---|---|
| Bibliotecas | No hacen falta | `#include <stdio.h>` |
| Empieza | `algorithm nombre` | `int main(void) {` |
| Escribe un texto | `writeString("Hola.\n");` | `printf("Hola.\n");` |
| [[comentario\|Comentario]] | `{ … }` | `/* … */` o `// …` |
| Termina | `end algorithm` | `return 0;` y `}` |

- Cada instrucción acaba en `;`. En C, `#include <stdio.h>` e `int main(void)` no lo llevan (ver la
  [[programa-en-c|estructura de un programa en C]]).
- Al [[escribir-texto|escribir un texto]], ni el espacio ni el salto de línea se ponen solos.
- [[secuencia-de-escape|Secuencias de escape]]: `\n` salto de línea, `\t` tabulador, `\"` comillas, `\\`
  barra invertida.
- En `printf`, el signo de porcentaje se escribe `%%`.

## Compilar

- [[compilacion|Compilar]] es traducir el código fuente a instrucciones del procesador: preprocesar, compilar
  y enlazar. El resultado es un ejecutable.
- Un intérprete ejecuta el programa sin crear un ejecutable.
- Si cambia el código, hay que volver a compilar.

## Errores

Los tres [[tipos-de-error|tipos de error]]:

| Tipo | Qué pasa |
|---|---|
| De compilación | No llega a ejecutarse |
| De ejecución | Falla mientras funciona y suele interrumpirse |
| Lógico | Termina, pero el resultado está mal |

- Que compile no significa que esté bien: los errores lógicos no los ve el compilador.
- Con varios mensajes, se empieza por el primero. El fallo puede estar en la línea anterior a la que dice.
