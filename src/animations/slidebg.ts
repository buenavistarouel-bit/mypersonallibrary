// Animation: slidebg. A blue gradient flows across the button.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "slidebg",
  desc: "A blue gradient flows across the button.",
  tags: ["CSS", "Gradient"],
  duration: 3,
  easing: "linear",
  html: '<span class="pbtn a-sbg">Join now</span>',
  css: `.a-sbg { background: linear-gradient(90deg, var(--a), var(--b), #93c5fd, var(--a)); background-size: 300% 100%; animation: rgbSlide ${d(3)}
    linear infinite; }
    @keyframes rgbSlide { to { background-position: 300% 0; }
    }`
});
