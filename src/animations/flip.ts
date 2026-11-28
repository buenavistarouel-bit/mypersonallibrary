// Animation: flip. Turns over on the Y axis and back.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "flip",
  desc: "Turns over on the Y axis and back.",
  tags: ["CSS", "3D"],
  duration: 3,
  easing: "ease-in-out",
  html: `<div class="a-flip">${IMG}</div>`,
  css: `.a-flip { animation: rgbFlip ${d(3)}
    ease-in-out infinite; }
    @keyframes rgbFlip { 0%, 20% { transform: rotateY(0); }
    50%, 70% { transform: rotateY(180deg); }
    100% { transform: rotateY(360deg); }
    }`
});
