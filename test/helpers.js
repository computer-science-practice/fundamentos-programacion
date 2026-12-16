// @ts-check
// Lo que comparten las pruebas: los programas de ejemplo y el compilador real con el que se comparan.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyze, execute } from '../src/language/index.js';

/** El texto de un archivo, si está. @param {string} path */
const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : null);

/**
 * Los programas de las páginas (`src/programs`) y los de las pruebas (`test/programs`): `nombre.c` y
 * `nombre.pseudo`, o uno de los dos, y en `nombre.in` los datos de cada caso, separados por `---`.
 * Con un idioma en el nombre (`nombre.es.c`), los datos pueden ser comunes a los dos.
 */
const all = ['../src/programs', './programs'].flatMap((folder) => {
	const path = fileURLToPath(new URL(folder, import.meta.url));
	if (!existsSync(path)) return [];
	const files = readdirSync(path, { recursive: true, encoding: 'utf8' }).filter((file) => /\.(c|pseudo)$/.test(file));
	return [...new Set(files.map((file) => file.replace(/\.(c|pseudo)$/, '')))].sort().map((name) => {
		const base = join(path, name);
		return {
			name,
			c: read(`${base}.c`),
			pseudocode: read(`${base}.pseudo`),
			inputs: (read(`${base}.in`) ?? read(`${base.replace(/\.(es|en)$/, '')}.in`) ?? '').split('---\n'),
		};
	});
});

/** Los que tienen versión en C. */
export const programs = all.flatMap(({ c, ...rest }) => (c === null ? [] : [{ ...rest, c }]));

/** Los que solo están en pseudocódigo. */
export const onlyPseudocode = all.flatMap(({ c, pseudocode, ...rest }) => (c === null && pseudocode !== null ? [{ ...rest, pseudocode }] : []));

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
