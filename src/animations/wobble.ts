// Animation: wobble. Short side-to-side shake.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "wobble",
  desc: "Short side-to-side shake.",
  tags: ["CSS", "Attention"],
  duration: 2,
  easing: "ease",
  html: '<span class="pbtn a-wob">Click me</span>',
  css: `.a-wob { animation: rgbWob ${d(2)}
    ease infinite; }
    @keyframes rgbWob { 0%, 60%, 100% { transform: none; }
    10% { transform: translateX(-6px) rotate(-3deg); }
    20% { transform: translateX(6px) rotate(3deg); }
    30% { transform: translateX(-4px); }
    40% { transform: translateX(4px); }
    }`
});
