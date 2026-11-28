// Animation: blurin. Text comes into focus from a blur.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "blurin",
  desc: "Text comes into focus from a blur.",
  tags: ["CSS", "Text"],
  duration: 2.6,
  easing: "ease-out",
  html: '<span class="bl">Focus on what matters</span>',
  css: `.bl { font-weight: 600; color: var(--t); animation: rgbBlur ${d(2.6)}
    ease-out infinite; }
    @keyframes rgbBlur { 0% { filter: blur(10px); opacity: 0; letter-spacing: .3em; }
    40%, 80% { filter: blur(0); opacity: 1; letter-spacing: normal; }
    100% { opacity: 0; }
    }`
});
