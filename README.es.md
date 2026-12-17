# Fundamentos de la Programación

Asignatura de Fundamentos de la Programación de **Computer Science Practice**, un proyecto con material
de refuerzo para el Grado en Ingeniería Informática. Enseña a programar desde cero: cada algoritmo se
ve primero en pseudocódigo y al lado en C. El contenido sigue los planes de estudio de las
universidades españolas.

Web: https://computer-science-practice.github.io/fundamentos-programacion/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, instrucciones, métodos… |
| Resumen | Versión condensada de cada tema, para repasar, y consulta rápida de pseudocódigo y C. |
| Ejercicios | Práctica interactiva con pistas y explicación, y un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Vídeos, libros abiertos, herramientas y cursos externos. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Quince temas en cuatro bloques:

**Primeros programas**

1. Del problema al programa
2. Variables y tipos de datos
3. Expresiones
4. Condicionales
5. Bucles

**Organizar el código y los datos**

6. Funciones
7. Vectores y matrices
8. Cadenas de texto
9. Estructuras y tablas

**La memoria**

10. Punteros
11. Memoria dinámica

**Algoritmos y estructuras de datos**

12. Buscar y ordenar
13. Recursividad
14. Pilas y colas
15. Listas

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en una carpeta por tema)
src/exercises/           ← tipos de ejercicio con programas: "¿Qué muestra?", completar, corregir y escribir
src/figures/             ← diagramas de flujo, código en paralelo, tablas de seguimiento y dibujos de la memoria
src/language/            ← intérprete de pseudocódigo y de C, con sus mensajes en src/content/i18n/
src/programs/            ← programas de las páginas, que se pueden cambiar y ejecutar
test/                    ← pruebas: el intérprete se compara con un compilador de C
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, las fórmulas y el despliegue vienen del
repositorio compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
