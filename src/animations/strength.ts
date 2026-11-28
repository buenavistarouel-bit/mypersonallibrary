// Animation: strength. A password meter goes from weak to strong.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "strength",
  desc: "A password meter goes from weak to strong.",
  tags: ["CSS", "Input"],
  duration: 3,
  easing: "ease",
  html: '<div class="pw"><div class="pw-f">&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</div><div class="pw-b"><i></i></div></div>',
  css: `.pw { width: 200px; display: grid; gap: 8px; }
    .pw-f { padding: 8px 12px; border-radius: 10px; border: 2px solid #cbd5e1; background: #fff; color: #0f1e3d; letter-spacing: 2px; }
    .pw-b { height: 8px; border-radius: 4px; background: #e2e8f0; overflow: hidden; }
    .pw-b i { display: block; height: 100%; animation: rgbPw ${d(3)}
    ease infinite; }
    @keyframes rgbPw { 0% { width: 0; background: #94a3b8; }
    30% { width: 33%; background: #93c5fd; }
    60%, 90% { width: 100%; background: var(--a); }
    100% { width: 0; }
    }`
});
