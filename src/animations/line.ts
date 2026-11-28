// Animation: line. A line chart draws itself.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "line",
  desc: "A line chart draws itself.",
  tags: ["SVG", "Data"],
  duration: 2.6,
  easing: "ease",
  html: '<svg class="lc" viewBox="0 0 200 100"><polyline points="0,80 30,60 60,70 90,35 120,45 150,20 200,30"/></svg>',
  css: `.lc { width: 220px; height: 110px; }
    .lc polyline { fill: none; stroke: var(--a); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 300; stroke-dashoffset: 300; animation: rgbLine ${d(2.6)}
    ease infinite; }
    @keyframes rgbLine { 60%, 85% { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: 300; }
    }`
});
