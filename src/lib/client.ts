// Browser-side helpers shared by features: copy text for a card, copy to clipboard, start JS-driven animations.
import type { Animation, Item } from './anim-helpers';

// Animation modules load only when a card needs JavaScript (init). CSS-only animations never load JS.
const loaders = import.meta.glob<{ default: Animation }>('../animations/*.ts');

export const readItem = (card: Element): Item => JSON.parse((card as HTMLElement).dataset.item!);

// Per-animation CSS for this page, written by the layout into #rgb-anim-css.
let cssMap: Record<string, string> | undefined;
const animCss = () => cssMap ??= JSON.parse(document.getElementById('rgb-anim-css')!.textContent!);

const promptOf = (it: Item) => `Build a "${it.title}" animation for a ${it.section.toLowerCase()} section. ${it.desc} Duration ${it.duration}s, easing ${it.easing}, looping. Use the Poppins font and blue colors ${it.a} and ${it.b} on a white to blue gradient. Plain HTML and CSS, no libraries.`;

export function textFor(kind: string, card: Element): string {
  const it = readItem(card);
  const p = card.querySelector('.rgb-p')!.cloneNode(true) as HTMLElement;
  p.removeAttribute('data-anim'); p.removeAttribute('data-init');
  const html = p.outerHTML, css = (animCss()._base + animCss()[it.anim]).trim();
  const note = (card.querySelector('.rgb-p') as HTMLElement).hasAttribute('data-init') ? `\n<!-- Also needs the JavaScript in src/animations/${it.anim}.ts (init) -->` : '';
  switch (kind) {
    case 'prompt': return promptOf(it);
    case 'code': return `${html}\n<style>\n${css}\n</style>${note}`;
    case 'demo': return `<!doctype html>\n<html><head><meta charset="utf-8"><title>${it.title}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff,#e8f1ff 50%,#9ec2ff);font-family:Poppins,sans-serif}</style>\n<style>\n${css}\n</style></head><body>${html}${note}</body></html>`;
    default: return JSON.stringify({ title: it.title, section: it.section, animation: it.anim, description: it.desc, duration: it.duration + 's', speedFactor: it.k, easing: it.easing, iteration: 'infinite', tags: it.tags, font: 'Poppins 16px', colors: { main: it.a, deep: it.b, ink: '#0f1e3d' } }, null, 2);
  }
}

export function copy(btn: Element, text: string) {
  navigator.clipboard.writeText(text).catch(() => {});
  const lbl = btn.querySelector('span') || btn, old = lbl.textContent;
  lbl.textContent = 'Copied';
  const status = document.getElementById('rgb-status');
  if (status) status.textContent = 'Copied to clipboard';
  setTimeout(() => { lbl.textContent = old; }, 1500);
}

// Run init() for previews whose animation needs JavaScript.
export function mountInits(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('.rgb-p[data-init]').forEach(el => {
    const card = el.closest('[data-item]');
    const load = loaders[`../animations/${el.dataset.anim}.ts`];
    if (!load || !card) return;
    load().then(m => m.default.init?.(el, readItem(card))).catch(e => console.error('[RGBLibrary]', el.dataset.anim, e));
  });
}
