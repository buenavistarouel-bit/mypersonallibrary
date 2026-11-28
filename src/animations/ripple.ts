// Animation: ripple. Rings spread out from a center dot.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "ripple",
  desc: "Rings spread out from a center dot.",
  tags: ["CSS", "Feedback"],
  duration: 2.4,
  easing: "ease-out",
  html: '<div class="rip"><i></i><i></i><i></i></div>',
  css: `.rip { position: relative; width: 140px; height: 140px; }
    .rip::after { content: ""; position: absolute; inset: 55px; border-radius: 50%; background: var(--a); }
    .rip i { position: absolute; inset: 0; border-radius: 50%; border: 3px solid var(--a); opacity: 0; animation: rgbRip ${d(2.4)}
    ease-out infinite; }
    .rip i:nth-child(2) { animation-delay: ${d(.8)}; }
    .rip i:nth-child(3) { animation-delay: ${d(1.6)}; }
    @keyframes rgbRip { 0% { transform: scale(.3); opacity: 1; }
    100% { transform: scale(1); opacity: 0; }
    }`
});
