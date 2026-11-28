// Animation: gridfloor. A glowing grid floor scrolls toward you.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "gridfloor",
  desc: "A glowing grid floor scrolls toward you.",
  tags: ["CSS", "3D"],
  duration: 1.5,
  easing: "linear",
  html: '<div class="gf box"><i></i></div>',
  css: `.gf { perspective: 200px; background: linear-gradient(#0b1630, var(--b)); }
    .gf i { display: block; width: 200%; height: 200%; margin: 60px 0 0 -50%; transform: rotateX(60deg); transform-origin: top; background-image: linear-gradient(var(--a) 1px, transparent 1px), linear-gradient(90deg, var(--a) 1px, transparent 1px); background-size: 24px 24px; animation: rgbGrid ${d(1.5)}
    linear infinite; }
    @keyframes rgbGrid { to { background-position: 0 24px; }
    }`
});
