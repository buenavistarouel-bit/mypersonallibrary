// Animation: circle. Content opens from a growing circle.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "circle",
  desc: "Content opens from a growing circle.",
  tags: ["CSS", "Transition"],
  duration: 3,
  easing: "ease",
  html: `<div class="crc"><img src="${ph(200, 120, 'Reveal')}" alt=""></div>`,
  css: `.crc { animation: rgbCirc ${d(3)}
    ease infinite; }
    @keyframes rgbCirc { 0% { clip-path: circle(0 at 50% 50%); }
    50%, 85% { clip-path: circle(75% at 50% 50%); }
    100% { clip-path: circle(0 at 50% 50%); }
    }`
});
