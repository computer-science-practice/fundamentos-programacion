// @ts-check
// Corrección de los ejercicios con programas. Todo pasa por el intérprete: la respuesta de "¿Qué muestra?"
// no está escrita en ningún sitio, sale de ejecutar el programa.
import { analyze, execute } from '../language/index.js';

/** Los lenguajes, como se escriben en los ejercicios. */
export const LANGUAGES = /** @type {const} */ ({ pseudocodigo: 'pseudocode', c: 'c' });

/** Lo que se escribe en lugar de cada hueco. */
export const GAP = '____';

/** Como mucho, tantos pasos por caso: de sobra para un ejercicio. */
const MAX_STEPS = 100_000;

/** @typedef {import('../language/errors.js').ProgramError} ProgramError */
/** @typedef {keyof typeof LANGUAGES} Language */

/** @param {string} source @param {Language} language @param {string} input @returns {{ output: string; error: ProgramError | null; warnings: ProgramError[] }} */
export function run(source, language, input = '') {
	const { program, errors, warnings } = analyze(source, LANGUAGES[language]);
	if (!program) return { output: '', error: errors[0], warnings };
	const { output, error } = execute(program, { input, maxSteps: MAX_STEPS });
	return { output, error, warnings };
}

/** Lo que se ve: sin los espacios del final de cada línea ni los saltos del final. @param {string} output */
export const visible = (output) => output.replace(/\r\n?/g, '\n').replace(/[ \t ]+$/gm, '').replace(/\n+$/, '');

/**
 * Compara lo que se ha contestado con la salida. `near`: solo fallan los espacios, los saltos de línea o las
 * mayúsculas. `line`: la primera línea distinta, desde 1.
 * @param {string} answer @param {string} output
 * @returns {{ correct: boolean; near?: boolean; line?: number }}
 */
export function checkOutput(answer, output) {
	const [given, expected] = [visible(answer), visible(output)];
	if (given === expected) return { correct: true };
	const loose = (/** @type {string} */ text) => text.replace(/\s+/g, '').toLowerCase();
	if (loose(given) === loose(expected)) return { correct: false, near: true };
	const [a, b] = [given.split('\n'), expected.split('\n')];
	const line = a.findIndex((text, index) => text !== b[index]);
	return { correct: false, line: (line < 0 ? a.length : line) + 1 };
}

/** Los huecos de un programa. @param {string} source */
export const gaps = (source) => source.split(GAP).length - 1;

/** El programa con los huecos rellenos. @param {string} source @param {string[]} answers */
export const fill = (source, answers) => source.split(GAP).reduce((text, part, index) => text + answers[index - 1] + part);

/**
 * Ejecuta el programa completado con cada caso y lo compara con el de la solución.
 * @param {{ source: string; language: Language; answers: string[]; solution: string[]; inputs: string[] }} exercise
 * @returns {{ correct: boolean; error?: ProgramError; output?: string; input?: string }}
 */
export function checkGaps({ source, language, answers, solution, inputs }) {
	for (const input of inputs) {
		const expected = run(fill(source, solution), language, input);
		const given = run(fill(source, answers), language, input);
		if (given.error) return { correct: false, error: given.error };
		if (given.output !== expected.output) return { correct: false, output: given.output, input };
	}
	return { correct: true };
}

/**
 * Ejecuta un programa con cada caso y lo compara con la solución. Los espacios del final no cuentan.
 * @param {{ source: string; language: Language; solution: string; inputs: string[] }} exercise
 * @returns {{ correct: boolean; error?: ProgramError; output?: string; expected?: string; input?: string }}
 */
export function checkProgram({ source, language, solution, inputs }) {
	for (const input of inputs) {
		const expected = visible(run(solution, language, input).output);
		const given = run(source, language, input);
		if (given.error) return { correct: false, error: given.error, input };
		if (visible(given.output) !== expected) return { correct: false, output: visible(given.output), expected, input };
	}
	return { correct: true };
}
