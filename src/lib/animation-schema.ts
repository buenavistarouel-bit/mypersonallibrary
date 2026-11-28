// Animation schema: the rules every file in src/animations must follow. Checked at build time only.
import { z } from 'astro/zod';

export const animationSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9-]+$/),          // must match the file name
  desc: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  duration: z.number().positive(),               // seconds at speed 1
  easing: z.string().min(1),
  html: z.string().min(1),                       // preview markup
  css: z.string().min(1),                        // use var(--a) var(--b) colors, var(--k) speed, var(--t) text
  // Optional JS-driven animation (e.g. GSAP): runs in the browser for each preview of this animation.
  init: z.custom<(el: HTMLElement, item: unknown) => void>(v => typeof v === 'function').optional()
});
