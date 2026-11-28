// Animation: dots. Three dots bounce in sequence.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "dots",
  desc: "Three dots bounce in sequence.",
  tags: ["CSS", "Loader"],
  duration: 1,
  easing: "ease",
  html: '<div class="dots"><i></i><i></i><i></i></div>',
  css: `.dots { display: flex; gap: 8px; }
    .dots i { width: 14px; height: 14px; border-radius: 50%; background: var(--a); animation: rgbBounce ${d(1)}
    ease infinite; }
    .dots i:nth-child(2) { animation-delay: .15s; }
    .dots i:nth-child(3) { animation-delay: .3s; }`
});
