// Animation: skeleton. Placeholder lines shimmer while loading.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "skeleton",
  desc: "Placeholder lines shimmer while loading.",
  tags: ["CSS", "Loader"],
  duration: 1.4,
  easing: "linear",
  html: '<div class="skel"><i></i><i></i><i></i></div>',
  css: `.skel { width: 200px; display: grid; gap: 10px; }
    .skel i { height: 14px; border-radius: 8px; background: linear-gradient(90deg, #dbe7ff 25%, #fff 50%, #dbe7ff 75%); background-size: 200% 100%; animation: rgbSkel ${d(1.4)}
    linear infinite; }
    .skel i:nth-child(2) { width: 80%; }
    .skel i:nth-child(3) { width: 60%; }
    @keyframes rgbSkel { from { background-position: 200% 0; }
    to { background-position: -200% 0; }
    }`
});
