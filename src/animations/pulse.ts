// Animation: pulse. Glows outward in a steady pulse.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "pulse",
  desc: "Glows outward in a steady pulse.",
  tags: ["CSS", "Attention"],
  duration: 1.8,
  easing: "ease-out",
  html: '<span class="pbtn a-pulse">Get started</span>',
  css: `.a-pulse { animation: rgbPulse ${d(1.8)}
    ease-out infinite; }
    @keyframes rgbPulse { 0% { box-shadow: 0 0 0 0 rgba(59,130,246,.6); }
    100% { box-shadow: 0 0 0 18px rgba(59,130,246,0); }
    }`
});
