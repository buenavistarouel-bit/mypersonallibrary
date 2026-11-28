// Animation: ring. A progress ring draws to 80%.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "ring",
  desc: "A progress ring draws to 80%.",
  tags: ["SVG", "Data"],
  duration: 2.6,
  easing: "ease-in-out",
  html: '<svg class="ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32"/><circle class="ring-v" cx="40" cy="40" r="32"/></svg>',
  css: `.ring { width: 110px; height: 110px; transform: rotate(-90deg); }
    .ring circle { fill: none; stroke: #dbe7ff; stroke-width: 8; }
    .ring .ring-v { stroke: var(--a); stroke-linecap: round; stroke-dasharray: 201; stroke-dashoffset: 201; animation: rgbRing ${d(2.6)}
    ease-in-out infinite; }
    @keyframes rgbRing { 60%, 85% { stroke-dashoffset: 40; }
    100% { stroke-dashoffset: 201; }
    }`
});
