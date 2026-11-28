// Animation: aurora. Soft blurred lights drift on a dark panel.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "aurora",
  desc: "Soft blurred lights drift on a dark panel.",
  tags: ["CSS", "Ambient"],
  duration: 6,
  easing: "ease-in-out",
  html: '<div class="aur box"><i></i><i></i><i></i></div>',
  css: `.aur { position: relative; background: #0b1630; }
    .aur i { position: absolute; width: 140px; height: 140px; border-radius: 50%; filter: blur(30px); opacity: .8; animation: rgbAur ${d(6)}
    ease-in-out infinite alternate; }
    .aur i:nth-child(1) { background: var(--a); left: -20px; top: -30px; }
    .aur i:nth-child(2) { background: var(--b); right: -30px; top: 10px; animation-delay: ${d(-2)}; }
    .aur i:nth-child(3) { background: #93c5fd; left: 60px; bottom: -60px; animation-delay: ${d(-4)}; }
    @keyframes rgbAur { to { transform: translate(40px, 20px) scale(1.2); }
    }`
});
