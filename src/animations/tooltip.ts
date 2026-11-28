// Animation: tooltip. A hint appears above a button.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "tooltip",
  desc: "A hint appears above a button.",
  tags: ["CSS", "Overlay"],
  duration: 2.6,
  easing: "ease",
  html: '<div class="tt"><b>Hover me</b><span>Helpful hint</span></div>',
  css: `.tt { position: relative; margin-top: 40px; }
    .tt b { display: inline-block; padding: 8px 18px; border-radius: 999px; background: var(--a); color: #fff; }
    .tt span { position: absolute; bottom: calc(100% + 10px); left: 50%; padding: 4px 12px; border-radius: 8px; background: #0f1e3d; color: #fff; white-space: nowrap; animation: rgbTip ${d(2.6)}
    ease infinite; }
    @keyframes rgbTip { 0%, 20% { opacity: 0; transform: translate(-50%, 6px); }
    35%, 80% { opacity: 1; transform: translate(-50%, 0); }
    100% { opacity: 0; transform: translate(-50%, 0); }
    }`
});
