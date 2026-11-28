// Animation: marquee. A row of logos scrolls without end.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "marquee",
  desc: "A row of logos scrolls without end.",
  tags: ["CSS", "Loop"],
  duration: 8,
  easing: "linear",
  html: `<div class="marq"><div class="marq-t">${LOGOS}${LOGOS}</div></div>`,
  css: `.marq { width: 240px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent); mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent); }
    .marq-t { display: flex; width: max-content; animation: rgbMarq ${d(8)}
    linear infinite; }
    .marq-t img { margin-right: 12px; box-shadow: none; }
    @keyframes rgbMarq { to { transform: translateX(-50%); }
    }`
});
