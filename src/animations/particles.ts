// Animation: particles. Small dots rise and fade away.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "particles",
  desc: "Small dots rise and fade away.",
  tags: ["CSS", "Ambient"],
  duration: 3,
  easing: "linear",
  html: `<div class="pt box">${rep(12, i => `<i style="--i:${i};--x:${(i * 37) % 95}%"></i>`)}</div>`,
  css: `.pt { position: relative; }
    .pt i { position: absolute; bottom: -10px; left: var(--x); width: 8px; height: 8px; border-radius: 50%; background: var(--a); opacity: .7; animation: rgbRiseP ${d(3)}
    linear infinite; animation-delay: calc(var(--i) * -.27s); }
    @keyframes rgbRiseP { to { transform: translateY(-170px); opacity: 0; }
    }`
});
