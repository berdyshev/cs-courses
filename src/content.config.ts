import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pygameZero = defineCollection({
  loader: glob({ pattern: 'pygame-zero/lesson*/**.md', base: '.' }),
  schema: z.object({
    lesson: z.number(),
    type: z.enum(['handout', 'homework']),
    title: z.string(),
  }),
});

const smartTech = defineCollection({
  loader: glob({ pattern: 'smart-tech/urok*.md', base: '.' }),
  schema: z.object({
    lesson: z.number(),
    title: z.string(),
    grade: z.string(),
    duration: z.string(),
    goal: z.string(),
  }),
});

const tinkercad = defineCollection({
  loader: glob({ pattern: 'tinkercad/lesson*/**.md', base: '.' }),
  schema: z.object({
    lesson: z.number(),
    type: z.enum(['handout', 'theory', 'practice2', 'theory2', 'practice3', 'theory3', 'teacher']),
    title: z.string(),
    tab: z.string().optional(), // напис на вкладці додаткового завдання
  }),
});

const databases = defineCollection({
  loader: glob({ pattern: 'databases/lesson*/**.md', base: '.' }),
  schema: z.object({
    lesson: z.number(),
    type: z.enum(['handout', 'practice2', 'practice3', 'theory', 'teacher']),
    title: z.string(),
    grade9: z.boolean().optional(), // урок підходить і для 9 класу
  }),
});

export const collections = { pygameZero, smartTech, tinkercad, databases };
