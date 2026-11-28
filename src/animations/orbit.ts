// Animation: orbit. Dots circle a center point.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "orbit",
  desc: "Dots circle a center point.",
  tags: ["CSS", "Loop"],
  duration: 3,
  easing: "linear",
  html: '<div class="orbit"><b></b><i></i><i></i><i></i></div>',
  css: `.orbit { position: relative; width: 130px; height: 130px; }
    .orbit b { position: absolute; inset: 47px; border-radius: 50%; background: linear-gradient(135deg, var(--a), var(--b)); }
    .orbit i { position: absolute; top: 58px; left: 58px; width: 14px; height: 14px; border-radius: 50%; background: var(--a); animation: rgbOrbit ${d(3)}
    linear infinite; }
    .orbit i:nth-of-type(2) { animation-delay: ${d(-1)}; background: #93c5fd; }
    .orbit i:nth-of-type(3) { animation-delay: ${d(-2)}; background: var(--b); }
    @keyframes rgbOrbit { from { transform: rotate(0) translateX(52px); }
    to { transform: rotate(360deg) translateX(52px); }
    }`
});
