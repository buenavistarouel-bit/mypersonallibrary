// Animation: bar. Bar fills left to right and loops.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "bar",
  desc: "Bar fills left to right and loops.",
  tags: ["CSS", "Progress"],
  duration: 2,
  easing: "ease-in-out",
  html: '<div class="pbar"><i></i></div>',
  css: `.pbar { width: 200px; height: 10px; border-radius: 999px; background: #fff; overflow: hidden; }
    .pbar i { display: block; height: 100%; background: linear-gradient(90deg, var(--a), var(--b)); animation: rgbFill ${d(2)}
    ease-in-out infinite; }
    @keyframes rgbFill { 0% { width: 0; }
    70%, 100% { width: 100%; }
    }`
});
