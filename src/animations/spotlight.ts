// Animation: spotlight. A spotlight moves across hidden content.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "spotlight",
  desc: "A spotlight moves across hidden content.",
  tags: ["CSS", "Pointer"],
  duration: 3,
  easing: "ease-in-out",
  html: '<div class="sl box"><span>Hidden message</span></div>',
  css: `@property --sx { syntax: '<percentage>'; inherits: false; initial-value: 20%; }
    .sl { display: grid; place-items: center; color: #fff; font-weight: 600; background: linear-gradient(135deg, var(--b), #0b1630); -webkit-mask: radial-gradient(circle 60px at var(--sx) 50%, #000 40%, rgba(0,0,0,.15)); mask: radial-gradient(circle 60px at var(--sx) 50%, #000 40%, rgba(0,0,0,.15)); animation: rgbSpot ${d(3)}
    ease-in-out infinite alternate; }
    @keyframes rgbSpot { to { --sx: 80%; }
    }`
});
