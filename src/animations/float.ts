// Animation: float. Bobs gently up and down.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "float",
  desc: "Bobs gently up and down.",
  tags: ["CSS", "Loop"],
  duration: 3,
  easing: "ease-in-out",
  html: `<div class="a-float">${IMG}</div>`,
  css: `.a-float { animation: rgbFloat ${d(3)}
    ease-in-out infinite; }`
});
