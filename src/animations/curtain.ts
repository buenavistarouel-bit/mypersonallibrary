// Animation: curtain. A color panel wipes across to change view.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "curtain",
  desc: "A color panel wipes across to change view.",
  tags: ["CSS", "Transition"],
  duration: 3,
  easing: "ease-in-out",
  html: '<div class="ctn box card-w"><span>New page</span><i></i></div>',
  css: `.ctn { position: relative; display: grid; place-items: center; font-weight: 600; color: #0f1e3d; }
    .ctn i { position: absolute; inset: 0; background: linear-gradient(90deg, var(--a), var(--b)); animation: rgbCurtain ${d(3)}
    ease-in-out infinite; }
    @keyframes rgbCurtain { 0% { transform: translateX(-100%); }
    30%, 45% { transform: none; }
    75%, 100% { transform: translateX(100%); }
    }`
});
