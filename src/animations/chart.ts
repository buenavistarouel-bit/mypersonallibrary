// Animation: chart. Bars grow from the baseline.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "chart",
  desc: "Bars grow from the baseline.",
  tags: ["CSS", "Data"],
  duration: 2.4,
  easing: "ease-in-out",
  html: `<div class="chart">${rep(5, () => '<i></i>')}</div>`,
  css: `.chart { display: flex; align-items: flex-end; gap: 10px; height: 110px; }
    .chart i { width: 22px; border-radius: 6px 6px 0 0; background: linear-gradient(var(--a), var(--b)); transform-origin: bottom; animation: rgbGrow ${d(2.4)}
    ease-in-out infinite; }
    .chart i:nth-child(1) { height: 44px; }
    .chart i:nth-child(2) { height: 77px; animation-delay: .1s; }
    .chart i:nth-child(3) { height: 60px; animation-delay: .2s; }
    .chart i:nth-child(4) { height: 99px; animation-delay: .3s; }
    .chart i:nth-child(5) { height: 71px; animation-delay: .4s; }`
});
