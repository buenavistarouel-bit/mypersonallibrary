// Finds every file in src/animations automatically and checks it against the animation schema.
// Add an animation = add a file. Remove one = delete the file. A broken file stops the build and names the file.
import type { Animation } from './anim-helpers';
import { animationSchema } from './animation-schema';

const modules = import.meta.glob<{ default: Animation }>('../animations/*.ts', { eager: true });

export const animations: Record<string, Animation> = {};

for (const [path, mod] of Object.entries(modules)) {
  const file = path.split('/').pop()!.replace(/\.ts$/, '');
  const where = `src/animations/${file}.ts`;
  const result = animationSchema.safeParse(mod.default);
  if (!result.success) {
    throw new Error(`${where}: ${result.error.issues.map(i => `${i.path.join('.') || 'file'} ${i.message}`).join('; ')}`);
  }
  if (mod.default.id !== file) throw new Error(`${where}: id "${mod.default.id}" must match the file name "${file}"`);
  animations[file] = mod.default;
}
