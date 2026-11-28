// Animation: stripes. Diagonal stripes slide without end.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "stripes",
  desc: "Diagonal stripes slide without end.",
  tags: ["CSS", "Ambient"],
  duration: 1.2,
  easing: "linear",
  html: '<div class="sp box"></div>',
  css: `.sp { background: repeating-linear-gradient(45deg, var(--a) 0 16px, var(--b) 16px 32px); background-size: 45.25px 45.25px; animation: rgbStripe ${d(1.2)}
    linear infinite; }
    @keyframes rgbStripe { to { background-position: 45.25px 0; }
    }`
});
