---
title: 'Tema 2. Variables y tipos de datos'
description: Resumen del tema 2 de Fundamentos de la Programación para repasar.
sidebar:
  label: '2. Variables y tipos de datos'
  order: 2
---

## Variables

- Una [[variable|variable]] tiene nombre, tipo y valor. Solo cabe un valor: al guardar otro, el anterior se pierde.
- Se [[declaracion|declara]] antes de usarla: `edad: integer;` en pseudocódigo, `int edad;` en C.
- Su nombre es un [[identificador|identificador]]: letras sin tilde, cifras y `_`; no empieza por cifra. Las
  mayúsculas cuentan.
- Sin darle un valor, no se sabe cuánto vale. En C, `int edad = 17;` la declara y la inicializa.

## Tipos básicos

| [[tipo-de-dato\|Tipo]] | Pseudocódigo | C | Leer en C | Escribir en C |
|---|---|---|---|---|
| Entero | `integer` | `int` | `%d` | `%d` |
| Real | `real` | `double` | `%lf` | `%f` |
| Real | `real` | `float` | `%f` | `%f` |
| Carácter | `char` | `char` | `" %c"` | `%c` |
| Booleano | `boolean` | `bool` (con `stdbool.h`) | No hay | `%d` (1 o 0) |

Los decimales van con punto: `3.75`. Los caracteres, con comillas simples: `'A'`.

## Instrucciones

| | Pseudocódigo | C |
|---|---|---|
| [[asignacion\|Asignar]] | `a := b;` | `a = b;` |
| [[leer-datos\|Leer]] | `n := readInteger();` | `scanf("%d", &n);` |
| [[escribir-valores\|Escribir]] | `writeInteger(n);` | `printf("%d", n);` |
| [[constante\|Constante]] | `const` `N: integer = 5;` `end const` | `#define N 5` |
| [[tipo-enumerado\|Enumerado]] | `type` `tLuz = {ROJO, VERDE}` `end type` | `typedef enum { ROJO, VERDE } tLuz;` |

- La asignación copia el valor de la derecha en la variable de la izquierda.
- Para intercambiar dos variables hace falta una tercera: `aux = a; a = b; b = aux;`.
- `%.2f` escribe con dos decimales, redondeando. La variable no cambia.
- Un entero que recibe un real en C pierde los decimales sin redondear: `3.9` se queda en `3`.

La [[tabla-de-seguimiento|tabla de seguimiento]] lleva una fila por instrucción y una columna por variable, con su valor
después de la instrucción.

## Límites

Los [[limites-de-los-tipos|límites de los tipos]]:

- `int` de 32 bits: de −2 147 483 648 a 2 147 483 647. Si no cabe, hay desbordamiento.
- `float`, unas 7 cifras; `double`, unas 15. Muchos decimales, como 0,1, son aproximados.
- Un `char` guarda el código de un carácter: `'A'` es 65.

## Errores típicos

- Usar una variable sin valor.
- Olvidar el `&` en `scanf`, o ponerlo en `printf`.
- Leer un `double` con `%f`.
- Leer un carácter con `%c`, sin el espacio delante, después de otro dato.
- Poner `=` o `;` en un `#define`.
