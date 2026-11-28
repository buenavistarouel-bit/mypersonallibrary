// Animation: like. A heart squeezes and bursts into sparks.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "like",
  desc: "A heart squeezes and bursts into sparks.",
  tags: ["SVG", "Feedback"],
  duration: 2,
  easing: "ease",
  html: `<div class="lk"><svg viewBox="0 0 24 24">${HEART}</svg>${rep(6, i => `<i style="--i:${i}"></i>`)}</div>`,
  css: `.lk { position: relative; width: 60px; height: 60px; display: grid; place-items: center; }
    .lk svg { width: 44px; height: 44px; fill: var(--a); animation: rgbLike ${d(2)}
    ease infinite; }
    .lk i { position: absolute; top: 50%; left: 50%; width: 8px; height: 8px; margin: -4px; border-radius: 50%; background: var(--a); opacity: 0; animation: rgbSpark ${d(2)}
    ease-out infinite; }
    @keyframes rgbLike { 0%, 15%, 55%, 100% { transform: scale(1); }
    25% { transform: scale(.7); }
    40% { transform: scale(1.25); }
    }
    @keyframes rgbSpark { 0%, 25% { opacity: 0; transform: rotate(calc(var(--i) * 60deg)) translateY(0); }
    35% { opacity: 1; }
    65%, 100% { opacity: 0; transform: rotate(calc(var(--i) * 60deg)) translateY(-40px); }
    }`
});
