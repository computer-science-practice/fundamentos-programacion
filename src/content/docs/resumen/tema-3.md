---
title: 'Tema 3. Expresiones'
description: Resumen del tema 3 de Fundamentos de la Programación para repasar.
sidebar:
  label: '3. Expresiones'
  order: 3
---

Una [[expresion|expresión]] da un solo valor y no cambia las variables. Para cambiarlas hay que guardar el resultado:
`a = a + 1;`.

## Operadores

| | Pseudocódigo | C |
|---|---|---|
| [[operadores-aritmeticos\|Aritméticos]] | `+` `-` `*` `/` (reales) | `+` `-` `*` `/` |
| [[division-entera-y-resto\|División entera y resto]] | `div`, `mod` | `/` (entre enteros), `%` |
| [[operadores-de-comparacion\|Comparación]] | `=` `≠` `<` `≤` `>` `≥` | `==` `!=` `<` `<=` `>` `>=` |
| [[operadores-logicos\|Lógicos]] | `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| [[asignacion-compuesta\|Atajos]] | No hay | `+=` `-=` `*=` `/=` `%=` `++` `--` |

[[prioridad-de-operadores|Prioridad]], de mayor a menor: paréntesis; signo, negación y moldes; `*` `/` `%`; `+` `-`;
comparaciones; "y"; "o"; asignación. A igual prioridad, de izquierda a derecha.

## División y tipos

- En C, entre dos enteros no hay decimales: `7 / 2` es 3. `n % 10` es la última cifra y `n / 10`, el resto del número.
- `n % k == 0` dice si `n` es múltiplo de `k`.
- [[conversion-de-tipos|Conversión]]: en C, `(double) a / b`; en pseudocódigo, `integerToReal(a) / integerToReal(b)`.
- Quitar decimales: `(int) x` en C, `realToInteger(x)` en pseudocódigo. No redondea.

## Condiciones

- Entre dos valores: `x > 0 && x < 10`, nunca `0 < x < 10`.
- De Morgan: `!(p && q)` es `!p || !q`; `!(p || q)` es `!p && !q`. Lo contrario de `<` es `>=`.
- `&&` y `||` dejan de calcular en cuanto se sabe el resultado: `b != 0 && a / b > 2` no divide entre cero.
- [[comparar-reales|Los reales no se comparan con "igual"]]: se mira si su diferencia es menor que un margen.

## Caracteres

En C se [[operaciones-con-caracteres|opera con los códigos]]: `'a' + 1` es `'b'`, `'7' - '0'` es 7 y
`c - 'a' + 'A'` pasa a mayúscula. En pseudocódigo, con `charToCode` y `codeToChar`.

## Errores típicos

- La media sin paréntesis: `a + b / 2`.
- Convertir tarde: `(double) (a / b)`.
- Comparar con `=` en C.
- Medias condiciones: `x == 1 || 2`.
