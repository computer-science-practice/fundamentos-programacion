---
title: 'Tema 15. Listas'
description: Resumen del tema 15 de Fundamentos de la Programación para repasar.
sidebar:
  label: '15. Listas'
  order: 15
---

## Las piezas

- [[nodo|Nodo]]: un dato y un puntero al siguiente. En C, `typedef struct nodo { int dato; struct nodo *sig; } tNodo;`.
- [[lista-enlazada|Lista]]: un puntero al primero. El último apunta a `NULL`; la vacía es `primero == NULL`.

## Operaciones en C

| Para | Cómo |
|---|---|
| [[recorrer-una-lista\|Recorrer]] | `for (p = l->primero; p != NULL; p = p->sig)` |
| [[buscar-en-una-lista\|Buscar]] | `while (p != NULL && p->dato != x) { p = p->sig; }` |
| [[insertar-al-principio\|Añadir al principio]] | `n->sig = l->primero; l->primero = n;` |
| [[insertar-en-una-lista\|Añadir detrás de `ant`]] | `n->sig = ant->sig; ant->sig = n;` |
| [[borrar-un-nodo\|Quitar `p`]] | `ant->sig = p->sig; free(p);` |
| [[vaciar-una-lista\|Vaciar]] | `p = l->primero; l->primero = p->sig; free(p);`, mientras quede alguno |

- Si no hay anterior, lo que cambia es `l->primero`.
- Primero se engancha lo nuevo y después se suelta lo viejo.
- Prueba siempre con: vacía, un solo nodo, al principio y al final.

## Pilas y colas

- Pila: añadir y quitar por el principio.
- [[cola-enlazada|Cola]]: otro puntero al último. Al vaciarse, los dos pasan a `NULL`.

## Lista o vector

[[lista-o-vector|El vector]] llega directo a cualquier dato. La lista añade y quita sin mover nada, pero hay que recorrerla.

## Errores típicos

- `p++` para avanzar.
- Recorrer moviendo `l->primero`.
- Mirar `p->sig` después de `free(p)`.
- Mirar `p->dato` sin comprobar que `p` no es `NULL`.
- Liberar solo el primer nodo.
