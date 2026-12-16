// @ts-check
// Cada programa en pseudocódigo hace lo mismo que su versión en C. Los reales se comparan con los decimales
// que escribe C (`writeReal` escribe siempre las cifras justas); el salto de línea del final no cuenta.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { onlyPseudocode, output, programs } from './helpers.js';

const REAL = /-?\d+\.\d+/g;

/** @param {string} pseudocode @param {string} c @param {string} input */
function same(pseudocode, c, input) {
	const message = `con la entrada ${JSON.stringify(input)}:\n${pseudocode}\n---\n${c}`;
	assert.equal(pseudocode.trimEnd().replace(REAL, '#'), c.trimEnd().replace(REAL, '#'), message);
	const ours = pseudocode.match(REAL) ?? [];
	(c.match(REAL) ?? []).forEach((number, index) => {
		const decimals = number.split('.')[1].length;
		// Medio punto del último decimal, y un poco más por si C usa `float`.
		assert.ok(Math.abs(Number(number) - Number(ours[index])) <= 0.5 * 10 ** -decimals + Math.abs(Number(number)) * 1e-6, message);
	});
}

for (const { name, c, pseudocode, inputs } of programs) {
	if (pseudocode === null) continue;
	test(`${name}: pseudocódigo y C dan lo mismo`, () => {
		for (const input of inputs) same(output(pseudocode, 'pseudocode', input), output(c, 'c', input), input);
	});
}

for (const { name, pseudocode, inputs } of onlyPseudocode) {
	test(`${name}: el pseudocódigo se ejecuta sin errores`, () => {
		for (const input of inputs) output(pseudocode, 'pseudocode', input);
	});
}

test('aggregates.pseudo: lo que escribe', () => {
	const program = onlyPseudocode.find(({ name }) => name === 'aggregates');
	assert.ok(program);
	assert.equal(output(program.pseudocode, 'pseudocode'), 'Teide 30\nPeide 14\n241\nyzx\n321123\nhola!5');
});
