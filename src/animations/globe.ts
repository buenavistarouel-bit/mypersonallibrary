// Animation: globe. Globe lines turn like a spinning planet.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "globe",
  desc: "Globe lines turn like a spinning planet.",
  tags: ["CSS", "3D"],
  duration: 4,
  easing: "linear",
  html: '<div class="glb"><i></i><i></i><i></i></div>',
  css: `.glb { position: relative; width: 120px; height: 120px; border-radius: 50%; overflow: hidden; background: radial-gradient(circle at 35% 35%, #93c5fd, var(--a) 50%, var(--b)); }
    .glb::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 2px; background: rgba(255,255,255,.6); }
    .glb i { position: absolute; inset: 0; border-radius: 50%; border: 2px solid rgba(255,255,255,.6); animation: rgbGlobe ${d(4)}
    linear infinite; }
    .glb i:nth-child(2) { animation-delay: ${d(-1.33)}; }
    .glb i:nth-child(3) { animation-delay: ${d(-2.66)}; }
    @keyframes rgbGlobe { from { transform: scaleX(1); }
    to { transform: scaleX(-1); }
    }`
});
