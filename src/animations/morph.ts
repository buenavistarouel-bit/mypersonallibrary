// Animation: morph. A square morphs into a circle and back.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "morph",
  desc: "A square morphs into a circle and back.",
  tags: ["CSS", "Shape"],
  duration: 4,
  easing: "ease-in-out",
  html: '<div class="mph"></div>',
  css: `.mph { width: 90px; height: 90px; background: linear-gradient(135deg, var(--a), var(--b)); animation: rgbMorph ${d(4)}
    ease-in-out infinite; }
    @keyframes rgbMorph { 0%, 100% { border-radius: 12px; transform: rotate(0); }
    25% { border-radius: 50%; }
    50% { border-radius: 50% 0 50% 0; transform: rotate(180deg); }
    75% { border-radius: 0 50%; }
    }`
});
