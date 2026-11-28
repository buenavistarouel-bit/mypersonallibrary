// Animation: zoom. Scales in from slightly larger.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "zoom",
  desc: "Scales in from slightly larger.",
  tags: ["CSS", "Entrance"],
  duration: 2.6,
  easing: "ease-out",
  html: `<div class="a-zoom">${IMG}</div>`,
  css: `.a-zoom { animation: rgbZoom ${d(2.6)}
    ease-out infinite; }
    @keyframes rgbZoom { 0% { transform: scale(1.25); opacity: 0; }
    35%, 85% { transform: scale(1); opacity: 1; }
    100% { opacity: 0; }
    }`
});
