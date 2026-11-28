// Animation: scan. A scan line sweeps over a QR code.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "scan",
  desc: "A scan line sweeps over a QR code.",
  tags: ["CSS", "Mobile"],
  duration: 2,
  easing: "ease-in-out",
  html: `<div class="scn card-w"><img src="${ph(110, 110, 'QR', 'e2e8f0', '0f1e3d')}" alt=""><i></i></div>`,
  css: `.scn { position: relative; padding: 10px; }
    .scn img { width: 110px; height: 110px; border-radius: 4px; box-shadow: none; }
    .scn i { position: absolute; left: 6px; right: 6px; top: 10px; height: 3px; border-radius: 2px; background: var(--a); box-shadow: 0 0 12px var(--a); animation: rgbScan ${d(2)}
    ease-in-out infinite alternate; }
    @keyframes rgbScan { to { transform: translateY(108px); }
    }`
});
