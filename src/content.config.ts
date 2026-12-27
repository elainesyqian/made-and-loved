import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { colours, tags } from './options';

const colourNames = Object.keys(colours) as (keyof typeof colours)[];

// Text that still works if the quotes are forgotten around a number, or the field is left blank.
const text = z
  .union([z.string(), z.number()], { error: 'should be text. Put "quotes" around it.' })
  .nullish()
  .transform((value) => String(value ?? '').trim());

const lines = z
  .array(text, { error: 'should be a list, with each line starting with a dash.' })
  .nullish()
  .transform((list) => (list ?? []).filter(Boolean));

const recipes = defineCollection({
  // Files starting with _ (like _template.md) are never loaded.
  loader: glob({ base: './src/content/recipes', pattern: '[^_]*.md' }),
  schema: z
    .object({
      title: text.refine(Boolean, 'is missing. Every recipe needs a title.'),
      colour: z.enum(colourNames, {
        error: ({ input }) => `"${input ?? ''}" isn't a colour. Use one of: ${colourNames.join(', ')}.`,
      }),
      doodle: text,
      favourite: z.boolean({ error: 'should be true or false, without quotes.' }).nullish(),
      minutes: z.number({ error: 'should be a plain number, e.g. 45.' }).int().positive().nullish(),
      timeLabel: text,
      makes: text,
      tags: z
        .array(
          z.enum(tags, {
            error: ({ input }) => `"${input}" isn't a tag. Use any of: ${tags.join(', ')}.`,
          }),
          { error: `should be a list, e.g. [sweet]. Use any of: ${tags.join(', ')}.` },
        )
        .nullish()
        .transform((list) => list ?? []),
      ingredients: lines,
      steps: lines,
      notes: text,
    })
    .refine((recipe) => recipe.minutes || recipe.timeLabel, {
      path: ['minutes'],
      message: 'is missing. Add a number of minutes, or a timeLabel.',
    }),
});

export const collections = { recipes };
