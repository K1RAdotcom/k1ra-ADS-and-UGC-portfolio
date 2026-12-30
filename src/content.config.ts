import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const disclosureEnum = z.enum([
  'ai_video',
  'filmed',
  'ai_avatar',
  'ai_voice',
  'hybrid',
]);

const platformEnum = z.enum([
  'tiktok',
  'instagram_reels',
  'youtube_shorts',
  'meta_ads',
]);

const ratioEnum = z.enum(['9:16', '1:1', '16:9']);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number().int().min(2020).max(2100),
    category: z.enum(['ad', 'ugc']),
    label: z.string().default('Concept'),
    isConcept: z.boolean().default(true),
    /** Safety gate: any project with permissionToShow: false is excluded from production builds */
    permissionToShow: z.boolean().default(true),
    disclosure: z.array(disclosureEnum).min(1),
    platforms: z.array(platformEnum).min(1),
    duration: z.string(),
    summary: z.string(),
    brief: z.string(),
    script: z.string(),
    approach: z.string(),
    toolsUsed: z.array(z.string()).default([]),
    posterUrl: z.string().optional().default(''),
    placeholderTone: z.enum(['ember', 'stone', 'slate', 'copper']).default('ember'),
    formats: z
      .array(
        z.object({
          ratio: ratioEnum,
          videoUrl: z.string().optional().default(''),
          previewUrl: z.string().optional().default(''),
          posterUrl: z.string().optional().default(''),
        })
      )
      .min(1),
    /** Only populate when a result was actually measured */
    result: z
      .object({
        metric: z.string(),
        value: z.string(),
        measurementMethod: z.string(),
      })
      .optional(),
    /** Optional progression steps (Script → Storyboard → Rough Cut → Final) */
    briefToFinal: z
      .array(
        z.object({
          stage: z.enum(['script', 'storyboard', 'rough_cut', 'final']),
          label: z.string(),
          note: z.string(),
        })
      )
      .optional(),
    featured: z.boolean().default(false),
    order: z.number().int().default(100),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    author: z.string(),
    role: z.string(),
    brand: z.string().optional(),
    permissionToShow: z.boolean().default(false),
    order: z.number().int().default(100),
  }),
});

export const collections = { projects, testimonials };
