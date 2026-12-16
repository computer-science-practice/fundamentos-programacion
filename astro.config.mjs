// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'fundamentos-programacion',
	exerciseTypes: {
		salida: './src/components/exercises/Output.astro',
		completar: './src/components/exercises/Gaps.astro',
		corregir: './src/components/exercises/Program.astro',
		escribir: './src/components/exercises/Program.astro',
	},
	notInExams: ['escribir'],
	figures: './src/figures/index.js',
	parts: [
		{ label: { es: 'Primeros programas', en: 'First programs' }, topics: [1, 2, 3, 4, 5] },
		{ label: { es: 'Organizar el código y los datos', en: 'Organizing code and data' }, topics: [6, 7, 8, 9] },
		{ label: { es: 'La memoria', en: 'Memory' }, topics: [10, 11] },
		{ label: { es: 'Algoritmos y estructuras de datos', en: 'Algorithms and data structures' }, topics: [12, 13, 14, 15] },
	],
	name: { es: 'Fundamentos de la Programación', en: 'Programming Fundamentals' },
	starlight: { customCss: ['./src/styles/fundamentos-programacion.css'] },
	description: {
		es: 'Aprender a programar desde cero: cada algoritmo, primero en pseudocódigo y al lado en C, de las variables a los punteros, las pilas, las colas y las listas.',
		en: 'Learning to program from scratch: every algorithm first in pseudocode and then in C, from variables to pointers, stacks, queues and lists.',
	},
});
