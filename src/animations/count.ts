// Animation: count. A number counts up to its total.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "count",
  desc: "A number counts up to its total.",
  tags: ["CSS", "Data"],
  duration: 3,
  easing: "ease-out",
  html: '<div class="cnt-w"><b class="cnt"></b><span>happy customers</span></div>',
  css: `@property --n { syntax: '<integer>'; inherits: false; initial-value: 0; }
    .cnt-w { display: grid; justify-items: center; color: var(--t); }
    .cnt { counter-reset: n var(--n); animation: rgbCount ${d(3)}
    ease-out infinite; }
    .cnt::after { content: counter(n) "+"; }
    @keyframes rgbCount { from { --n: 0; }
    60%, to { --n: 2480; }
    }`
});
