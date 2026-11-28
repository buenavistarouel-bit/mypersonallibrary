// Animation: lwave. Letters bounce one after another.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "lwave",
  desc: "Letters bounce one after another.",
  tags: ["CSS", "Text"],
  duration: 1.4,
  easing: "ease-in-out",
  html: `<div class="lw">${[...'MOTION'].map((c, i) => `<i style="--i:${i}">${c}</i>`).join('')}</div>`,
  css: `.lw { display: flex; gap: 2px; font-weight: 700; color: var(--a); }
    .lw i { display: inline-block; animation: rgbBounce ${d(1.4)}
    ease-in-out infinite; animation-delay: calc(var(--i) * .1s); }`
});
