// Animation: cube. A cube turns in 3D space.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "cube",
  desc: "A cube turns in 3D space.",
  tags: ["CSS", "3D"],
  duration: 6,
  easing: "linear",
  html: `<div class="cube-w"><div class="cube">${rep(6, () => '<i></i>')}</div></div>`,
  css: `.cube-w { perspective: 500px; }
    .cube { position: relative; width: 70px; height: 70px; transform-style: preserve-3d; animation: rgbCube ${d(6)}
    linear infinite; }
    .cube i { position: absolute; inset: 0; border: 2px solid #fff; background: var(--a); opacity: .8; }
    .cube i:nth-child(1) { transform: translateZ(35px); }
    .cube i:nth-child(2) { transform: rotateY(180deg) translateZ(35px); }
    .cube i:nth-child(3) { transform: rotateY(90deg) translateZ(35px); }
    .cube i:nth-child(4) { transform: rotateY(-90deg) translateZ(35px); }
    .cube i:nth-child(5) { transform: rotateX(90deg) translateZ(35px); }
    .cube i:nth-child(6) { transform: rotateX(-90deg) translateZ(35px); }
    @keyframes rgbCube { to { transform: rotateX(360deg) rotateY(360deg); }
    }`
});
