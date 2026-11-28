// Animation: stepper. Step dots light up in order.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "stepper",
  desc: "Step dots light up in order.",
  tags: ["CSS", "Progress"],
  duration: 4,
  easing: "ease",
  html: `<div class="stp">${rep(4, i => `<i style="--i:${i}"></i>`)}</div>`,
  css: `.stp { position: relative; display: flex; gap: 40px; }
    .stp::before { content: ""; position: absolute; left: 8px; right: 8px; top: 8px; height: 3px; background: #dbe7ff; }
    .stp i { position: relative; width: 18px; height: 18px; border-radius: 50%; background: #dbe7ff; animation: rgbStep ${d(4)}
    ease infinite; animation-delay: calc(var(--k) * var(--i) * .5s); }
    @keyframes rgbStep { 0% { background: #dbe7ff; transform: none; }
    10% { transform: scale(1.3); }
    15%, 80% { background: var(--a); transform: none; }
    100% { background: #dbe7ff; }
    }`
});
