// Animation: lift. Rises with a deeper shadow.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "lift",
  desc: "Rises with a deeper shadow.",
  tags: ["CSS", "Hover"],
  duration: 2.4,
  easing: "ease-in-out",
  html: `<div class="a-lift">${IMG}</div>`,
  css: `.a-lift { border-radius: 10px; animation: rgbLift ${d(2.4)}
    ease-in-out infinite; }
    @keyframes rgbLift { 50% { transform: translateY(-10px); box-shadow: 0 20px 30px rgba(15,30,61,.25); }
    }`
});
