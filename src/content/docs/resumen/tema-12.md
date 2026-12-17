---
title: 'Tema 12. Buscar y ordenar'
description: Resumen del tema 12 de Fundamentos de la Programación para repasar.
sidebar:
  label: '12. Buscar y ordenar'
  order: 12
---

## Buscar

| | [[busqueda-lineal\|Lineal]] | [[busqueda-binaria\|Binaria]] |
|---|---|---|
| Cómo | Una a una | Mirar el centro y descartar media zona |
| Necesita | Nada | Que el vector esté [[vector-ordenado\|ordenado]] |
| Con 1000 datos | Hasta 1000 comparaciones | Hasta 10 |

En la binaria: sigue mientras `ini <= fin`, y el centro se quita con `m + 1` o `m - 1`.

## Ordenar

| Método | Idea | [[parte-ordenada\|Parte ordenada]] | [[ordenacion-estable\|Estable]] |
|---|---|---|---|
| [[ordenacion-por-seleccion\|Selección]] | El menor del resto, a su sitio | Delante, definitiva | No |
| [[ordenacion-por-insercion\|Inserción]] | Meter cada uno entre los anteriores | Delante, no definitiva | Sí |
| [[ordenacion-por-burbuja\|Burbuja]] | Cambiar vecinos al revés | Detrás, definitiva | Sí |

Los tres dejan 29 10 14 37 13 en 10 13 14 29 37. Primera pasada:

- Selección: 10 29 14 37 13.
- Inserción: 10 29 14 37 13.
- Burbuja: 10 14 29 13 37.

## Además

- [[criterio-de-orden|Criterio de orden]]: una función booleana que dice cuál va antes. Se mueven las estructuras enteras.
- [[mezclar-vectores-ordenados|Mezclar]]: se coge el menor de los dos primeros; al acabar uno, se copia el resto del otro.

## Errores típicos

- Búsqueda binaria en un vector sin ordenar.
- `ini = m` en vez de `ini = m + 1`.
- Mirar `v[j]` antes que `j >= 0`.
- En la burbuja, llegar a comparar `v[n - 1]` con `v[n]`.
- Decir que no está dentro del bucle.
