// Animation: donut. A two-part donut chart fills around.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "donut",
  desc: "A two-part donut chart fills around.",
  tags: ["CSS", "Data"],
  duration: 3,
  easing: "ease",
  html: '<div class="dn"></div>',
  css: `@property --p { syntax: '<percentage>'; inherits: false; initial-value: 0%; }
    .dn { width: 110px; height: 110px; border-radius: 50%; background: conic-gradient(var(--a) 0 calc(var(--p) * .55), var(--b) 0 var(--p), #dbe7ff 0); -webkit-mask: radial-gradient(circle, transparent 30px, #000 31px); mask: radial-gradient(circle, transparent 30px, #000 31px); animation: rgbDonut ${d(3)}
    ease infinite; }
    @keyframes rgbDonut { from { --p: 0%; }
    60%, 85% { --p: 100%; }
    to { --p: 0%; }
    }`
});
