// @ts-check
// Lo que comparten las pruebas: los programas de ejemplo y el compilador real con el que se comparan.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyze, execute } from '../src/language/index.js';

const PROGRAMS = fileURLToPath(new URL('./programs', import.meta.url));

/** Los programas de `test/programs`: `nombre.c`, su versión `nombre.pseudo` si la tiene, y en `nombre.in` los datos de cada caso, separados por `---`. */
export const programs = readdirSync(PROGRAMS)
	.filter((file) => file.endsWith('.c'))
	.map((file) => {
		const base = join(PROGRAMS, file.slice(0, -2));
		return {
			name: file.slice(0, -2),
			c: readFileSync(`${base}.c`, 'utf8'),
			pseudocode: existsSync(`${base}.pseudo`) ? readFileSync(`${base}.pseudo`, 'utf8') : null,
			inputs: existsSync(`${base}.in`) ? readFileSync(`${base}.in`, 'utf8').split('---\n') : [''],
		};
	});

/** El compilador de C del sistema, si hay. */
export const compiler = ['cc', 'gcc', 'clang'].find((name) => spawnSync(name, ['--version']).status === 0);

/** Compila un programa y devuelve cómo ejecutarlo con unos datos. @param {string} source @returns {(input: string) => string} */
export function compile(source) {
	const folder = mkdtempSync(join(tmpdir(), 'programa-'));
	writeFileSync(join(folder, 'main.c'), source);
	execFileSync(/** @type {string} */ (compiler), ['-std=c11', '-O0', '-ffp-contract=off', '-w', '-o', join(folder, 'main'), join(folder, 'main.c')]);
	return (input) => spawnSync(join(folder, 'main'), { input, encoding: 'utf8', timeout: 10_000 }).stdout;
}

/** Ejecuta un programa que tiene que estar bien. @param {string} source @param {import('../src/language/ast.js').Language} language @param {string} [input] */
export function output(source, language, input = '') {
	const { program, errors } = analyze(source, language);
	if (!program) throw errors[0];
	const result = execute(program, { input });
	if (result.error) throw result.error;
	return result.output;
}
