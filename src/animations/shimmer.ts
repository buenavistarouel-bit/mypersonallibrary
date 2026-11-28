// Animation: shimmer. A light sweep passes across the surface.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "shimmer",
  desc: "A light sweep passes across the surface.",
  tags: ["CSS", "Shine"],
  duration: 2,
  easing: "linear",
  html: `<div class="a-shim">${IMG}</div>`,
  css: `.a-shim { position: relative; overflow: hidden; border-radius: 10px; }
    .a-shim::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.8) 50%, transparent 70%); animation: rgbShim ${d(2)}
    linear infinite; }
    @keyframes rgbShim { from { transform: translateX(-100%); }
    to { transform: translateX(100%); }
    }`
});
