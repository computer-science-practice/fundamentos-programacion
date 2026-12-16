// @ts-check
// Cada programa en pseudocódigo hace lo mismo que su versión en C. Los reales se comparan como números:
// `writeReal` escribe las cifras justas y `printf`, seis decimales.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { output, programs } from './helpers.js';

const normal = (/** @type {string} */ text) => text.replace(/-?\d+\.\d+/g, (number) => Number(number).toFixed(4));

for (const { name, c, pseudocode, inputs } of programs) {
	if (pseudocode === null) continue;
	test(`${name}: pseudocódigo y C dan lo mismo`, () => {
		for (const input of inputs) assert.equal(normal(output(pseudocode, 'pseudocode', input)), normal(output(c, 'c', input)), `con la entrada ${JSON.stringify(input)}`);
	});
}
