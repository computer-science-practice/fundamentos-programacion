// @ts-check
// Un caso por cada mensaje: qué programa lo da y en qué línea. La última prueba comprueba que no queda
// ninguno sin caso y que todos tienen texto en los dos idiomas.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { analyze, describe, execute } from '../src/language/index.js';

const texts = Object.fromEntries(
	['es', 'en'].map((lang) => [lang, JSON.parse(readFileSync(new URL(`../src/content/i18n/${lang}.json`, import.meta.url), 'utf8'))]),
);

/** Instrucciones dentro de un programa en C: la primera está en la línea 3. @param {string} body */
const c = (body) => `#include <stdio.h>\nint main() {\n${body}\nreturn 0;\n}\n`;
/** Instrucciones dentro de un algoritmo, con variables de cada tipo: la primera está en la línea 7. @param {string} body */
const p = (body) => `algorithm test\nvar\nn, m: integer; x, y: real;\nb: boolean; k: char; s: string;\nend var\nn := 1; x := 1.0; b := true; k := 'a'; s := "hi";\n${body}\nend algorithm\n`;

/**
 * Código, línea y programa. Los de C llevan `c(...)` o empiezan por `#` o `int`.
 * @type {[string, number, 'c' | 'pseudocode', string][]}
 */
const ERRORS = [
	// C: escritura.
	['missing', 3, 'c', c('int a = 5\nprintf("%d", a);')],
	['missing', 2, 'c', '#include <stdio.h>\nint main()'],
	['expected', 3, 'c', c('int a = 5; if a > 3) a = 2;')],
	['expected-expression', 3, 'c', c('int a = 5 * ;')],
	['missing-expression', 3, 'c', c('int a = 5 +\n;')],
	['expected-name', 3, 'c', c('int = 5;')],
	['expected-type', 3, 'c', c('const a = 5;')],
	['unclosed-brace', 4, 'c', '#include <stdio.h>\nint main() {\nint a = 1;\nif (a) {\na = 2;\n'],
	['after-main', 4, 'c', 'int main() {\n}\n\n}'],
	['outside-main', 1, 'c', 'printf("a");\nint main() { return 0; }'],
	['no-main', 1, 'c', 'const int A = 2;'],
	['main-type', 2, 'c', '#include <stdio.h>\nvoid main() { }'],
	['main-type', 1, 'c', 'main() { }'],
	['main-args', 1, 'c', 'int main(int a) { return 0; }'],
	['include-form', 1, 'c', '#include stdio.h\nint main() { return 0; }'],
	['include-tail', 1, 'c', '#include <stdio.h>;\nint main() { return 0; }'],
	['unknown-header', 1, 'c', '#include <cosas.h>\nint main() { return 0; }'],
	['unknown-header-guess', 1, 'c', '#include <studio.h>\nint main() { return 0; }'],
	['outside-header', 1, 'c', '#include <math.h>\nint main() { return 0; }'],
	['define-semicolon', 1, 'c', '#define MAX 10;\nint main() { return 0; }'],
	['define-equals', 1, 'c', '#define MAX = 10\nint main() { return 0; }'],
	['define-form', 1, 'c', '#define MAX\nint main() { return 0; }'],
	['comment-unclosed', 3, 'c', c('/* sin cerrar')],
	['string-unclosed', 3, 'c', c('printf("hola);')],
	['char-unclosed', 3, 'c', c("char a = 'a;")],
	['char-empty', 3, 'c', c("char a = '';")],
	['char-long', 3, 'c', c("char a = 'ab';")],
	['char-not-ascii', 3, 'c', c("char a = 'ñ';")],
	['bad-escape', 3, 'c', c('printf("\\q");')],
	['curly-quotes', 3, 'c', c('printf(“hola”);')],
	['bad-character', 3, 'c', c('int a = 5 @ 3;')],
	['bad-number', 3, 'c', c('int 2a = 5;')],
	['leading-zero', 3, 'c', c('int a = 010;')],
	['int-too-big', 3, 'c', c('int a = 3000000000;')],
	['decimal-comma', 3, 'c', c('float a = 3,5;')],
	['decimal-comma', 4, 'c', c('float a;\na = 3,5;')],
	['name-letters', 3, 'c', c('int año = 5;')],
	['name-reserved', 3, 'c', c('int for = 5;')],
	['type-repeated', 3, 'c', c('int a, int b;')],
	['assign-double', 3, 'c', c('int a == 5;')],
	['declare-needs-braces', 4, 'c', c('int a = 1;\nif (a) int b = 2;')],
	['do-without-while', 4, 'c', c('int a = 1;\ndo { a--; }')],
	['else-alone', 4, 'c', c('int a = 1; if (a) { a = 2; } ;\nelse { a = 3; }')],
	['case-alone', 3, 'c', c('case 1: return 0;')],
	['switch-start', 3, 'c', c('switch (1) { return 1; }')],
	['for-commas', 3, 'c', c('int i; for (i = 0, i < 3, i++) { }')],
	['reversed-comparison', 3, 'c', c('int a = 1; if (a => 3) a = 2;')],
	['single-logic', 3, 'c', c('int a = 1; if (a > 1 & a < 3) a = 2;')],
	['from-pseudocode', 3, 'c', c('int a; a := 3;')],
	['from-pseudocode', 3, 'c', c('int a = 1; if (a > 1 and a < 3) a = 2;')],
	['then-in-c', 3, 'c', c('int a = 1; if (a > 1) then a = 2;')],
	['unknown-type', 3, 'c', c('cosas a = 5;')],
	['unknown-type-guess', 3, 'c', c('flaot a = 5;')],
	['needs-include', 3, 'c', c('bool a = 1;')],
	['needs-include', 3, 'c', c('int a = true;')],
	['needs-include', 1, 'c', 'int main() { printf("a"); return 0; }'],
	['outside', 3, 'c', c('int a[5];')],
	['outside', 3, 'c', c('long a = 5;')],
	['outside', 3, 'c', c('int a = 1 > 2 ? 3 : 4;')],
	['outside', 3, 'c', c('int a = sizeof(int);')],
	['outside', 3, 'c', c('int a = 1 << 2;')],
	['outside', 3, 'c', c('int i, j; for (i = 0; i < 3; i++, j++) { }')],
	['outside', 3, 'c', c('goto fin;')],
	['outside', 1, 'c', 'typedef enum { A = 1 } tA;\nint main() { return 0; }'],
	['outside', 1, 'c', 'int f(int a) { return a; }\nint main() { return 0; }'],
	['outside', 1, 'c', 'int total;\nint main() { return 0; }'],
	['outside', 1, 'c', '#define DOBLE(x) x * 2\nint main() { return 0; }'],
	['outside', 1, 'c', '#ifdef A\nint main() { return 0; }'],
	['outside', 3, 'c', c('char a; scanf("%s", &a);')],
	// C: comprobación.
	['undeclared', 3, 'c', c('total = 5;')],
	['undeclared-guess', 3, 'c', c('int total = 1; totl = 5;')],
	['undeclared', 3, 'c', c('{ int zeta = 1; } zeta = 2;')],
	['duplicate', 4, 'c', c('int a;\nfloat a;')],
	['const-empty', 3, 'c', c('const int A;')],
	['assign-constant', 4, 'c', c('const int A = 1;\nA = 2;')],
	['assign-target', 3, 'c', c('int a = 1; a + 1 = 2;')],
	['assign-type', 3, 'c', c('int a = "hola";')],
	['char-from-string', 3, 'c', c('char a = "a";')],
	['cast-string', 3, 'c', c('int a = (int) "5";')],
	['string-operator', 3, 'c', c('int a = "a" + 1;')],
	['operand-type', 3, 'c', c('int a = -"5";')],
	['mod-real', 3, 'c', c('int a = 5.5 % 2;')],
	['condition-type', 3, 'c', c('if ("a") return 1;')],
	['break-alone', 3, 'c', c('break;')],
	['continue-alone', 3, 'c', c('switch (1) { case 1: continue; }')],
	['return-empty', 3, 'c', c('return;')],
	['switch-type', 3, 'c', c('switch (2.5) { case 1: break; }')],
	['case-constant', 3, 'c', c('int a = 1; switch (a) { case a: break; }')],
	['case-repeated', 3, 'c', c('switch (1) { case 1: break; case 1: break; }')],
	['address', 3, 'c', c('int a = 1, b; b = &a;')],
	['unsequenced', 3, 'c', c('int i = 1; i = i++;')],
	['unsequenced', 3, 'c', c('int i = 1; printf("%d %d", i, i++);')],
	['format-first', 3, 'c', c('int a = 1; printf(a);')],
	['format-missing', 3, 'c', c('printf("%d");')],
	['format-extra', 3, 'c', c('int a = 1; printf("a", a);')],
	['format-type', 3, 'c', c('printf("%d", 2.5);')],
	['format-type', 3, 'c', c('double a; scanf("%f", &a);')],
	['format-outside', 3, 'c', c('printf("%x", 5);')],
	['format-unknown', 3, 'c', c('printf("100% seguro");')],
	['format-unknown', 3, 'c', c('printf("100%");')],
	['printf-address', 3, 'c', c('int a = 1; printf("%d", &a);')],
	['scanf-address', 3, 'c', c('int a; scanf("%d", a);')],
	['scanf-target', 3, 'c', c('scanf("%d", 5);')],
	['scanf-precision', 3, 'c', c('float a; scanf("%.2f", &a);')],
	['scanf-bool', 4, 'c', '#include <stdio.h>\n#include <stdbool.h>\nint main() {\nbool a; scanf("%d", &a); }'],
	['unknown-function', 3, 'c', c('calcular();')],
	['unknown-function-guess', 3, 'c', c('print("a");')],
	['outside-function', 3, 'c', c('float a = sqrt(2);')],
	['function-from-pseudocode', 3, 'c', c('writeInteger(5);')],
	// C: ejecución.
	['uninitialized', 3, 'c', c('int a; printf("%d", a);')],
	['unread', 4, 'c', c('int a; scanf("%d", &a);\nprintf("%d", a);')],
	['division-by-zero', 4, 'c', c('int a = 0;\na = 5 / a;')],
	['overflow', 4, 'c', c('int a = 2147483647;\na++;')],
	['char-range', 3, 'c', c('char a = 300;')],
	['endless', 4, 'c', c('int a = 1;\nwhile (a > 0) { a = 1; }')],
	['too-much-output', 3, 'c', c('while (1) { printf("hola, mundo\\n"); }')],

	// Pseudocódigo: escritura.
	['missing', 7, 'pseudocode', p('n := 5\nm := 2;')],
	['assign-sign', 7, 'pseudocode', p('n = 5;')],
	['decimal-comma', 7, 'pseudocode', p('x := 3,5;')],
	['decimal-comma', 7, 'pseudocode', p('writeReal(3,5);')],
	['keyword-case', 7, 'pseudocode', p('If b then n := 1; end if')],
	['from-c', 7, 'pseudocode', p('if n == 1 then n := 2; end if')],
	['from-c', 7, 'pseudocode', p('n := m % 2;')],
	['increment-from-c', 7, 'pseudocode', p('n++;')],
	['compound-from-c', 7, 'pseudocode', p('n += 2;')],
	['comment-from-c', 7, 'pseudocode', p('// nada')],
	['comment-unclosed', 7, 'pseudocode', p('{ nada')],
	['unclosed', 7, 'pseudocode', p('if b then n := 1;').replace('end algorithm\n', '')],
	['unclosed-by', 8, 'pseudocode', p('while b do\nif b then\nn := 1;\nend while')],
	['end-alone', 8, 'pseudocode', p('if b then n := 1;\nend;')],
	['else-alone', 8, 'pseudocode', p('if b then n := 1; end if\nelse n := 2; end if')],
	['after-end', 8, 'pseudocode', p('').replace('end algorithm\n', 'end algorithm n')],
	['var-outside', 1, 'pseudocode', 'var\nn: integer;\nend var\nalgorithm a\nend algorithm'],
	['section-late', 7, 'pseudocode', p('var\nz: integer;\nend var')],
	['declare-in-body', 7, 'pseudocode', p('z: integer;')],
	['statement-in-var', 4, 'pseudocode', 'algorithm a\nvar\nn: integer;\nn := 5;\nend var\nend algorithm'],
	['var-value', 3, 'pseudocode', 'algorithm a\nvar\nn: integer := 5;\nend var\nend algorithm'],
	['const-sign', 2, 'pseudocode', 'const\nA: integer := 5;\nend const\nalgorithm a\nend algorithm'],
	['statement-start', 7, 'pseudocode', p('5 := n;')],
	['outside', 7, 'pseudocode', p('n := v[1];')],
	['outside', 1, 'pseudocode', 'function f(): integer\nreturn 1;\nend function'],
	['outside', 3, 'pseudocode', 'algorithm a\nvar\nv: vector[5] of integer;\nend var\nend algorithm'],
	['unknown-type-guess', 3, 'pseudocode', 'algorithm a\nvar\nn: int;\nend var\nend algorithm'],
	// Pseudocódigo: comprobación.
	['assign-integer-to-real', 7, 'pseudocode', p('x := 5;')],
	['assign-real-to-integer', 7, 'pseudocode', p('n := 5.0;')],
	['assign-type', 7, 'pseudocode', p('n := k;')],
	['mixed-types', 7, 'pseudocode', p('x := x * 2;')],
	['different-types', 7, 'pseudocode', p('b := k = n;')],
	['arithmetic-types', 7, 'pseudocode', p('k := k + k;')],
	['string-operator', 7, 'pseudocode', p('s := s + s;')],
	['slash-integers', 7, 'pseudocode', p('n := n / 2;')],
	['div-reals', 7, 'pseudocode', p('x := x div 2.0;')],
	['logic-types', 7, 'pseudocode', p('b := b and n;')],
	['chained-types', 7, 'pseudocode', p('b := 1 < n < 5;')],
	['not-type', 7, 'pseudocode', p('b := not n = 5;')],
	['condition-type', 7, 'pseudocode', p('while n do n := 1; end while')],
	['for-variable', 7, 'pseudocode', p('for x := 1 to 5 do n := 1; end for')],
	['for-bounds', 7, 'pseudocode', p('for n := 1 to 5.0 do m := 1; end for')],
	['for-step-zero', 7, 'pseudocode', p('for n := 1 to 5 step 0 do m := 1; end for')],
	['const-value', 2, 'pseudocode', 'const\nA: integer = readInteger();\nend const\nalgorithm a\nend algorithm'],
	['name-taken', 3, 'pseudocode', 'algorithm a\nvar\nreadReal: integer;\nend var\nend algorithm'],
	['call-parentheses', 7, 'pseudocode', p('n := readInteger;')],
	['read-arguments', 7, 'pseudocode', p('n := readInteger(m);')],
	['result-lost', 7, 'pseudocode', p('readInteger();')],
	['no-result', 7, 'pseudocode', p('n := writeInteger(5);')],
	['write-type', 7, 'pseudocode', p('writeInteger(x);')],
	['argument-type', 7, 'pseudocode', p('n := realToInteger(n);')],
	['argument-count', 7, 'pseudocode', p('writeInteger(n, m);')],
	['function-from-c', 7, 'pseudocode', p('printf("hola");')],
	// Pseudocódigo: ejecución.
	['uninitialized', 7, 'pseudocode', p('n := m + 1;')],
	['input-end', 7, 'pseudocode', p('n := readInteger();')],
	['endless', 7, 'pseudocode', p('while b do n := 1; end while')],
	['char-range', 7, 'pseudocode', p('k := codeToChar(-1);')],
];

/** Avisos: el programa se ejecuta. @type {[string, number, string][]} */
const WARNINGS = [
	['assign-in-condition', 3, 'int a = 1; if (a = 5) a = 2;'],
	['chained', 3, 'int a = 1; if (0 < a < 5) a = 2;'],
	['empty-body', 3, 'int a = 1; if (a > 5); a = 2;'],
	['empty-body', 3, 'int i; for (i = 0; i < 3; i++); i = 2;'],
	['missing-braces', 6, 'int a = 1;\nif (a > 5)\n  a = 2;\n  a = 3;'],
	['integer-division', 3, 'float a = 5 / 2;'],
	['integer-division', 3, 'float a = 1.5 * (5 / 2);'],
	['useless-comparison', 3, 'int a = 1; a == 5;'],
	['useless', 3, 'int a = 1; a + 1;'],
	['case-without-break', 3, 'int a = 1; switch (a) { case 1: a = 2; default: a = 3; }'],
	['scanf-trailing', 3, 'int a; scanf("%d\\n", &a);'],
];

const seen = new Set();

/** @param {import('../src/language/index.js').ProgramError} error */
function readable(error) {
	seen.add(error.code);
	for (const lang of ['es', 'en']) {
		const text = describe(error, (key) => {
			assert.ok(texts[lang][key], `falta "${key}" en ${lang}`);
			return texts[lang][key];
		});
		assert.doesNotMatch(text, /\{\w+\}|"undefined"/);
	}
}

for (const [code, line, language, source] of ERRORS) {
	test(`error ${code} (${language}, línea ${line})`, () => {
		const { program, errors } = analyze(source, language);
		const error = program ? execute(program).error : errors[0];
		assert.ok(error, 'tendría que dar un error');
		readable(error);
		errors.forEach(readable);
		assert.equal(error.code, code, JSON.stringify(errors.map((e) => [e.code, e.line])));
		assert.equal(error.line, line);
	});
}

for (const [code, line, body] of WARNINGS) {
	test(`aviso ${code}`, () => {
		const { program, errors, warnings } = analyze(c(body), 'c');
		assert.deepEqual(errors, []);
		assert.ok(program);
		assert.deepEqual(warnings.map((warning) => [warning.code, warning.line]), [[code, line]]);
		warnings.forEach(readable);
	});
}

test('lo que no es un fallo no da avisos', () => {
	const body = `int a = 1, i; float f = (float) a / 2, g = 10 / 2.0;
	if (a == 1) { a = 2; }
	while (scanf("%d", &a) == 1) { }
	switch (a) { case 1: case 2: a = 3; break; case 4: { a = 1; break; } default: a = 5; }
	for (i = 0; i < 3; i++)
		a = a + i;
	a = a + 1;
	if (a > 3 && a < 5) a = 3;
	printf("%d %f %f", a, f, g);`;
	const { errors, warnings } = analyze(c(body), 'c');
	assert.deepEqual([...errors, ...warnings], []);
});

test('un dato que no es del tipo que se lee', () => {
	const { program } = analyze(p('n := readInteger();\nm := readInteger();'), 'pseudocode');
	assert.ok(program);
	const { error } = execute(program, { input: '12 doce' });
	assert.ok(error);
	assert.deepEqual([error.code, error.line, error.details], ['input-type', 8, { name: 'readInteger', text: 'doce' }]);
	readable(error);
});

test('un programa sin errores de escritura da todos los de tipos, en orden', () => {
	const { errors } = analyze(p('n := 5.0;\nx := 5;\nz := 1;\nz := 2;\nwriteInteger(x);'), 'pseudocode');
	assert.deepEqual(errors.map(({ code, line }) => [code, line]), [['assign-real-to-integer', 7], ['assign-integer-to-real', 8], ['undeclared', 9], ['write-type', 11]]);
});

test('todos los mensajes tienen su caso', () => {
	const codes = Object.keys(texts.es).filter((key) => key.startsWith('programacion.error.')).map((key) => key.split('.')[2]);
	assert.deepEqual(codes.filter((code) => !seen.has(code)), []);
	assert.deepEqual([...seen].filter((code) => !codes.includes(code)), []);
});
