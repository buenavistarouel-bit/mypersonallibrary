// Animation: liquid. Liquid rises and falls inside a circle.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "liquid",
  desc: "Liquid rises and falls inside a circle.",
  tags: ["CSS", "Progress"],
  duration: 6,
  easing: "ease-in-out",
  html: '<div class="lq"><i></i></div>',
  css: `.lq { position: relative; width: 110px; height: 110px; border-radius: 50%; border: 4px solid var(--a); overflow: hidden; background: #fff; }
    .lq i { position: absolute; left: -50%; top: 100%; width: 200%; height: 200%; border-radius: 40%; background: var(--a); animation: rgbSpin ${d(3)}
    linear infinite, rgbLqFill ${d(6)}
    ease-in-out infinite; }
    @keyframes rgbLqFill { 0%, 100% { top: 100%; }
    50% { top: 20%; }
    }`
});
