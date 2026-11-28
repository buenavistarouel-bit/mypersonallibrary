// Animation: stars. A five-star rating fills from the left.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "stars",
  desc: "A five-star rating fills from the left.",
  tags: ["CSS", "Social"],
  duration: 2.6,
  easing: "ease",
  html: '<div class="st"><span>★★★★★</span><span>★★★★★</span></div>',
  css: `.st { position: relative; font-size: 28px; letter-spacing: 4px; color: #cbd5e1; line-height: 1; }
    .st span:last-child { position: absolute; left: 0; top: 0; overflow: hidden; white-space: nowrap; color: var(--a); animation: rgbStars ${d(2.6)}
    ease infinite; }
    @keyframes rgbStars { 0% { width: 0; }
    50%, 85% { width: 92%; }
    100% { width: 0; }
    }`
});
