// Animation: waves. Two wave lines drift sideways.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "waves",
  desc: "Two wave lines drift sideways.",
  tags: ["SVG", "Ambient"],
  duration: 3,
  easing: "linear",
  html: '<svg class="wv" viewBox="0 0 200 60"><path d="M0 30Q25 10 50 30T100 30T150 30T200 30T250 30T300 30T350 30T400 30"/><path class="w2" d="M0 30Q25 10 50 30T100 30T150 30T200 30T250 30T300 30T350 30T400 30"/></svg>',
  css: `.wv { width: 220px; height: 70px; overflow: hidden; }
    .wv path { fill: none; stroke: var(--a); stroke-width: 3; animation: rgbWave ${d(3)}
    linear infinite; }
    .wv .w2 { stroke: var(--b); opacity: .6; transform: translateY(10px); animation-duration: ${d(4.5)}; }
    @keyframes rgbWave { to { transform: translateX(-100px); }
    }`
});
