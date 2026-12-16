// @ts-check
// Ejecución de un programa ya comprobado. Los datos de entrada se dan al empezar, así que el resultado es
// siempre el mismo. Si se pide, guarda cada paso con el valor de las variables: con esa lista se hace la
// tabla de seguimiento y se avanza y se retrocede en el paso a paso.
//
// Es más estricto que un compilador: lo que en C da un resultado cualquiera (usar una variable sin valor,
// pasarse del rango de un entero) o para el programa sin explicación (dividir por cero) es aquí un error.

import { ProgramError } from './errors.js';
import { formatValue } from './format.js';
import { INT_MAX, INT_MIN, isReal, plainReal, showValue } from './types.js';

/** @typedef {import('./ast.js').Expression} Expression */
/** @typedef {import('./ast.js').Statement} Statement */
/** @typedef {import('./ast.js').Variable} Variable */
/** @typedef {import('./types.js').Type} Type */
/** @typedef {import('./errors.js').Position} Position */

/**
 * Cómo está el programa justo antes de ejecutar una línea (el último paso, al terminar).
 * @typedef {object} Step
 * @property {number} line
 * @property {'statement' | 'test' | 'end'} kind `test`: se comprueba una condición.
 * @property {boolean} [result] Lo que ha dado la condición.
 * @property {{ name: string; type: string; value: string | null }[]} variables `null`: sin valor todavía.
 * @property {number} output Cuánto se ha escrito ya, en caracteres.
 */
/**
 * @typedef {object} Result
 * @property {string} output
 * @property {ProgramError | null} error
 * @property {Step[]} steps Vacío si no se han pedido.
 * @property {boolean} cut Había más pasos de los que se guardan.
 */

const MAX_STEPS = 1_000_000;
const MAX_OUTPUT = 100_000;

/**
 * @param {import('./ast.js').Program} program Comprobado y sin errores.
 * @param {{ input?: string; maxSteps?: number; record?: number }} [options] `record`: cuántos pasos se
 *   guardan como mucho; 0, ninguno.
 * @returns {Result}
 */
export function execute(program, { input = '', maxSteps = MAX_STEPS, record = 0 } = {}) {
	const machine = new Machine(program, input, maxSteps, record);
	/** @type {ProgramError | null} */
	let error = null;
	try {
		machine.run();
	} catch (thrown) {
		if (!(thrown instanceof ProgramError)) throw thrown;
		error = thrown;
	}
	return { output: machine.output, error, steps: machine.steps, cut: machine.cut };
}

class Machine {
	/** @param {import('./ast.js').Program} program @param {string} input @param {number} maxSteps @param {number} record */
	constructor(program, input, maxSteps, record) {
		this.program = program;
		this.input = input.replace(/\r\n?/g, '\n');
		this.at = 0;
		this.output = '';
		this.maxSteps = maxSteps;
		this.record = record;
		this.count = 0;
		/** @type {Step[]} */
		this.steps = [];
		this.cut = false;
		/** Los valores; sin valor, `undefined`. @type {(number | string | undefined)[]} */
		this.memory = new Array(program.slots);
		/** Las variables que existen ahora. @type {Variable[]} */
		this.live = [];
		/** Las que se quedaron sin valor porque `scanf` no pudo leerlo. @type {Set<number>} */
		this.unread = new Set();
		/** Los bucles en marcha. @type {Position[]} */
		this.loops = [];
	}

	run() {
		const { program } = this;
		for (const constant of program.constants) {
			const { variable, value } = constant;
			if (variable && value) this.memory[variable.slot] = this.value(value);
		}
		if (this.record) this.live.push(...program.constants.flatMap(({ variable }) => (variable ? [variable] : [])));
		let last = program.body.position.line;
		for (const statement of program.body.body) {
			last = statement.position.line;
			if (this.statement(statement) === 'return') break;
		}
		if (this.record) this.snapshot(this.steps.at(-1)?.line ?? last, 'end');
	}

	/** @param {number} line @param {Step['kind']} kind @param {boolean} [result] */
	snapshot(line, kind, result) {
		if (this.steps.length >= this.record) {
			this.cut = true;
			return;
		}
		/** @type {Map<string, Step['variables'][number]>} */
		const variables = new Map();
		for (const { name, type, slot } of this.live) {
			const value = this.memory[slot];
			variables.set(name, { name, type: type.name, value: value === undefined ? null : showValue(type, value) });
		}
		this.steps.push({ line, kind, ...(result === undefined ? {} : { result }), variables: [...variables.values()], output: this.output.length });
	}

	/** Cuenta un paso. @param {Position} position */
	tick(position) {
		if (++this.count > this.maxSteps) {
			const loop = this.loops.at(-1) ?? position;
			throw new ProgramError('endless', loop, { steps: this.maxSteps });
		}
	}

	/** Antes de una instrucción. @param {Position} position */
	before(position) {
		this.tick(position);
		if (this.record) this.snapshot(position.line, 'statement');
	}

	/** Una condición. @param {Expression} condition @param {Position} position */
	test(condition, position) {
		this.tick(position);
		const index = this.steps.length;
		if (this.record) this.snapshot(position.line, 'test');
		const result = this.value(condition) !== 0;
		if (this.steps[index]) this.steps[index].result = result;
		return result;
	}

	// ── Instrucciones ─────────────────────────────────────────────────────────────────────────────

	/** Devuelve cómo se sale: nada, o `break`, `continue` o `return`. @param {Statement} statement @returns {'break' | 'continue' | 'return' | void} */
	statement(statement) {
		switch (statement.kind) {
			case 'declare': {
				const variable = /** @type {Variable} */ (statement.variable);
				if (statement.value) this.before(statement.position);
				const value = statement.value ? this.value(statement.value) : undefined;
				this.memory[variable.slot] = value;
				this.live.push(variable);
				return;
			}
			case 'expression':
				this.before(statement.position);
				this.value(statement.value);
				return;
			case 'block':
				return this.block(statement.body);
			case 'empty':
				return;
			case 'if':
				if (this.test(statement.condition, statement.position)) return this.block(statement.then.body);
				if (statement.otherwise) return this.block(statement.otherwise.body);
				return;
			case 'while':
				return this.loop(statement.position, () => {
					while (this.test(statement.condition, statement.position)) {
						const exit = this.block(statement.body.body);
						if (exit === 'return') return exit;
						if (exit === 'break') break;
					}
				});
			case 'do':
				return this.loop(statement.position, () => {
					do {
						const exit = this.block(statement.body.body);
						if (exit === 'return') return exit;
						if (exit === 'break') break;
					} while (this.test(statement.condition, statement.end));
				});
			case 'for':
				return this.for(statement);
			case 'count':
				return this.countLoop(statement);
			case 'switch':
				return this.choice(statement);
			case 'break':
			case 'continue':
				this.before(statement.position);
				return statement.kind;
			case 'return':
				this.before(statement.position);
				if (statement.value) this.value(statement.value);
				return 'return';
		}
	}

	/** Instrucciones en su propio ámbito: al salir, sus variables dejan de existir. @param {Statement[]} body */
	block(body) {
		const { length } = this.live;
		for (const statement of body) {
			const exit = this.statement(statement);
			if (exit) {
				this.live.length = length;
				return exit;
			}
		}
		this.live.length = length;
	}

	/** @param {Position} position @param {() => 'return' | void} body */
	loop(position, body) {
		this.loops.push(position);
		const exit = body();
		this.loops.pop();
		return exit;
	}

	/** @param {import('./ast.js').For} statement */
	for({ position, start, condition, update, body }) {
		const { length } = this.live;
		start.forEach((inner) => this.statement(inner));
		const exit = this.loop(position, () => {
			for (;;) {
				if (condition ? !this.test(condition, position) : this.tick(position)) break;
				const inner = this.block(body.body);
				if (inner === 'return') return inner;
				if (inner === 'break') break;
				if (update) {
					this.before(position);
					this.value(update);
				}
			}
		});
		this.live.length = length;
		return exit;
	}

	/**
	 * El `for` del pseudocódigo. El final y el paso se calculan una vez, al empezar. Al acabar, la variable
	 * se queda en el primer valor que se pasa del final, como en el `for` de C que hace lo mismo.
	 * @param {import('./ast.js').Count} statement
	 */
	countLoop({ position, variable, from, to, by, body }) {
		const { slot } = /** @type {Variable} */ (variable.variable);
		this.before(position);
		this.memory[slot] = this.value(from);
		const end = Number(this.value(to));
		const step = by ? Number(this.value(by)) : 1;
		if (step === 0) throw new ProgramError('for-step-zero', position);
		return this.loop(position, () => {
			for (;;) {
				this.tick(position);
				const value = Number(this.memory[slot]);
				const goes = step > 0 ? value <= end : value >= end;
				if (this.record) this.snapshot(position.line, 'test', goes);
				if (!goes) return;
				const exit = this.block(body.body);
				if (exit) return /** @type {'return'} */ (exit);
				this.memory[slot] = integer(Number(this.memory[slot]) + step, position);
			}
		});
	}

	/** @param {import('./ast.js').Switch} statement */
	choice({ position, value, cases }) {
		this.before(position);
		const chosen = this.value(value);
		let index = cases.findIndex((option) => option.value !== null && this.value(option.value) === chosen);
		if (index === -1) index = cases.findIndex((option) => option.value === null);
		if (index === -1) return;
		for (const option of cases.slice(index)) {
			const exit = this.block(option.body);
			if (exit === 'break') return;
			if (exit) return exit;
		}
	}

	// ── Expresiones ───────────────────────────────────────────────────────────────────────────────

	/** @param {Expression} node @returns {number | string} */
	value(node) {
		switch (node.kind) {
			case 'literal':
				return node.value;
			case 'name': {
				const { slot, name } = /** @type {Variable} */ (node.variable);
				const value = this.memory[slot];
				if (value === undefined) throw new ProgramError(this.unread.has(slot) ? 'unread' : 'uninitialized', node.position, { name });
				return value;
			}
			case 'unary': {
				const value = Number(this.value(node.value));
				if (node.op === '!') return value === 0 ? 1 : 0;
				if (node.op === '+') return value;
				return node.type && isReal(node.type) ? -value : integer(-value, node.position);
			}
			case 'binary':
				return this.binary(node);
			case 'cast':
				return convert(this.value(node.value), /** @type {Type} */ (node.value.type), node.to, node.position);
			case 'assign':
				return this.store(node.target, this.value(node.value));
			case 'step': {
				const old = Number(this.value(node.target));
				const type = /** @type {Type} */ (node.type);
				const next = isReal(type) ? old + node.by : integer(old + node.by, node.position);
				const stored = this.store(node.target, convert(next, INT_LIKE.has(type.kind) ? INT : type, type, node.position));
				return node.prefix ? stored : old;
			}
			case 'call':
				return this.call(node);
			case 'address':
				throw new Error('`&` solo se usa en scanf, que no lo evalúa.');
		}
	}

	/** @param {Expression} target @param {number | string} value */
	store(target, value) {
		const { slot } = /** @type {Variable} */ (/** @type {import('./ast.js').Name} */ (target).variable);
		this.memory[slot] = value;
		return value;
	}

	/** @param {import('./ast.js').Binary} node @returns {number} */
	binary({ op, left, right, type, position }) {
		// `and` y `or` no miran el segundo lado si con el primero ya se sabe el resultado.
		if (op === '&&') return this.value(left) !== 0 && this.value(right) !== 0 ? 1 : 0;
		if (op === '||') return this.value(left) !== 0 || this.value(right) !== 0 ? 1 : 0;
		const a = this.value(left);
		const b = this.value(right);
		switch (op) {
			case '==':
				return a === b ? 1 : 0;
			case '!=':
				return a !== b ? 1 : 0;
			case '<':
				return a < b ? 1 : 0;
			case '<=':
				return a <= b ? 1 : 0;
			case '>':
				return a > b ? 1 : 0;
			case '>=':
				return a >= b ? 1 : 0;
		}
		const x = Number(a);
		const y = Number(b);
		if (y === 0 && (op === '/' || op === 'div' || op === '%')) throw new ProgramError('division-by-zero', position);
		const result = op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : op === '%' ? x % y : x / y;
		if (type?.kind === 'double') return result;
		if (type?.kind === 'float') return Math.fround(result);
		return integer(Math.trunc(result), position);
	}

	// ── Entrada y salida ──────────────────────────────────────────────────────────────────────────

	/** @param {string} text @param {Position} position */
	write(text, position) {
		this.output += text;
		if (this.output.length > MAX_OUTPUT) throw new ProgramError('too-much-output', this.loops.at(-1) ?? position);
	}

	/** @param {import('./ast.js').Call} node @returns {number | string} */
	call(node) {
		const { name, args, position } = node;
		if (name === 'printf') {
			const text = this.formatted(node);
			this.write(text, position);
			return new TextEncoder().encode(text).length;
		}
		if (name === 'scanf') return this.scan(node);
		if (name.startsWith('read')) return this.read(name, position);
		const value = this.value(args[0]);
		switch (name) {
			case 'writeInteger':
			case 'writeString':
				this.write(String(value), position);
				return 0;
			case 'writeReal':
				this.write(plainReal(Number(value)), position);
				return 0;
			case 'writeChar':
				this.write(String.fromCodePoint(Number(value)), position);
				return 0;
			case 'writeBoolean':
				this.write(value ? 'true' : 'false', position);
				return 0;
			case 'integerToReal':
			case 'charToCode':
				return value;
			case 'realToInteger':
				return integer(Math.trunc(Number(value)), position);
			case 'codeToChar':
				if (Number(value) < 0 || Number(value) > 255) throw new ProgramError('char-range', position, { value });
				return value;
		}
		throw new Error(`Falta ejecutar "${name}".`);
	}

	/** @param {import('./ast.js').Call} node */
	formatted({ args, format = [] }) {
		let index = 0;
		return format
			.map((part) => {
				if (part.kind !== 'value') return part.kind === 'text' ? part.text : ' ';
				const value = this.value(args[index++]);
				return formatValue(part, part.letter === 'u' ? Number(value) >>> 0 : value);
			})
			.join('');
	}

	/** Lee un dato en pseudocódigo: lo siguiente que no sea espacio; `readString`, hasta el final de la línea. @param {string} name @param {Position} position */
	read(name, position) {
		const take = (/** @type {RegExp} */ pattern) => {
			pattern.lastIndex = this.at;
			const found = pattern.exec(this.input)?.[0] ?? '';
			this.at += found.length;
			return found;
		};
		take(/\s*/y);
		if (this.at >= this.input.length) throw new ProgramError('input-end', position, { name });
		if (name === 'readString') return take(/[^\n]*/y).trimEnd();
		if (name === 'readChar') return /** @type {number} */ (take(/[^]/uy).codePointAt(0));
		const text = take(/\S+/y);
		const fail = () => new ProgramError('input-type', position, { name, text });
		if (name === 'readBoolean') {
			if (text !== 'true' && text !== 'false') throw fail();
			return text === 'true' ? 1 : 0;
		}
		if (!(name === 'readInteger' ? /^[+-]?\d+$/ : /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/).test(text)) throw fail();
		return name === 'readInteger' ? integer(Number(text), position) : Number(text);
	}

	/**
	 * `scanf`: devuelve cuántos datos ha leído, o -1 si ya no quedaba nada. Si un dato no es lo que se espera,
	 * lo deja sin leer y las variables que faltan se quedan como estaban.
	 * @param {import('./ast.js').Call} node
	 */
	scan({ args, format = [], position }) {
		let done = 0;
		const stop = (/** @type {boolean} */ end) => {
			for (const arg of args.slice(done)) {
				const { slot } = /** @type {Variable} */ (/** @type {import('./ast.js').Name} */ (arg).variable);
				if (this.memory[slot] === undefined) this.unread.add(slot);
			}
			return end && done === 0 ? -1 : done;
		};
		const spaces = () => {
			while (/\s/.test(this.input[this.at] ?? '')) this.at++;
		};
		for (const part of format) {
			if (part.kind === 'space') {
				spaces();
				continue;
			}
			if (part.kind === 'text') {
				for (const char of part.text) {
					if (this.at >= this.input.length) return stop(true);
					if (!this.input.startsWith(char, this.at)) return stop(false);
					this.at += char.length;
				}
				continue;
			}
			if (part.letter !== 'c') spaces();
			if (this.at >= this.input.length) return stop(true);
			let value;
			if (part.letter === 'c') {
				value = /** @type {number} */ (this.input.codePointAt(this.at++));
				if (value > 127) throw new ProgramError('char-range', position, { value });
			} else {
				const real = part.letter === 'f' || part.letter === 'lf';
				const pattern = real ? /[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/y : /[+-]?\d+/y;
				pattern.lastIndex = this.at;
				const text = pattern.exec(this.input)?.[0];
				if (text === undefined) return stop(false);
				this.at += text.length;
				value = real ? Number(text) : integer(Number(text), position);
				if (part.letter === 'f') value = Math.fround(value);
			}
			this.store(args[done], value);
			done++;
		}
		return done;
	}
}

const INT = /** @type {Type} */ ({ kind: 'int', name: 'int' });
const INT_LIKE = new Set(['int', 'char', 'bool', 'enum']);

/** Un entero, si cabe. @param {number} value @param {Position} position */
function integer(value, position) {
	if (!(value >= INT_MIN && value <= INT_MAX)) throw new ProgramError('overflow', position);
	// Quita el cero negativo.
	return value | 0;
}

/** @param {number | string} value @param {Type} from @param {Type} to @param {Position} position @returns {number | string} */
function convert(value, from, to, position) {
	const number = Number(value);
	switch (to.kind) {
		case 'float':
			return Math.fround(number);
		case 'double':
			return number;
		case 'bool':
			return number === 0 ? 0 : 1;
		case 'char': {
			const code = isReal(from) ? Math.trunc(number) : number;
			if (!(code >= 0 && code <= 127)) throw new ProgramError('char-range', position, { value: code });
			return code;
		}
		default:
			return isReal(from) ? integer(Math.trunc(number), position) : number;
	}
}
