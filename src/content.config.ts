import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notices = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notices' }),
  schema: z.object({
    title: z.string(),
    titleHi: z.string().optional(),
    summary: z.string(),
    summaryHi: z.string().optional(),
    date: z.coerce.date(),
    category: z.enum(['general', 'meeting', 'works', 'emergency']),
    pinned: z.boolean().default(false),
    pdf: z.string().optional(),
    sample: z.boolean().default(true),
  }),
});

const minutes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/minutes' }),
  schema: z.object({
    title: z.string(),
    titleHi: z.string().optional(),
    summary: z.string(),
    summaryHi: z.string().optional(),
    date: z.coerce.date(),
    meetingType: z.enum(['General Body Meeting', 'Executive Committee Meeting', 'Special Meeting']),
    meetingTypeHi: z.string().optional(),
    agendaPdf: z.string().optional(),
    minutesPdf: z.string().optional(),
    attendanceSummary: z.string(),
    attendanceSummaryHi: z.string().optional(),
    status: z.enum(['sample', 'draft', 'approved']).default('sample'),
    sample: z.boolean().default(true),
  }),
});

export const collections = { notices, minutes };
