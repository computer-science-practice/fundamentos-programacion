---
title: 'Tema 9. Estructuras y tablas'
description: Resumen del tema 9 de Fundamentos de la Programación para repasar.
sidebar:
  label: '9. Estructuras y tablas'
  order: 9
---

## Estructuras

| | Pseudocódigo | C |
|---|---|---|
| [[definir-una-estructura\|Describir]] | `tHora = record h: integer; m: integer; end record` | `typedef struct { int h; int m; } tHora;` |
| Declarar | `t: tHora;` | `tHora t;` |
| Con valores | No hay | `tHora t = {9, 30};` |
| [[campo\|Usar un campo]] | `t.h := 9;` | `t.h = 9;` |
| [[copiar-y-comparar-estructuras\|Copiar]] | `b := a;` | `b = a;` |
| Comparar | Campo a campo | Campo a campo |

- [[estructura|Estructura]]: datos distintos que van juntos, elegidos por nombre. Vector: datos iguales, elegidos por posición.
- [[estructuras-y-funciones|En funciones]]: llega una copia. Se puede devolver una entera, y así se devuelven varios datos.
- [[estructuras-anidadas|Anidadas]]: de fuera hacia dentro, `c.cuando.mes`, `c.precios[0]`.
- [[vector-de-estructuras|En un vector]]: casilla y después campo, `v[i].precio`.

## Tablas en C

- [[tabla|Tabla]]: `typedef struct { tProducto v[MAX]; int n; } tTabla;`. Empieza con `t.n = 0;`.
- [[insertar-en-una-tabla|Añadir]]: si `t.n < MAX`, `t.v[t.n] = p; t.n++;`.
- [[buscar-en-una-tabla|Buscar]]: devuelve la posición, o −1 si no está. Hay que mirarlo antes de usarla.
- [[filtrar-una-tabla|Filtrar]]: otra tabla con su cuenta, que solo avanza al guardar.

## Errores típicos

- Olvidar el `;` de `} tHora;`.
- `tHora.h = 9;`: un tipo no guarda nada.
- `p.nombre = "ficus";` en C.
- `v.precio[i]` en lugar de `v[i].precio`.
- No poner la cuenta a 0.
