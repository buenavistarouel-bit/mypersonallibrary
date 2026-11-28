// Animation: check. A circle and checkmark draw in.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "check",
  desc: "A circle and checkmark draw in.",
  tags: ["SVG", "Feedback"],
  duration: 2.6,
  easing: "ease",
  html: '<svg class="chk" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-16"/></svg>',
  css: `.chk { width: 90px; height: 90px; }
    .chk circle, .chk path { fill: none; stroke: var(--a); stroke-linecap: round; stroke-linejoin: round; }
    .chk circle { stroke-width: 3; stroke-dasharray: 151; stroke-dashoffset: 151; animation: rgbDrawC ${d(2.6)}
    ease infinite; }
    .chk path { stroke-width: 4; stroke-dasharray: 36; stroke-dashoffset: 36; animation: rgbDrawP ${d(2.6)}
    ease infinite; }
    @keyframes rgbDrawC { 35%, 85% { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: 151; }
    }
    @keyframes rgbDrawP { 0%, 30% { stroke-dashoffset: 36; }
    55%, 85% { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: 36; }
    }`
});
