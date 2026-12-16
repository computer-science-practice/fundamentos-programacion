// @ts-check
// Los tipos de datos, comunes a los dos lenguajes. Los valores se guardan como números (un carácter es
// su código; un booleano, 0 o 1; un enumerado, su posición), salvo las cadenas del pseudocódigo.

/**
 * @typedef {object} Type
 * @property {'int' | 'float' | 'double' | 'char' | 'bool' | 'string' | 'enum' | 'unknown'} kind
 *   El `real` del pseudocódigo es un `double`. `unknown`: el de algo que ya ha dado un error, para no
 *   dar más por lo mismo.
 * @property {string} name Como se escribe en el programa: `integer`, `int`, `tDay`…
 * @property {string[]} [values] Los valores de un enumerado, en orden.
 */

export const INT_MIN = -2147483648;
export const INT_MAX = 2147483647;

/** @type {Type} */
export const UNKNOWN = { kind: 'unknown', name: '?' };

/** @type {Record<'integer' | 'real' | 'char' | 'boolean' | 'string', Type>} */
export const PSEUDO = {
	integer: { kind: 'int', name: 'integer' },
	real: { kind: 'double', name: 'real' },
	char: { kind: 'char', name: 'char' },
	boolean: { kind: 'bool', name: 'boolean' },
	string: { kind: 'string', name: 'string' },
};

/** @type {Record<'int' | 'float' | 'double' | 'char' | 'bool', Type>} */
export const C = {
	int: { kind: 'int', name: 'int' },
	float: { kind: 'float', name: 'float' },
	double: { kind: 'double', name: 'double' },
	char: { kind: 'char', name: 'char' },
	bool: { kind: 'bool', name: 'bool' },
};

/** @param {Type} type */
export const isReal = (type) => type.kind === 'float' || type.kind === 'double';

/** @param {Type} a @param {Type} b */
export const sameType = (a, b) => a.kind === b.kind && (a.kind !== 'enum' || a === b);

/** Un número con decimales sin exponente y con las cifras justas: `5.0`, `0.1`. @param {number} value */
export function plainReal(value) {
	if (!Number.isFinite(value)) return Number.isNaN(value) ? 'nan' : value > 0 ? 'inf' : '-inf';
	const [mantissa, exponent] = String(Math.abs(value)).split('e');
	let [whole, decimals = ''] = mantissa.split('.');
	const shift = Number(exponent ?? 0);
	if (shift > 0) {
		decimals = decimals.padEnd(shift, '0');
		whole += decimals.slice(0, shift);
		decimals = decimals.slice(shift);
	} else if (shift < 0) {
		whole = whole.padStart(1 - shift, '0');
		decimals = whole.slice(shift) + decimals;
		whole = whole.slice(0, shift);
	}
	return `${value < 0 || Object.is(value, -0) ? '-' : ''}${whole}.${decimals || '0'}`;
}

/** @type {Record<string, string>} */
const ESCAPED = { '\n': '\\n', '\t': '\\t', '\0': '\\0', '\\': '\\\\' };
const escape = (/** @type {string} */ text) => text.replace(/[\n\t\0\\]/g, (char) => ESCAPED[char]);

/**
 * Un valor como se ve en la tabla de seguimiento: `5`, `2.5`, `'a'`, `"hola"`, `true`, `MONDAY`.
 * @param {Type} type @param {number | string} value
 */
export function showValue(type, value) {
	switch (type.kind) {
		case 'float': {
			// Las cifras justas para un `float`: 0.1 y no 0.10000000149011612.
			const number = Number(value);
			for (let digits = 1; digits <= 9; digits++) {
				const short = Number(number.toPrecision(digits));
				if (Math.fround(short) === number) return plainReal(short);
			}
			return plainReal(number);
		}
		case 'double':
			return plainReal(Number(value));
		case 'char':
			return `'${value === 39 ? "\\'" : escape(String.fromCodePoint(Number(value)))}'`;
		case 'bool':
			return value ? 'true' : 'false';
		case 'string':
			return `"${escape(String(value)).replace(/"/g, '\\"')}"`;
		case 'enum':
			return type.values?.[Number(value)] ?? String(value);
		default:
			return String(value);
	}
}
