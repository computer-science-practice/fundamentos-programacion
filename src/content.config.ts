import { defineCollection } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { conceptSchema, conceptsLoader } from '@computer-science-practice/toolkit/concepts';
import {
	exerciseSchema,
	exercisesLoader,
	topicSchema,
	topicsLoader,
} from '@computer-science-practice/toolkit/exercises';
import { fixExercise, gapsExercise, outputExercise, writeExercise } from './exercises/schema.js';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Textos propios de la interfaz: los errores del intérprete.
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
	// Fichas de concepto: un YAML por concepto en src/content/conceptos/.
	conceptos: defineCollection({ loader: conceptsLoader(), schema: conceptSchema }),
	// Ejercicios: un YAML por ejercicio en src/content/ejercicios/<tema>/.
	ejercicios: defineCollection({ loader: exercisesLoader(), schema: exerciseSchema([outputExercise, gapsExercise, fixExercise, writeExercise]) }),
	// Configuración de cada tema (cuántos ejercicios de cada nivel se sortean): src/content/temas/.
	temas: defineCollection({ loader: topicsLoader(), schema: topicSchema }),
};
