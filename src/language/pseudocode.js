// @ts-check
// Lectura del pseudocódigo de la asignatura:
//
//     const
//       TAX: real = 0.21;
//     end const
//     algorithm price
//       var
//         base: real;
//       end var
//       base := readReal();              { un comentario }
//       writeReal(base * (1.0 + TAX));
//     end algorithm
//
// Con el teclado valen también `<>` y `!=` por ≠, `<=` por ≤ y `>=` por ≥. Lo que se escribe como en C
// (`==`, `&&`, `++`…) da un error que dice cómo es aquí.

import { closest, ProgramError } from './errors.js';
import { Reader, readNumber, readQuoted, Tokens } from './lexer.js';
import { PSEUDO } from './types.js';

/** @typedef {import('./lexer.js').Token} Token */
/** @typedef {import('./ast.js').Expression} Expression */
/** @typedef {import('./ast.js').Statement} Statement */
/** @typedef {import('./ast.js').Block} Block */
/** @typedef {import('./types.js').Type} Type */

const KEYWORDS = [
	'algorithm', 'end', 'const', 'type', 'var', 'if', 'then', 'else', 'while', 'do', 'for', 'to', 'step',
	'and', 'or', 'not', 'div', 'mod', 'true', 'false',
	'record', 'vector', 'of', 'pointer', 'null', 'function', 'action', 'return', 'in', 'out', 'inout',
	'integer', 'real', 'char', 'boolean', 'string',
];
const RESERVED = new Set(KEYWORDS);

/** Lo que aún no entra, con el nombre de qué es. @type {Record<string, string>} */
const OUTSIDE = { record: 'records', vector: 'vectors', pointer: 'pointers', null: 'pointers', function: 'functions', action: 'functions', return: 'functions' };

/** Lo que es de C y cómo se escribe aquí. @type {Record<string, string>} */
const FROM_C = { '==': '=', '&&': 'and', '||': 'or', '!': 'not', '%': 'mod' };

/** @type {Record<string, string>} */
const SIGNS = { '≠': '!=', '<>': '!=', '!=': '!=', '≤': '<=', '<=': '<=', '≥': '>=', '>=': '>=' };

/** Los operadores de dos lados, de menor a mayor prioridad. @type {Record<string, string>[]} */
const LEVELS = [{ or: '||' }, { and: '&&' }, { '=': '==', '<': '<', '>': '>', ...SIGNS }, { '+': '+', '-': '-' }, { '*': '*', '/': '/', div: 'div', mod: '%' }];

/** @param {string} source @returns {Tokens} */
function tokenize(source) {
	const reader = new Reader(source);
	/** @type {Token[]} */
	const tokens = [];
	for (;;) {
		reader.match(/\s+/y);
		if (reader.done) break;
		const { position } = reader;
		const char = reader.peek();
		const two = reader.peek(2);
		// `tDay = { MONDAY, TUESDAY }`: detrás de un igual dentro de `type`, las llaves son un enumerado.
		if (char === '{' && !opensEnum(tokens)) {
			if (reader.match(/\{[^}]*\}/y) === null) throw new ProgramError('comment-unclosed', position);
			continue;
		}
		if (two === '//' || two === '/*') throw new ProgramError('comment-from-c', position, { found: two });
		if (char === '"' || char === "'") {
			tokens.push(readQuoted(reader));
			continue;
		}
		if (/\d/.test(char)) {
			tokens.push(readNumber(reader, false));
			continue;
		}
		const word = reader.match(/[\p{L}_][\p{L}\p{N}_]*/uy);
		if (word !== null) {
			if (!/^\w+$/.test(word)) throw new ProgramError('name-letters', position, { text: word });
			if (!RESERVED.has(word) && RESERVED.has(word.toLowerCase())) {
				throw new ProgramError('keyword-case', position, { text: word, expected: word.toLowerCase() });
			}
			tokens.push({ kind: 'word', text: word, position, after: reader.position });
			continue;
		}
		if (two === '++' || two === '--') throw new ProgramError('increment-from-c', position, { found: two, sign: char });
		if (['+=', '-=', '*=', '/='].includes(two)) throw new ProgramError('compound-from-c', position, { found: two, sign: char });
		const foreign = two in FROM_C ? two : char in FROM_C && !(two in SIGNS) ? char : null;
		if (foreign) throw new ProgramError('from-c', position, { found: foreign, use: FROM_C[foreign] });
		const sign = reader.match(/:=|<>|!=|<=|>=|[≠≤≥=<>+\-*/()[\],;:.^{}]/uy);
		if (sign === null) {
			const text = String.fromCodePoint(/** @type {number} */ (reader.source.codePointAt(reader.index)));
			throw new ProgramError('bad-character', position, { text });
		}
		tokens.push({ kind: 'sign', text: sign, position, after: reader.position });
	}
	tokens.push({ kind: 'end', text: '', position: reader.position, after: reader.position });
	return new Tokens(tokens);
}

/** ¿La llave que viene abre un enumerado? Solo detrás de `nombre =` y dentro de `type`. @param {Token[]} tokens */
function opensEnum(tokens) {
	if (tokens.at(-1)?.text !== '=' || tokens.at(-2)?.kind !== 'word') return false;
	for (let i = tokens.length - 1; i >= 0; i--) {
		if (tokens[i].kind !== 'word') continue;
		if (['const', 'var', 'algorithm'].includes(tokens[i].text)) return false;
		if (tokens[i].text === 'type') return tokens[i - 1]?.text !== 'end';
	}
	return false;
}

/** @param {string} source @returns {import('./ast.js').Program} */
export function parsePseudocode(source) {
	return new Parser(tokenize(source)).program();
}

class Parser {
	/** @param {Tokens} tokens */
	constructor(tokens) {
		this.tokens = tokens;
		/** @type {Map<string, Type>} */
		this.types = new Map(Object.entries(PSEUDO));
		/** @type {import('./ast.js').Declare[]} */
		this.constants = [];
		/** @type {Type[]} */
		this.enums = [];
	}

	/** @returns {import('./ast.js').Program} */
	program() {
		const { tokens } = this;
		while (tokens.is('const') || tokens.is('type')) this.section();
		if (tokens.is('var')) throw new ProgramError('var-outside', tokens.current.position);
		this.rejectOutside();
		const start = tokens.expect('algorithm').position;
		if (tokens.current.position.line === start.line) this.name();
		tokens.accept(';');
		/** @type {Statement[]} */
		const body = [];
		while (tokens.is('const') || tokens.is('type') || tokens.is('var')) body.push(...this.section());
		body.push(...this.statements('algorithm', start));
		if (tokens.current.kind !== 'end') {
			this.rejectOutside();
			throw new ProgramError('after-end', tokens.current.position, { found: tokens.current.text });
		}
		return {
			language: 'pseudocode', constants: this.constants, enums: this.enums,
			body: { kind: 'block', position: start, body }, includes: new Set(), warnings: [], slots: 0,
		};
	}

	rejectOutside() {
		const { current } = this.tokens;
		if (current.kind === 'word' && current.text in OUTSIDE) {
			throw new ProgramError('outside', current.position, { feature: OUTSIDE[current.text] });
		}
	}

	/** Un nombre nuevo: de una variable, de un tipo… */
	name() {
		const { current } = this.tokens;
		if (current.kind !== 'word') {
			const missing = this.tokens.missing('');
			throw new ProgramError('expected-name', missing, { found: current.text });
		}
		if (RESERVED.has(current.text)) throw new ProgramError('name-reserved', current.position, { text: current.text });
		return this.tokens.next();
	}

	/** `end if`, `end while`…, con un `;` opcional. @param {string} what @param {import('./errors.js').Position} opened */
	close(what, opened) {
		const { tokens } = this;
		if (!tokens.is('end')) throw new ProgramError('unclosed', opened, { what });
		const closing = tokens.ahead();
		if (!tokens.is(what, closing)) {
			// `end while` sin haber cerrado el `if` de dentro: el problema está en el `if`.
			if (closing.kind === 'word' && RESERVED.has(closing.text)) throw new ProgramError('unclosed-by', opened, { what, found: closing.text, at: closing.position.line });
			throw new ProgramError('end-alone', tokens.current.position, { what });
		}
		tokens.next();
		tokens.next();
		tokens.accept(';');
	}

	/** `const`, `type` o `var`, hasta su `end`. @returns {import('./ast.js').Declare[]} */
	section() {
		const { tokens } = this;
		const { text: what, position: opened } = tokens.next();
		/** @type {import('./ast.js').Declare[]} */
		const variables = [];
		while (!tokens.is('end')) {
			if (tokens.current.kind === 'end' || tokens.is('algorithm')) throw new ProgramError('unclosed', opened, { what });
			if (what === 'type') this.typeDefinition();
			else if (what === 'const') this.constants.push(this.constant());
			else variables.push(...this.variables());
		}
		this.close(what, opened);
		return variables;
	}

	constant() {
		const { tokens } = this;
		const { text: name, position } = this.name();
		tokens.expect(':');
		const declared = this.type();
		if (tokens.is(':=')) throw new ProgramError('const-sign', tokens.current.position);
		tokens.expect('=');
		const value = this.expression();
		tokens.expect(';');
		return /** @type {const} */ ({ kind: 'declare', position, name, declared, constant: true, value });
	}

	variables() {
		const { tokens } = this;
		const names = [this.name()];
		while (tokens.accept(',')) names.push(this.name());
		if (tokens.is(':=') || tokens.is('(')) throw new ProgramError('statement-in-var', names[0].position);
		tokens.expect(':');
		const declared = this.type();
		if (tokens.is(':=') || tokens.is('=')) throw new ProgramError('var-value', tokens.current.position, { name: names[0].text });
		tokens.expect(';');
		return names.map(({ text: name, position }) => /** @type {const} */ ({ kind: 'declare', position, name, declared, constant: false, value: null }));
	}

	typeDefinition() {
		const { tokens } = this;
		const { text: name, position } = this.name();
		if (this.types.has(name)) throw new ProgramError('duplicate', position, { name });
		tokens.expect('=');
		if (!tokens.accept('{')) {
			this.types.set(name, { ...this.type(), name });
		} else {
			const values = [this.name().text];
			while (tokens.accept(',')) values.push(this.name().text);
			tokens.expect('}');
			/** @type {Type} */
			const type = { kind: 'enum', name, values };
			this.types.set(name, type);
			this.enums.push(type);
		}
		// Detrás de las llaves de un enumerado, el `;` es opcional.
		if (tokens.previous.text !== '}') tokens.expect(';');
		else tokens.accept(';');
	}

	type() {
		this.rejectOutside();
		const { current } = this.tokens;
		const type = this.types.get(current.text);
		if (current.kind === 'word' && type) {
			this.tokens.next();
			return type;
		}
		if (current.kind !== 'word') throw new ProgramError('expected-type', this.tokens.missing(''), { found: current.text });
		const guess = { int: 'integer', float: 'real', double: 'real', bool: 'boolean' }[current.text] ?? closest(current.text, this.types.keys());
		if (guess) throw new ProgramError('unknown-type-guess', current.position, { name: current.text, guess });
		throw new ProgramError('unknown-type', current.position, { name: current.text });
	}

	/** Instrucciones hasta `end <what>`. @param {string} what @param {import('./errors.js').Position} opened */
	statements(what, opened) {
		const { tokens } = this;
		/** @type {Statement[]} */
		const body = [];
		while (!tokens.is('end') && tokens.current.kind !== 'end') body.push(this.statement());
		this.close(what, opened);
		return body;
	}

	/** @returns {Statement} */
	statement() {
		const { tokens } = this;
		const { current } = tokens;
		const { position } = current;
		this.rejectOutside();
		if (current.kind === 'word') {
			switch (current.text) {
				case 'if':
					return this.conditional();
				case 'while': {
					tokens.next();
					const condition = this.expression();
					tokens.expect('do');
					return { kind: 'while', position, condition, body: { kind: 'block', position, body: this.statements('while', position) } };
				}
				case 'for':
					return this.count();
				case 'else':
					throw new ProgramError('else-alone', position);
				case 'var':
				case 'const':
				case 'type':
					throw new ProgramError('section-late', position, { what: current.text });
				case 'algorithm':
					throw new ProgramError('name-reserved', position, { text: current.text });
			}
			if (RESERVED.has(current.text)) throw new ProgramError('statement-start', position, { found: current.text });
			if (tokens.is('(', tokens.ahead())) {
				const value = this.primary();
				tokens.expect(';');
				return { kind: 'expression', position, value };
			}
			tokens.next();
			const sign = tokens.current;
			if (tokens.is('=')) throw new ProgramError('assign-sign', sign.position);
			if (tokens.is(':')) throw new ProgramError('declare-in-body', position, { name: current.text });
			tokens.expect(':=');
			const value = this.expression();
			tokens.expect(';');
			return {
				kind: 'expression', position,
				value: { kind: 'assign', op: null, text: ':=', position: sign.position, target: { kind: 'name', name: current.text, position }, value },
			};
		}
		throw new ProgramError('statement-start', position, { found: current.text });
	}

	/** @returns {import('./ast.js').If} */
	conditional() {
		const { tokens } = this;
		const { position } = tokens.next();
		const condition = this.expression();
		tokens.expect('then');
		/** @type {Statement[]} */
		const then = [];
		/** @type {Block | null} */
		let otherwise = null;
		while (!tokens.is('end') && !tokens.is('else') && tokens.current.kind !== 'end') then.push(this.statement());
		if (tokens.is('else')) {
			const start = tokens.next().position;
			/** @type {Statement[]} */
			const body = [];
			while (!tokens.is('end') && tokens.current.kind !== 'end') body.push(this.statement());
			otherwise = { kind: 'block', position: start, body };
		}
		this.close('if', position);
		return { kind: 'if', position, condition, then: { kind: 'block', position, body: then }, otherwise };
	}

	/** @returns {import('./ast.js').Count} */
	count() {
		const { tokens } = this;
		const { position } = tokens.next();
		const { text: name, position: at } = this.name();
		if (tokens.is('=')) throw new ProgramError('assign-sign', tokens.current.position);
		tokens.expect(':=');
		const from = this.expression();
		tokens.expect('to');
		const to = this.expression();
		const by = tokens.accept('step') ? this.expression() : null;
		tokens.expect('do');
		const body = this.statements('for', position);
		return { kind: 'count', position, variable: { kind: 'name', name, position: at }, from, to, by, body: { kind: 'block', position, body } };
	}

	// Expresiones, de menor a mayor prioridad: or, and, comparaciones, + -, * / div mod, y not y el signo.

	/** @returns {Expression} */
	expression() {
		return this.binary(0);
	}

	/** @param {number} level @returns {Expression} */
	binary(level) {
		if (level === LEVELS.length) return this.unary();
		const operators = LEVELS[level];
		const { tokens } = this;
		let left = this.binary(level + 1);
		while (tokens.current.kind !== 'string' && tokens.current.kind !== 'char' && Object.hasOwn(operators, tokens.current.text)) {
			const { text, position } = tokens.next();
			left = { kind: 'binary', op: operators[text], text, position, left, right: this.binary(level + 1) };
		}
		return left;
	}

	/** @returns {Expression} */
	unary() {
		const { tokens } = this;
		if (tokens.is('not') || tokens.is('-') || tokens.is('+')) {
			const { text, position } = tokens.next();
			return { kind: 'unary', op: text === 'not' ? '!' : /** @type {'-' | '+'} */ (text), text, position, value: this.unary() };
		}
		return this.primary();
	}

	/** @returns {Expression} */
	primary() {
		const { tokens } = this;
		const { current } = tokens;
		const { position } = current;
		switch (current.kind) {
			case 'int':
			case 'real':
			case 'char':
			case 'string': {
				tokens.next();
				const type = { int: PSEUDO.integer, real: PSEUDO.real, char: PSEUDO.char, string: PSEUDO.string }[current.kind];
				return { kind: 'literal', position, type, value: /** @type {number | string} */ (current.value) };
			}
			case 'word':
				if (current.text === 'true' || current.text === 'false') {
					tokens.next();
					return { kind: 'literal', position, type: PSEUDO.boolean, value: current.text === 'true' ? 1 : 0 };
				}
				this.rejectOutside();
				if (RESERVED.has(current.text)) break;
				tokens.next();
				if (tokens.accept('(')) return { kind: 'call', name: current.text, position, args: this.args() };
				if (tokens.is('[')) throw new ProgramError('outside', tokens.current.position, { feature: 'vectors' });
				if (tokens.is('.')) throw new ProgramError('outside', tokens.current.position, { feature: 'records' });
				if (tokens.is('^')) throw new ProgramError('outside', tokens.current.position, { feature: 'pointers' });
				return { kind: 'name', name: current.text, position };
			case 'sign':
				if (tokens.accept('(')) {
					const inside = this.expression();
					tokens.expect(')');
					return inside;
				}
		}
		throw new ProgramError(current.kind === 'end' || current.position.line > tokens.previous.position.line ? 'missing-expression' : 'expected-expression', tokens.missing(''), { found: current.text });
	}

	args() {
		const { tokens } = this;
		/** @type {Expression[]} */
		const args = [];
		if (tokens.accept(')')) return args;
		do args.push(this.expression());
		while (tokens.accept(','));
		tokens.expect(')');
		return args;
	}
}
