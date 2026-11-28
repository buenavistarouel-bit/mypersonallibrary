// Animation: toggle. A switch flips on and off.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "toggle",
  desc: "A switch flips on and off.",
  tags: ["CSS", "Input"],
  duration: 2.4,
  easing: "ease",
  html: '<div class="sw"><i></i></div>',
  css: `.sw { position: relative; width: 64px; height: 34px; border-radius: 999px; background: #c7d7f5; animation: rgbSwBg ${d(2.4)}
    ease infinite; }
    .sw i { position: absolute; top: 4px; left: 4px; width: 26px; height: 26px; border-radius: 50%; background: #fff; animation: rgbSwKnob ${d(2.4)}
    ease infinite; }
    @keyframes rgbSwBg { 0%, 40%, 100% { background: #c7d7f5; }
    50%, 90% { background: var(--a); }
    }
    @keyframes rgbSwKnob { 0%, 40%, 100% { transform: none; }
    50%, 90% { transform: translateX(30px); }
    }`
});
