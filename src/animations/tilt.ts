// Animation: tilt. Tilts slightly left and right.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "tilt",
  desc: "Tilts slightly left and right.",
  tags: ["CSS", "Hover"],
  duration: 3,
  easing: "ease-in-out",
  html: `<div class="a-tilt">${IMG}</div>`,
  css: `.a-tilt { animation: rgbTilt ${d(3)}
    ease-in-out infinite; }
    @keyframes rgbTilt { 25% { transform: rotate(-5deg); }
    75% { transform: rotate(5deg); }
    }`
});
