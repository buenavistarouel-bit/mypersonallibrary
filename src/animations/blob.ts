// Animation: blob. A soft shape morphs and turns.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "blob",
  desc: "A soft shape morphs and turns.",
  tags: ["CSS", "Ambient"],
  duration: 6,
  easing: "ease-in-out",
  html: '<div class="blob"></div>',
  css: `.blob { width: 120px; height: 120px; background: linear-gradient(135deg, #93c5fd, var(--b)); border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%; animation: rgbBlob ${d(6)}
    ease-in-out infinite; }
    @keyframes rgbBlob { 50% { border-radius: 60% 40% 35% 65% / 55% 60% 40% 45%; transform: rotate(180deg) scale(1.08); }
    100% { transform: rotate(360deg); }
    }`
});
