// @ts-check
// Respuestas de los ejercicios con programas: los elementos que pide la tarjeta de toolkit, con `check()` y
// `reveal()`. El mensaje sale un momento después, cuando llegan los textos.
import { checkGaps, checkOutput, run, visible } from '../exercises/check.js';
import { describe } from '../language/index.js';
import { loadTexts } from './texts.js';

/** @typedef {import('../exercises/check.js').Language} Language */

class ProgramAnswer extends HTMLElement {
	language = /** @type {Language} */ (this.dataset.language);
	source = this.dataset.source ?? '';
	/** Cuenta los mensajes: uno que llega tarde ya no se enseña. */
	turn = 0;

	connectedCallback() {
		loadTexts();
		this.addEventListener('input', () => this.say(null));
	}

	/** @param {((t: (key: string) => string) => string) | null} message */
	async say(message) {
		const turn = ++this.turn;
		const place = /** @type {HTMLElement} */ (this.querySelector('.ejercicio-mensaje'));
		place.textContent = '';
		if (!message) return;
		const texts = await loadTexts();
		if (turn === this.turn) place.textContent = message((key) => texts[key] ?? key);
	}
}

export class OutputAnswer extends ProgramAnswer {
	output = run(this.source, this.language, this.dataset.input).output;
	field = /** @type {HTMLTextAreaElement} */ (this.querySelector('textarea'));

	check() {
		if (!visible(this.field.value)) return null;
		const { correct, near, line } = checkOutput(this.field.value, this.output);
		this.say(correct ? null : (t) => (near ? t('programacion.exercise.near') : t('programacion.exercise.line').replace('{line}', String(line))));
		return { correct, score: correct ? 1 : 0 };
	}

	reveal() {
		this.say(null);
		this.field.value = visible(this.output);
		this.field.rows = Math.max(4, this.field.value.split('\n').length);
	}
}

export class GapsAnswer extends ProgramAnswer {
	/** @type {string[]} */
	solution = JSON.parse(this.dataset.solution ?? '[]');
	/** @type {string[]} */
	inputs = JSON.parse(this.dataset.inputs ?? '[""]');
	fields = [...this.querySelectorAll('input')];
	written = /** @type {HTMLElement} */ (this.querySelector('.ejercicio-salida'));

	connectedCallback() {
		super.connectedCallback();
		this.addEventListener('input', () => {
			this.written.hidden = true;
			this.fit();
		});
		this.addEventListener('keydown', (event) => {
			if (event.key !== 'Enter') return;
			event.preventDefault();
			// Solo si "Comprobar" está a la vista: en un examen está oculto y no se corrige hasta entregar.
			const check = /** @type {HTMLButtonElement | null | undefined} */ (this.closest('csp-exercise')?.querySelector('[data-action="check"]'));
			if (check && check.offsetParent !== null) check.click();
		});
	}

	/** Cada hueco crece con lo que se escribe. */
	fit() {
		for (const field of this.fields) field.size = Math.max(8, field.value.length + 1);
	}

	check() {
		const answers = this.fields.map((field) => field.value.trim());
		if (answers.every((answer) => !answer)) return null;
		const { correct, error, output } = checkGaps({ source: this.source, language: this.language, answers, solution: this.solution, inputs: this.inputs });
		this.say(
			correct
				? null
				: (t) => (error ? t('programacion.exercise.error').replace('{line}', String(error.line)).replace('{message}', () => describe(error, t)) : t(`programacion.exercise.${output ? 'writes' : 'nothing'}`)),
		);
		this.written.hidden = !output;
		this.written.textContent = output ?? '';
		return { correct, score: correct ? 1 : 0 };
	}

	reveal() {
		this.say(null);
		this.written.hidden = true;
		this.fields.forEach((field, index) => (field.value = this.solution[index]));
		this.fit();
	}
}
