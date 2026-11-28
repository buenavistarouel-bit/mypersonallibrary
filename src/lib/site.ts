// Site settings and the section/card data every page uses.
import { getCollection } from 'astro:content';
import { animations } from './animations';
import type { Item } from './anim-helpers';

export const SITE = {
  name: 'RGBLibrary',
  // Each card gets a color pair and a speed from its position, so repeated animation types look different.
  variants: {
    palettes: [['#3b82f6', '#1e40af'], ['#38bdf8', '#0369a1'], ['#6366f1', '#3730a3'], ['#0ea5e9', '#1e3a8a']],
    speeds: [1, 0.85, 1.2]
  }
};

export type Section = {
  id: string; name: string; description: string; order: number;
  seo: { title: string; description: string };
  items: [string, string][];
  path: string;   // '/' for the first section, '/<id>/' for the rest
};

let cache: Section[] | undefined;

// All sections in sidebar order. Stops the build if a card points to an animation file that does not exist.
export async function getSections(): Promise<Section[]> {
  if (cache) return cache;
  const entries = await getCollection('sections');
  const list = entries
    .map(e => ({ ...e.data, id: e.id }))
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
  for (const s of list) {
    for (const [title, anim] of s.items) {
      if (!animations[anim]) throw new Error(`src/content/sections/${s.id}.json: card "${title}" uses "${anim}", but src/animations/${anim}.ts does not exist`);
    }
  }
  cache = list.map((s, i) => ({ ...s, path: i === 0 ? '/' : `/${s.id}/` }));
  return cache;
}

export function itemsOf(section: Section, sectionIndex: number): Item[] {
  const { palettes, speeds } = SITE.variants;
  return section.items.map(([title, anim], i) => {
    const a = animations[anim], [c1, c2] = palettes[(i + sectionIndex) % palettes.length], k = speeds[(i + sectionIndex) % speeds.length];
    return { title, anim, section: section.name, a: c1, b: c2, k, desc: a.desc, tags: a.tags, easing: a.easing, duration: +(a.duration * k).toFixed(2) };
  });
}

export const totalCards = (sections: Section[]) => sections.reduce((n, s) => n + s.items.length, 0);
