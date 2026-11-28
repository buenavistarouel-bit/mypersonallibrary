// Section schema: the rules every file in src/content/sections must follow.
// Add a section = add a JSON file. Remove one = delete it. The file name is the URL: pricing.json -> /pricing/
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const sections = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/sections' }),
  schema: z.strictObject({
    name: z.string().min(1),
    description: z.string().min(1),
    order: z.number(),                       // sidebar position, low first; the lowest becomes the home page
    seo: z.strictObject({
      title: z.string().min(1),              // browser tab and search result title
      description: z.string().min(1)         // search result snippet
    }),
    items: z.array(z.tuple([z.string().min(1), z.string().regex(/^[a-z0-9-]+$/)])).min(1)  // [card title, animation file name]
  })
});

export const collections = { sections };
