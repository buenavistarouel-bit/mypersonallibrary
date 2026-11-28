// Animation: rise. Slides up and fades in, holds, then fades out.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "rise",
  desc: "Slides up and fades in, holds, then fades out.",
  tags: ["CSS", "Entrance"],
  duration: 2.4,
  easing: "ease-out",
  html: `<div class="a-rise">${IMG}</div>`,
  css: `.a-rise { animation: rgbRise ${d(2.4)}
    ease-out infinite; }
    @keyframes rgbRise { 0% { opacity: 0; transform: translateY(24px); }
    30%, 80% { opacity: 1; transform: none; }
    100% { opacity: 0; }
    }`
});
