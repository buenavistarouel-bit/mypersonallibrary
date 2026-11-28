// Animation: marker. A highlighter sweeps behind one word.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "marker",
  desc: "A highlighter sweeps behind one word.",
  tags: ["CSS", "Text"],
  duration: 2.4,
  easing: "ease-in-out",
  html: '<span class="mk">Ship <b>faster</b> today</span>',
  css: `.mk { font-weight: 600; color: var(--t); }
    .mk b { position: relative; z-index: 0; }
    .mk b::before { content: ""; position: absolute; z-index: -1; left: -4px; right: -4px; bottom: 2px; height: 45%; border-radius: 4px; background: var(--a); opacity: .45; transform-origin: left; animation: rgbUl ${d(2.4)}
    ease-in-out infinite; }`
});
