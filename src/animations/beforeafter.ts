// Animation: beforeafter. A divider wipes between before and after.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "beforeafter",
  desc: "A divider wipes between before and after.",
  tags: ["CSS", "Media"],
  duration: 3,
  easing: "ease-in-out",
  html: `<div class="ba"><img src="${ph(220, 130, 'Before', '94a3b8')}" alt=""><div><img src="${ph(220, 130, 'After')}" alt=""></div><i></i></div>`,
  css: `.ba { position: relative; width: 220px; height: 130px; border-radius: 12px; overflow: hidden; }
    .ba img { width: 220px; height: 130px; border-radius: 0; box-shadow: none; }
    .ba div { position: absolute; inset: 0; animation: rgbBa ${d(3)}
    ease-in-out infinite alternate; }
    .ba i { position: absolute; top: 0; bottom: 0; width: 3px; margin-left: -1px; background: #fff; animation: rgbBaL ${d(3)}
    ease-in-out infinite alternate; }
    @keyframes rgbBa { from { clip-path: inset(0 90% 0 0); }
    to { clip-path: inset(0 10% 0 0); }
    }
    @keyframes rgbBaL { from { left: 10%; }
    to { left: 90%; }
    }`
});
