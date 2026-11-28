// Animation: checkbox. A checkbox fills and draws its tick.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "checkbox",
  desc: "A checkbox fills and draws its tick.",
  tags: ["SVG", "Input"],
  duration: 2.4,
  easing: "ease",
  html: '<div class="cbx"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg><span>Remember me</span></div>',
  css: `.cbx { display: flex; align-items: center; gap: 10px; color: var(--t); }
    .cbx svg { width: 30px; height: 30px; padding: 4px; border-radius: 8px; animation: rgbCbBg ${d(2.4)}
    ease infinite; }
    .cbx path { fill: none; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 24; stroke-dashoffset: 24; animation: rgbCb ${d(2.4)}
    ease infinite; }
    @keyframes rgbCbBg { 0%, 25%, 100% { background: #cbd5e1; }
    35%, 85% { background: var(--a); }
    }
    @keyframes rgbCb { 0%, 30% { stroke-dashoffset: 24; }
    50%, 85% { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: 24; }
    }`
});
