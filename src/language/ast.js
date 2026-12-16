// @ts-check
// El árbol de un programa, común al pseudocódigo y a C. Lo construyen `pseudocode.js` y `c.js`, lo
// completa `check.js` (tipos, variables y conversiones) y lo ejecuta `run.js`.
//
// Los operadores se guardan siempre igual: `==`, `!=`, `<`, `<=`, `>`, `>=`, `&&`, `||`, `!`, `+`, `-`,
// `*`, `/`, `div` y `%`. `text` guarda cómo está escrito, para los mensajes.

/** @typedef {import('./errors.js').Position} Position */
/** @typedef {import('./types.js').Type} Type */

/**
 * Una variable o constante.
 * @typedef {object} Variable
 * @property {string} name
 * @property {Type} type
 * @property {boolean} constant
 * @property {number} slot Su sitio en la memoria del programa.
 * @property {Position} position
 */

/**
 * @typedef {{ position: Position; type?: Type }} Base
 *
 * @typedef {Base & { kind: 'literal'; value: number | string; type: Type }} Literal
 * @typedef {Base & { kind: 'name'; name: string; variable?: Variable }} Name
 * @typedef {Base & { kind: 'unary'; op: '-' | '+' | '!'; text: string; value: Expression }} Unary
 * @typedef {Base & { kind: 'binary'; op: string; text: string; left: Expression; right: Expression }} Binary
 * @typedef {Base & { kind: 'call'; name: string; args: Expression[]; format?: import('./format.js').FormatPart[] }} Call
 * @typedef {Base & { kind: 'cast'; to: Type; value: Expression; written: boolean }} Cast
 *   `written`: está en el programa, `(int) x`; si no, es una conversión que C hace sola.
 * @typedef {Base & { kind: 'assign'; op: string | null; text: string; target: Expression; value: Expression }} Assign
 *   `op`: el de `+=` y los demás.
 * @typedef {Base & { kind: 'step'; by: 1 | -1; prefix: boolean; target: Expression }} Step `++` y `--`.
 * @typedef {Base & { kind: 'address'; target: Expression }} Address `&x`.
 * @typedef {Literal | Name | Unary | Binary | Call | Cast | Assign | Step | Address} Expression
 *
 * @typedef {{ position: Position; kind: 'declare'; name: string; declared: Type; constant: boolean; value: Expression | null; variable?: Variable }} Declare
 * @typedef {{ position: Position; kind: 'expression'; value: Expression }} ExpressionStatement
 * @typedef {{ position: Position; kind: 'block'; body: Statement[] }} Block
 * @typedef {{ position: Position; kind: 'empty' }} Empty
 * @typedef {{ position: Position; kind: 'if'; condition: Expression; then: Block; otherwise: Block | null }} If
 * @typedef {{ position: Position; kind: 'while'; condition: Expression; body: Block }} While
 * @typedef {{ position: Position; kind: 'do'; condition: Expression; body: Block; end: Position }} Do
 * @typedef {{ position: Position; kind: 'count'; variable: Name; from: Expression; to: Expression; by: Expression | null; body: Block }} Count
 *   El `for` del pseudocódigo.
 * @typedef {{ position: Position; kind: 'for'; start: Statement[]; condition: Expression | null; update: Expression | null; body: Block }} For
 *   El `for` de C.
 * @typedef {{ position: Position; kind: 'switch'; value: Expression; cases: { position: Position; value: Expression | null; body: Statement[] }[] }} Switch
 * @typedef {{ position: Position; kind: 'break' | 'continue' }} Jump
 * @typedef {{ position: Position; kind: 'return'; value: Expression | null }} Return
 * @typedef {Declare | ExpressionStatement | Block | Empty | If | While | Do | Count | For | Switch | Jump | Return} Statement
 *
 * @typedef {'pseudocode' | 'c'} Language
 * @typedef {object} Program
 * @property {Language} language
 * @property {Declare[]} constants
 * @property {Type[]} enums
 * @property {Block} body
 * @property {Set<string>} includes Los `#include` de C.
 * @property {import('./errors.js').ProgramError[]} warnings Lo que se puede ejecutar, pero seguramente está mal.
 * @property {number} slots Cuántas variables hay (lo pone `check.js`).
 */

export {};
