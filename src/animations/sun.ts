// Animation: sun. Sun rays turn slowly around the sun.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "sun",
  desc: "Sun rays turn slowly around the sun.",
  tags: ["CSS", "Icon"],
  duration: 8,
  easing: "linear",
  html: '<div class="sun"><i></i></div>',
  css: `.sun { position: relative; width: 120px; height: 120px; display: grid; place-items: center; }
    .sun::before { content: ""; position: absolute; inset: 0; background: repeating-conic-gradient(var(--a) 0 6deg, transparent 6deg 30deg); -webkit-mask: radial-gradient(circle, transparent 40px, #000 41px 58px, transparent 59px); mask: radial-gradient(circle, transparent 40px, #000 41px 58px, transparent 59px); animation: rgbSpin ${d(8)}
    linear infinite; }
    .sun i { width: 60px; height: 60px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #fde68a, #f59e0b); }`
});
