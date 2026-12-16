// @ts-check
// Comprobación de un programa ya leído, antes de ejecutarlo: variables declaradas, tipos y llamadas.
// Completa el árbol: pone el tipo a cada expresión, une cada nombre con su variable y añade las
// conversiones que C hace solas. Sigue después de un error, para dar todos a la vez.
//
// El pseudocódigo no mezcla tipos: para operar un entero con un real hay que convertirlo. C sí mezcla, y
// de lo que suele ser un fallo se avisa (`warnings`).

import { closest, ProgramError } from './errors.js';
import { parseFormat } from './format.js';
import { C, isReal, PSEUDO, sameType, UNKNOWN } from './types.js';

/** @typedef {import('./ast.js').Expression} Expression */
/** @typedef {import('./ast.js').Statement} Statement */
/** @typedef {import('./ast.js').Variable} Variable */
/** @typedef {import('./ast.js').Program} Program */
/** @typedef {import('./types.js').Type} Type */
/** @typedef {import('./errors.js').Position} Position */

/** Las funciones y acciones del pseudocódigo: lo que reciben y lo que devuelven. @type {Record<string, { takes: Type[]; gives: Type | null }>} */
const BUILTIN = {
	readInteger: { takes: [], gives: PSEUDO.integer },
	readReal: { takes: [], gives: PSEUDO.real },
	readChar: { takes: [], gives: PSEUDO.char },
	readString: { takes: [], gives: PSEUDO.string },
	readBoolean: { takes: [], gives: PSEUDO.boolean },
	writeInteger: { takes: [PSEUDO.integer], gives: null },
	writeReal: { takes: [PSEUDO.real], gives: null },
	writeChar: { takes: [PSEUDO.char], gives: null },
	writeString: { takes: [PSEUDO.string], gives: null },
	writeBoolean: { takes: [PSEUDO.boolean], gives: null },
	integerToReal: { takes: [PSEUDO.integer], gives: PSEUDO.real },
	realToInteger: { takes: [PSEUDO.real], gives: PSEUDO.integer },
	charToCode: { takes: [PSEUDO.char], gives: PSEUDO.integer },
	codeToChar: { takes: [PSEUDO.integer], gives: PSEUDO.char },
};

/** Funciones de C que existen, pero no entran (todavía). */
const C_LIBRARY = new Set([
	'puts', 'putchar', 'getchar', 'gets', 'fgets', 'fputs', 'fprintf', 'sprintf', 'snprintf', 'sscanf', 'fscanf', 'fopen', 'fclose', 'fflush',
	'malloc', 'calloc', 'realloc', 'free', 'exit', 'abs', 'rand', 'srand', 'atoi', 'atof', 'system', 'sqrt', 'pow', 'fabs', 'floor', 'ceil', 'round',
	'sin', 'cos', 'tan', 'exp', 'log', 'log10', 'fmod', 'strlen', 'strcpy', 'strncpy', 'strcmp', 'strncmp', 'strcat', 'strchr', 'strstr', 'memset', 'memcpy',
	'toupper', 'tolower', 'isalpha', 'isdigit', 'isspace', 'isupper', 'islower', 'isalnum', 'time',
]);

/**
 * Comprueba el programa y lo completa.
 * @param {Program} program @returns {{ errors: ProgramError[]; warnings: ProgramError[] }}
 */
export function check(program) {
	const checker = new Checker(program);
	checker.run();
	return { errors: checker.errors, warnings: checker.warnings.sort((a, b) => a.line - b.line || a.column - b.column) };
}

class Checker {
	/** @param {Program} program */
	constructor(program) {
		this.program = program;
		this.isC = program.language === 'c';
		/** @type {ProgramError[]} */
		this.errors = [];
		this.warnings = [...program.warnings];
		/** Los nombres visibles, del ámbito más interior al más exterior. @type {Map<string, Variable | { type: Type; value: number }>[]} */
		this.scopes = [new Map()];
		/** Nombres que ya han dado el error de no estar declarados. @type {Set<string>} */
		this.unknown = new Set();
		this.slots = 0;
		/** Dónde se está, para `break` y `continue`. @type {('loop' | 'switch')[]} */
		this.inside = [];
	}

	run() {
		const { program } = this;
		for (const type of program.enums) {
			for (const [value, name] of /** @type {string[]} */ (type.values).entries()) {
				if (this.scopes[0].has(name)) this.error('duplicate', program.body.position, { name });
				this.scopes[0].set(name, { type, value });
			}
		}
		for (const constant of program.constants) this.statement(constant);
		// En pseudocódigo, las variables están en el mismo ámbito que las constantes.
		if (this.isC) this.statement(program.body);
		else program.body.body.forEach((statement) => this.statement(statement));
		program.slots = this.slots;
	}

	/** @param {string} code @param {Position} position @param {Record<string, string | number>} [details] */
	error(code, position, details) {
		this.errors.push(new ProgramError(code, position, details));
	}

	/** @param {string} code @param {Position} position @param {Record<string, string | number>} [details] */
	warn(code, position, details) {
		this.warnings.push(new ProgramError(code, position, details));
	}

	/** @param {() => void} inside */
	scope(inside) {
		this.scopes.unshift(new Map());
		inside();
		this.scopes.shift();
	}

	/** @param {string} name */
	find(name) {
		for (const scope of this.scopes) {
			const found = scope.get(name);
			if (found) return found;
		}
		return null;
	}

	// ── Instrucciones ─────────────────────────────────────────────────────────────────────────────

	/** @param {Statement} statement */
	statement(statement) {
		switch (statement.kind) {
			case 'declare':
				return this.declare(statement);
			case 'expression':
				return this.expressionStatement(statement);
			case 'block':
				return this.scope(() => statement.body.forEach((inner) => this.statement(inner)));
			case 'empty':
				return;
			case 'if':
				statement.condition = this.condition(statement.condition);
				this.emptyBody(statement.then, 'if', statement.position);
				this.statement(statement.then);
				if (statement.otherwise) {
					this.emptyBody(statement.otherwise, 'else', statement.otherwise.position);
					this.statement(statement.otherwise);
				}
				return;
			case 'while':
				statement.condition = this.condition(statement.condition);
				this.emptyBody(statement.body, 'while', statement.position);
				return this.loopBody(statement.body);
			case 'do':
				this.loopBody(statement.body);
				statement.condition = this.condition(statement.condition);
				return;
			case 'count':
				return this.count(statement);
			case 'for':
				return this.scope(() => {
					statement.start.forEach((inner) => this.statement(inner));
					if (statement.condition) statement.condition = this.condition(statement.condition);
					if (statement.update) {
						statement.update = this.whole(statement.update);
						this.useless(statement.update);
					}
					this.emptyBody(statement.body, 'for', statement.position);
					this.loopBody(statement.body);
				});
			case 'switch':
				return this.choice(statement);
			case 'break':
				if (this.inside.length === 0) this.error('break-alone', statement.position);
				return;
			case 'continue':
				if (!this.inside.includes('loop')) this.error('continue-alone', statement.position);
				return;
			case 'return':
				// Por ahora solo hay `main`.
				if (!statement.value) return this.error('return-empty', statement.position);
				statement.value = this.convert(this.value(statement.value), C.int);
		}
	}

	/** @param {import('./ast.js').Declare} statement */
	declare(statement) {
		const { name, declared, position, constant } = statement;
		if (statement.value) {
			statement.value = this.assignable(this.whole(statement.value), declared, position, name);
		} else if (constant && this.isC) {
			this.error('const-empty', position, { name });
		}
		if (constant && !this.isC && statement.value && !isConstant(statement.value)) this.error('const-value', position, { name });
		if (!this.isC && Object.hasOwn(BUILTIN, name)) this.error('name-taken', position, { name });
		if (this.scopes[0].has(name) || (!this.isC && this.find(name))) this.error('duplicate', position, { name });
		statement.variable = { name, type: declared, constant, slot: this.slots++, position };
		this.scopes[0].set(name, statement.variable);
	}

	/** @param {import('./ast.js').ExpressionStatement} statement */
	expressionStatement(statement) {
		const { value, position } = statement;
		if (!this.isC && value.kind === 'call') {
			// Una función sola en una línea: lo que devuelve se pierde.
			statement.value = this.call(value, true);
			return;
		}
		statement.value = this.whole(value);
		if (this.isC) this.useless(statement.value, position);
	}

	/** Avisa de una expresión que no hace nada: `x == 5;`. @param {Expression} value */
	useless(value, position = value.position) {
		if (value.type === UNKNOWN || ['assign', 'step', 'call'].includes(value.kind)) return;
		if (value.kind === 'binary' && value.op === '==') this.warn('useless-comparison', value.position);
		else this.warn('useless', position);
	}

	/** `if (x > 0);`: el `;` es todo lo que depende de la condición. @param {import('./ast.js').Block} body @param {string} what @param {Position} position */
	emptyBody(body, what, position) {
		if (body.body.length === 1 && body.body[0].kind === 'empty') this.warn('empty-body', position, { what });
	}

	/** @param {Statement} body */
	loopBody(body) {
		this.inside.push('loop');
		this.statement(body);
		this.inside.pop();
	}

	/** @param {import('./ast.js').Count} statement */
	count(statement) {
		const { variable, position } = statement;
		statement.variable = /** @type {import('./ast.js').Name} */ (this.target(variable));
		const { type = UNKNOWN } = statement.variable;
		if (type !== UNKNOWN && type.kind !== 'int') this.error('for-variable', variable.position, { name: variable.name, found: type.name });
		for (const part of /** @type {const} */ (['from', 'to', 'by'])) {
			const value = statement[part];
			if (!value) continue;
			const checked = this.value(value);
			if (checked.type && checked.type !== UNKNOWN && checked.type.kind !== 'int') this.error('for-bounds', value.position, { found: checked.type.name });
			statement[part] = checked;
		}
		const { by } = statement;
		if (by?.kind === 'literal' && by.value === 0) this.error('for-step-zero', position);
		this.loopBody(statement.body);
	}

	/** @param {import('./ast.js').Switch} statement */
	choice(statement) {
		statement.value = this.whole(statement.value);
		const { type = UNKNOWN } = statement.value;
		if (isReal(type) || type.kind === 'string') this.error('switch-type', statement.position, { found: type.name });
		/** @type {Set<number | string>} */
		const seen = new Set();
		this.inside.push('switch');
		statement.cases.forEach((option, index) => {
			const { position } = option;
			if (option.value === null) {
				if (seen.has('default')) this.error('case-repeated', position, { value: 'default' });
				seen.add('default');
			} else {
				option.value = this.value(option.value);
				const value = constantValue(option.value);
				if (value === null) {
					if (option.value.type !== UNKNOWN) this.error('case-constant', position);
				} else {
					if (seen.has(value)) this.error('case-repeated', position, { value });
					seen.add(value);
				}
			}
			this.scope(() => option.body.forEach((inner) => this.statement(inner)));
			// Sin `break`, sigue con el caso de abajo. Varios `case` seguidos para lo mismo no avisan.
			const last = option.body.at(-1);
			if (last && index < statement.cases.length - 1 && !leaves(last)) this.warn('case-without-break', position);
		});
		this.inside.pop();
	}

	/** @param {Expression} expression */
	condition(expression) {
		const value = this.whole(expression);
		const { type = UNKNOWN } = value;
		if (type === UNKNOWN) return value;
		if (this.isC) {
			if (value.kind === 'assign' && value.op === null) this.warn('assign-in-condition', value.position);
			if (type.kind === 'string') this.error('condition-type', value.position, { found: type.name });
		} else if (type.kind !== 'bool') {
			this.error('condition-type', value.position, { found: type.name });
		}
		return value;
	}

	// ── Expresiones ───────────────────────────────────────────────────────────────────────────────

	/** Una expresión entera, con lo que hay que mirar en ella de una vez. @param {Expression} expression */
	whole(expression) {
		const value = this.value(expression);
		if (this.isC) this.sequence(value);
		return value;
	}

	/** @param {Expression} expression @returns {Expression} */
	value(expression) {
		switch (expression.kind) {
			case 'literal':
				return expression;
			case 'name':
				return this.name(expression);
			case 'unary':
				return this.unary(expression);
			case 'binary':
				return this.binary(expression);
			case 'call':
				return this.call(expression, false);
			case 'cast': {
				const value = this.value(expression.value);
				if (value.type?.kind === 'string') this.error('cast-string', expression.position);
				return { ...expression, value, type: expression.to };
			}
			case 'assign':
				return this.assign(expression);
			case 'step': {
				const target = this.target(expression.target);
				return { ...expression, target, type: target.type };
			}
			case 'address':
				this.error('address', expression.position);
				return { ...expression, type: UNKNOWN };
		}
	}

	/** @param {import('./ast.js').Name} expression @returns {Expression} */
	name(expression) {
		const { name, position } = expression;
		const found = this.find(name);
		if (!found) {
			this.undeclared(name, position);
			return { ...expression, type: UNKNOWN };
		}
		if ('value' in found) return { kind: 'literal', position, type: found.type, value: found.value };
		return { ...expression, variable: found, type: found.type };
	}

	/** @param {string} name @param {Position} position */
	undeclared(name, position) {
		if (this.unknown.has(name)) return;
		this.unknown.add(name);
		if (this.isC && (name === 'true' || name === 'false')) return this.error('needs-include', position, { name, header: 'stdbool.h' });
		if (!this.isC && Object.hasOwn(BUILTIN, name)) return this.error('call-parentheses', position, { name });
		const guess = closest(name, this.scopes.flatMap((scope) => [...scope.keys()]));
		if (guess) this.error('undeclared-guess', position, { name, guess });
		else this.error('undeclared', position, { name });
	}

	/** Lo que recibe un valor: una variable que no sea constante. @param {Expression} expression @returns {Expression} */
	target(expression) {
		if (expression.kind !== 'name') {
			this.error('assign-target', expression.position);
			return { ...expression, type: UNKNOWN };
		}
		const found = this.name(expression);
		if (found.kind === 'literal' || (found.kind === 'name' && found.variable?.constant)) {
			this.error('assign-constant', expression.position, { name: expression.name });
			return { ...expression, type: UNKNOWN };
		}
		return found;
	}

	/** @param {import('./ast.js').Assign} expression @returns {Expression} */
	assign(expression) {
		const { op, position } = expression;
		const target = this.target(expression.target);
		const { type = UNKNOWN } = target;
		const name = expression.target.kind === 'name' ? expression.target.name : '';
		if (op === null) {
			return { ...expression, target, value: this.assignable(this.value(expression.value), type, position, name), type };
		}
		// `x += y` es `x = x + y`, con las mismas conversiones.
		const sum = this.operate({ kind: 'binary', op, text: op, position, left: target, right: this.value(expression.value) });
		return { ...expression, op: null, target, value: this.convert(sum, type), type };
	}

	/**
	 * Un valor que se guarda en una variable (o constante) de un tipo.
	 * @param {Expression} value @param {Type} type @param {Position} position @param {string} name
	 */
	assignable(value, type, position, name) {
		const { type: found = UNKNOWN } = value;
		if (type === UNKNOWN || found === UNKNOWN) return value;
		if (this.isC) {
			if (found.kind === 'string') {
				this.error(type.kind === 'char' ? 'char-from-string' : 'assign-type', value.position, { name, expected: type.name, found: found.name });
				return value;
			}
			// `float media = 5 / 2;`: la división ya ha perdido los decimales.
			if (isReal(type) && value.kind === 'binary' && value.op === '/' && !isReal(found)) this.warn('integer-division', value.position);
			return this.convert(value, type);
		}
		if (sameType(found, type)) return value;
		if (type.kind === 'double' && found.kind === 'int') this.error('assign-integer-to-real', position, { name });
		else if (type.kind === 'int' && found.kind === 'double') this.error('assign-real-to-integer', position, { name });
		else this.error('assign-type', position, { name, expected: type.name, found: found.name });
		return value;
	}

	/** La conversión que C hace sola. @param {Expression} value @param {Type} to @returns {Expression} */
	convert(value, to) {
		const { type = UNKNOWN } = value;
		if (type === UNKNOWN || to === UNKNOWN || type.kind === to.kind) return value;
		return { kind: 'cast', to, written: false, position: value.position, value, type: to };
	}

	/** @param {import('./ast.js').Unary} expression @returns {Expression} */
	unary(expression) {
		const { op, text, position } = expression;
		const value = this.value(expression.value);
		const { type = UNKNOWN } = value;
		if (type === UNKNOWN) return { ...expression, value, type };
		if (this.isC) {
			if (type.kind === 'string') this.error('operand-type', position, { op: text, found: type.name });
			if (op === '!') return { ...expression, value, type: C.int };
			const promoted = isReal(type) ? type : C.int;
			return { ...expression, value: this.convert(value, promoted), type: promoted };
		}
		const right = op === '!' ? type.kind === 'bool' : type.kind === 'int' || type.kind === 'double';
		if (right) return { ...expression, value, type };
		// `not a = b` niega solo `a`: hacen falta paréntesis.
		this.error(op === '!' ? 'not-type' : 'operand-type', position, { op: text, found: type.name });
		return { ...expression, value, type: UNKNOWN };
	}

	/** @param {import('./ast.js').Binary} expression @returns {Expression} */
	binary(expression) {
		return this.operate({ ...expression, left: this.value(expression.left), right: this.value(expression.right) });
	}

	/** Comprueba los dos lados de un operador, ya comprobados. @param {import('./ast.js').Binary} expression @returns {Expression} */
	operate(expression) {
		const { op, text, position, left, right } = expression;
		const { type: a = UNKNOWN } = left;
		const { type: b = UNKNOWN } = right;
		const isComparison = ['==', '!=', '<', '<=', '>', '>='].includes(op);
		const isLogic = op === '&&' || op === '||';
		if (a === UNKNOWN || b === UNKNOWN) return { ...expression, type: !this.isC && (isComparison || isLogic) ? PSEUDO.boolean : UNKNOWN };
		const chained = isComparison && [left, right].some((side) => side.kind === 'binary' && ['<', '<=', '>', '>='].includes(side.op)) && op !== '==' && op !== '!=';

		if (this.isC) {
			if (a.kind === 'string' || b.kind === 'string') {
				this.error('string-operator', position, { op: text });
				return { ...expression, type: UNKNOWN };
			}
			if (isLogic) return { ...expression, type: C.int };
			if (chained) this.warn('chained', position);
			// Como en C: si hay un `double`, los dos lo son; si no, un `float`; si no, enteros.
			const common = [a, b].some(({ kind }) => kind === 'double') ? C.double : [a, b].some(({ kind }) => kind === 'float') ? C.float : C.int;
			if (op === '%' && common !== C.int) {
				this.error('mod-real', position, { op: text });
				return { ...expression, type: UNKNOWN };
			}
			// `5 / 2 * 1.5`: la división ya se ha hecho entre enteros.
			for (const side of [left, right]) {
				if (common !== C.int && side.kind === 'binary' && side.op === '/' && side.type?.kind === 'int') this.warn('integer-division', side.position);
			}
			return { ...expression, left: this.convert(left, common), right: this.convert(right, common), type: isComparison ? C.int : common };
		}

		const fail = (/** @type {string} */ code) => {
			this.error(code, position, { op: text, left: a.name, right: b.name });
			return { ...expression, type: isComparison || isLogic ? PSEUDO.boolean : UNKNOWN };
		};
		if (isLogic) return a.kind === 'bool' && b.kind === 'bool' ? { ...expression, type: PSEUDO.boolean } : fail('logic-types');
		if (chained) return fail('chained-types');
		if ((a.kind === 'int' && b.kind === 'double') || (a.kind === 'double' && b.kind === 'int')) return fail('mixed-types');
		if (!sameType(a, b)) return fail('different-types');
		if (isComparison) return { ...expression, type: PSEUDO.boolean };
		if (a.kind !== 'int' && a.kind !== 'double') return fail(a.kind === 'string' ? 'string-operator' : 'arithmetic-types');
		if (op === '/' && a.kind === 'int') return fail('slash-integers');
		if ((op === 'div' || op === '%') && a.kind === 'double') return fail('div-reals');
		return { ...expression, type: a };
	}

	// ── Llamadas ──────────────────────────────────────────────────────────────────────────────────

	/** @param {import('./ast.js').Call} expression @param {boolean} alone Está sola en una línea. @returns {Expression} */
	call(expression, alone) {
		const { name, position, args } = expression;
		if (this.isC) {
			if (name === 'printf' || name === 'scanf') return this.console(expression, name);
			args.forEach((arg) => arg.kind !== 'address' && this.value(arg));
			const guess = closest(name, ['printf', 'scanf']);
			if (Object.hasOwn(BUILTIN, name)) this.error('function-from-pseudocode', position, { name, use: name.startsWith('read') ? 'scanf' : name.startsWith('write') ? 'printf' : '(int), (float)…' });
			else if (C_LIBRARY.has(name)) this.error('outside-function', position, { name });
			else if (guess) this.error('unknown-function-guess', position, { name, guess });
			else this.error('unknown-function', position, { name });
			return { ...expression, type: UNKNOWN };
		}
		const known = Object.hasOwn(BUILTIN, name) ? BUILTIN[name] : null;
		if (!known) {
			args.forEach((arg) => this.value(arg));
			const guess = closest(name, Object.keys(BUILTIN));
			if (name === 'printf' || name === 'scanf') this.error('function-from-c', position, { name, use: name === 'printf' ? 'writeInteger, writeString…' : 'readInteger, readReal…' });
			else if (guess) this.error('unknown-function-guess', position, { name, guess });
			else this.error('unknown-function', position, { name });
			return { ...expression, type: UNKNOWN };
		}
		const type = known.gives ?? UNKNOWN;
		if (known.gives && alone) this.error('result-lost', position, { name });
		if (!known.gives && !alone) this.error('no-result', position, { name });
		if (args.length !== known.takes.length) {
			const [first, second] = args;
			if (name.startsWith('read')) this.error('read-arguments', position, { name });
			else if (args.length === 2 && first.kind === 'literal' && second.kind === 'literal' && first.type.kind === 'int' && second.type.kind === 'int') {
				this.error('decimal-comma', first.position, { text: `${first.value},${second.value}`, expected: `${first.value}.${second.value}` });
			} else this.error('argument-count', position, { name, expected: known.takes.length, found: args.length });
			return { ...expression, type };
		}
		const checked = args.map((arg, index) => {
			const value = this.value(arg);
			const { type: found = UNKNOWN } = value;
			const expected = known.takes[index];
			if (found === UNKNOWN || sameType(found, expected)) return value;
			const write = Object.keys(BUILTIN).find((other) => other.startsWith('write') && sameType(BUILTIN[other].takes[0], found));
			if (name.startsWith('write') && write) this.error('write-type', arg.position, { name, expected: expected.name, found: found.name, use: write });
			else this.error('argument-type', arg.position, { name, expected: expected.name, found: found.name });
			return value;
		});
		return { ...expression, args: checked, type };
	}

	/** `printf` y `scanf`. @param {import('./ast.js').Call} expression @param {'printf' | 'scanf'} name @returns {Expression} */
	console(expression, name) {
		const { position } = expression;
		const [first, ...args] = expression.args;
		if (!this.program.includes.has('stdio.h') && !this.unknown.has(name)) {
			this.unknown.add(name);
			this.error('needs-include', position, { name, header: 'stdio.h' });
		}
		const result = { ...expression, type: C.int };
		if (first?.kind !== 'literal' || first.type.kind !== 'string') {
			this.error('format-first', position, { name });
			return result;
		}
		try {
			result.format = parseFormat(String(first.value), name, first.position);
		} catch (error) {
			if (!(error instanceof ProgramError)) throw error;
			this.errors.push(error);
			return result;
		}
		const conversions = result.format.filter((part) => part.kind === 'value');
		if (conversions.length !== args.length) {
			this.error(conversions.length > args.length ? 'format-missing' : 'format-extra', position, { name, formats: conversions.length, values: args.length });
			args.forEach((arg) => arg.kind !== 'address' && this.value(arg));
			return result;
		}
		// Un salto de línea o un espacio al final deja a `scanf` esperando más datos.
		if (name === 'scanf' && result.format.at(-1)?.kind === 'space') this.warn('scanf-trailing', first.position);
		result.args = args.map((arg, index) => (name === 'printf' ? this.printed(arg, conversions[index]) : this.read(arg, conversions[index])));
		return result;
	}

	/** @param {Expression} arg @param {import('./format.js').Conversion} conversion */
	printed(arg, conversion) {
		if (arg.kind === 'address') {
			this.target(arg.target);
			this.error('printf-address', arg.position);
			return arg;
		}
		const value = this.value(arg);
		const { type = UNKNOWN } = value;
		if (type === UNKNOWN) return value;
		const { letter } = conversion;
		const right = letter === 's' ? type.kind === 'string' : letter === 'f' || letter === 'lf' ? isReal(type) : type.kind !== 'string' && !isReal(type);
		if (!right) this.error('format-type', arg.position, { format: conversion.text, found: type.name, use: formatFor(type) });
		return value;
	}

	/** @param {Expression} arg @param {import('./format.js').Conversion} conversion */
	read(arg, conversion) {
		if (arg.kind !== 'address') {
			const value = this.value(arg);
			if (value.kind === 'name') this.error('scanf-address', arg.position, { name: value.name });
			else if (value.type !== UNKNOWN) this.error('scanf-target', arg.position);
			return value;
		}
		const target = this.target(arg.target);
		const { type = UNKNOWN } = target;
		if (type === UNKNOWN) return target;
		const { letter } = conversion;
		/** @type {Record<string, string[]>} */
		const accepts = { d: ['int', 'enum'], u: ['enum'], f: ['float'], lf: ['double'], c: ['char'], s: [] };
		if (letter === 's') this.error('outside', arg.position, { feature: 'strings' });
		else if (!accepts[letter].includes(type.kind)) {
			if (type.kind === 'bool') this.error('scanf-bool', arg.position);
			else this.error('format-type', arg.position, { format: conversion.text, found: type.name, use: formatFor(type, true) });
		}
		return target;
	}

	/**
	 * C no dice en qué orden se calculan las partes de una expresión: si una variable cambia con `++` (o con
	 * una asignación) y se usa en otra parte de la misma, el resultado no está definido.
	 * @param {Expression} expression
	 */
	sequence(expression) {
		/** @typedef {{ changes: Map<Variable, Position>; reads: Set<Variable> }} Use */
		/** @param {Use[]} uses @param {boolean} ordered @returns {Use} */
		const join = (uses, ordered) => {
			/** @type {Use} */
			const all = { changes: new Map(), reads: new Set() };
			for (const use of uses) {
				for (const [variable, position] of use.changes) {
					if (!ordered && (all.changes.has(variable) || all.reads.has(variable))) clash(variable, position);
					all.changes.set(variable, position);
				}
				for (const variable of use.reads) {
					const changed = all.changes.get(variable);
					if (!ordered && changed && !use.changes.has(variable)) clash(variable, changed);
					all.reads.add(variable);
				}
			}
			return all;
		};
		/** @type {Set<Variable>} */
		const told = new Set();
		const clash = (/** @type {Variable} */ variable, /** @type {Position} */ position) => {
			if (told.has(variable)) return;
			told.add(variable);
			this.error('unsequenced', position, { name: variable.name });
		};
		/** @param {Expression} node @returns {Use} */
		const visit = (node) => {
			switch (node.kind) {
				case 'name':
					return { changes: new Map(), reads: new Set(node.variable ? [node.variable] : []) };
				case 'unary':
				case 'cast':
					return visit(node.value);
				case 'binary':
					return join([visit(node.left), visit(node.right)], node.op === '&&' || node.op === '||');
				case 'call':
					// Las variables que lee `scanf` cambian dentro de la llamada.
					return node.name === 'scanf' ? join([], true) : join(node.args.map(visit), false);
				case 'step':
					return { changes: new Map(node.target.kind === 'name' && node.target.variable ? [[node.target.variable, node.position]] : []), reads: new Set() };
				case 'assign': {
					const use = visit(node.value);
					const variable = node.target.kind === 'name' ? node.target.variable : undefined;
					if (!variable) return use;
					// `x = x + 1` está bien: primero se calcula y después se guarda. `x = x++`, no.
					if (use.changes.has(variable)) clash(variable, node.position);
					use.changes.set(variable, node.position);
					return use;
				}
				default:
					return { changes: new Map(), reads: new Set() };
			}
		};
		visit(expression);
	}
}

/** El formato que le toca a un tipo. @param {Type} type */
function formatFor(type, reading = false) {
	switch (type.kind) {
		case 'float':
			return '%f';
		case 'double':
			return reading ? '%lf' : '%f';
		case 'char':
			return '%c';
		case 'string':
			return '%s';
		default:
			return '%d';
	}
}

/** ¿Se sale del `switch` siempre al llegar aquí? @param {Statement} statement @returns {boolean} */
function leaves(statement) {
	if (['break', 'continue', 'return'].includes(statement.kind)) return true;
	if (statement.kind === 'block') return statement.body.length > 0 && leaves(/** @type {Statement} */ (statement.body.at(-1)));
	return statement.kind === 'if' && statement.otherwise !== null && leaves(statement.then) && leaves(statement.otherwise);
}

/** ¿Se sabe sin ejecutar el programa? @param {Expression} value @returns {boolean} */
function isConstant(value) {
	switch (value.kind) {
		case 'literal':
			return true;
		case 'name':
			return value.variable?.constant ?? true;
		case 'unary':
		case 'cast':
			return isConstant(value.value);
		case 'binary':
			return isConstant(value.left) && isConstant(value.right);
		case 'call':
			return !value.name.startsWith('read') && value.args.every(isConstant);
		default:
			return false;
	}
}

/** El valor de un `case`: un literal, con signo o sin él. @param {Expression} value @returns {number | null} */
function constantValue(value) {
	if (value.kind === 'literal' && typeof value.value === 'number' && !isReal(value.type)) return value.value;
	if (value.kind === 'cast' && !value.written) return constantValue(value.value);
	if (value.kind === 'unary' && value.op !== '!') {
		const inner = constantValue(value.value);
		return inner === null ? null : value.op === '-' ? -inner : inner;
	}
	return null;
}
