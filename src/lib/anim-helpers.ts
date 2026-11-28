// Shared tools for animation files. The rules they must follow live in animation-schema.ts.
// No imports here on purpose: animation files also load in the browser, so this file must stay small.

export type Animation = {
  id: string; desc: string; tags: string[]; duration: number; easing: string; html: string; css: string;
  init?: (el: HTMLElement, item: Item) => void;
};

// One card as it reaches the page: section card + animation info + its color/speed variant.
export type Item = {
  title: string; anim: string; section: string;
  a: string; b: string; k: number;
  desc: string; tags: string[]; easing: string; duration: number;
};

export const defineAnimation = (a: Animation) => a;

export const d = (s: number) => `calc(var(--k) * ${s}s)`;
export const rep = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
// Placeholder images drawn as inline SVG, so they work offline.
export const ph = (w: number, h: number, t: string, bg = '3b82f6', fg = 'ffffff') => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#${bg}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#${fg}" font-family="Poppins,Arial,sans-serif" font-weight="600" font-size="${Math.round(Math.min(w, h) / 4)}">${t.replace(/\+/g, ' ')}</text></svg>`);
export const IMG = `<img src="${ph(160, 100, 'Preview')}" alt="">`;
export const LOGOS = rep(4, i => `<img src="${ph(70, 30, 'Logo' + (i + 1), 'ffffff', '1e40af')}" alt="">`);
export const HEART = '<path d="M12 21s-7.5-4.6-10-9.3C.4 8.6 2.3 4.5 6.2 4.5c2.2 0 3.6 1.3 4.3 2.5h3c.7-1.2 2.1-2.5 4.3-2.5 3.9 0 5.8 4.1 4.2 7.2C19.5 16.4 12 21 12 21z"/>';

// CSS every animation preview shares.
export const BASE_CSS = `
.rgb-p { --a: #3b82f6; --b: #1e40af; --k: 1; --t: #0f1e3d; display: grid; place-items: center; font-family: Poppins, sans-serif; font-size: 16px; }
.rgb-p img { display: block; border-radius: 10px; box-shadow: 0 8px 20px rgba(15,30,61,.15); }
.rgb-p i { font-style: normal; }
.pbtn { display: inline-block; padding: 10px 22px; border-radius: 999px; background: linear-gradient(90deg, var(--a), var(--b)); color: #fff; font-weight: 600; }
.box { width: 240px; height: 150px; border-radius: 14px; overflow: hidden; }
.card-w { background: #fff; border-radius: 12px; box-shadow: 0 8px 20px rgba(15,30,61,.15); }
@keyframes rgbFloat { 50% { transform: translateY(-12px); } }
@keyframes rgbSpin { to { transform: rotate(360deg); } }
@keyframes rgbBounce { 0%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-14px); } }
@keyframes rgbGrow { 0% { transform: scaleY(0); } 40%, 85% { transform: scaleY(1); } 100% { transform: scaleY(0); } }
@keyframes rgbFadeUp { 0% { opacity: 0; transform: translateY(8px); } 20%, 85% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes rgbUl { 0% { transform: scaleX(0); } 45%, 75% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
@keyframes rgbInOut { 0% { transform: translateX(100%); } 25%, 80% { transform: none; } 100% { transform: translateX(100%); } }
`;
