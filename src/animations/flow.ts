// Animation: flow. Gradient color flows through the letters.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "flow",
  desc: "Gradient color flows through the letters.",
  tags: ["CSS", "Text"],
  duration: 3,
  easing: "linear",
  html: '<span class="flow">RGBLibrary motion</span>',
  css: `.flow { font-weight: 700; background: linear-gradient(90deg, var(--b), var(--a), #93c5fd, var(--b)); background-size: 300% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: rgbSlide ${d(3)}
    linear infinite; }
    @keyframes rgbSlide { to { background-position: 300% 0; }
    }`
});
