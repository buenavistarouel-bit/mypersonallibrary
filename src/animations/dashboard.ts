// Animation: dashboard. KPI tiles fade in and a chart grows.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "dashboard",
  desc: "KPI tiles fade in and a chart grows.",
  tags: ["CSS", "App"],
  duration: 3,
  easing: "ease-in-out",
  html: `<div class="dbd card-w"><div class="dbd-k"><i></i><i></i><i></i></div><div class="dbd-c">${rep(6, () => '<i></i>')}</div></div>`,
  css: `.dbd { width: 230px; padding: 10px; display: grid; gap: 8px; }
    .dbd-k { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
    .dbd-k i { height: 30px; border-radius: 8px; background: #e8f1ff; border-top: 3px solid var(--a); animation: rgbFadeUp ${d(3)}
    ease infinite; }
    .dbd-k i:nth-child(2) { animation-delay: .15s; }
    .dbd-k i:nth-child(3) { animation-delay: .3s; }
    .dbd-c { display: flex; align-items: flex-end; gap: 6px; height: 70px; }
    .dbd-c i { flex: 1; border-radius: 4px 4px 0 0; background: linear-gradient(var(--a), var(--b)); transform-origin: bottom; animation: rgbGrow ${d(3)}
    ease-in-out infinite; }
    .dbd-c i:nth-child(1) { height: 40%; }
    .dbd-c i:nth-child(2) { height: 70%; }
    .dbd-c i:nth-child(3) { height: 55%; }
    .dbd-c i:nth-child(4) { height: 90%; }
    .dbd-c i:nth-child(5) { height: 65%; }
    .dbd-c i:nth-child(6) { height: 80%; }`
});
