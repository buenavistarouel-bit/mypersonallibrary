// Animation: slider. A range slider thumb glides back and forth.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "slider",
  desc: "A range slider thumb glides back and forth.",
  tags: ["CSS", "Input"],
  duration: 3,
  easing: "ease-in-out",
  html: '<div class="rs"><i></i><b></b></div>',
  css: `.rs { position: relative; width: 200px; height: 8px; border-radius: 4px; background: #dbe7ff; }
    .rs i { position: absolute; left: 0; top: 0; height: 100%; border-radius: 4px; background: var(--a); animation: rgbRsW ${d(3)}
    ease-in-out infinite; }
    .rs b { position: absolute; top: -8px; width: 24px; height: 24px; margin-left: -12px; border-radius: 50%; background: #fff; border: 3px solid var(--a); animation: rgbRsL ${d(3)}
    ease-in-out infinite; }
    @keyframes rgbRsW { 0%, 100% { width: 15%; }
    50% { width: 85%; }
    }
    @keyframes rgbRsL { 0%, 100% { left: 15%; }
    50% { left: 85%; }
    }`
});
