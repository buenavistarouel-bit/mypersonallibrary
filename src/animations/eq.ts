// Animation: eq. Equalizer bars bounce to a beat.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "eq",
  desc: "Equalizer bars bounce to a beat.",
  tags: ["CSS", "Media"],
  duration: 0.9,
  easing: "ease-in-out",
  html: `<div class="eq">${rep(5, i => `<i style="--i:${i}"></i>`)}</div>`,
  css: `.eq { display: flex; gap: 6px; align-items: flex-end; height: 80px; }
    .eq i { width: 12px; height: 100%; border-radius: 6px; background: linear-gradient(var(--a), var(--b)); transform-origin: bottom; animation: rgbEq ${d(.9)}
    ease-in-out infinite alternate; animation-delay: calc(var(--i) * -.37s); }
    @keyframes rgbEq { from { transform: scaleY(.2); }
    to { transform: scaleY(1); }
    }`
});
