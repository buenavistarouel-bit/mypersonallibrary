// Animation: sidebar. A sidebar folds to a rail and opens again.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "sidebar",
  desc: "A sidebar folds to a rail and opens again.",
  tags: ["CSS", "App"],
  duration: 3,
  easing: "ease-in-out",
  html: '<div class="sb card-w"><div class="sb-s"><i></i><i></i><i></i></div><div class="sb-m"><i></i><i></i></div></div>',
  css: `.sb { width: 220px; height: 130px; display: flex; overflow: hidden; }
    .sb-s { width: 80px; padding: 10px 8px; display: grid; align-content: start; gap: 8px; background: linear-gradient(var(--a), var(--b)); animation: rgbSb ${d(3)}
    ease-in-out infinite; }
    .sb-s i { height: 10px; border-radius: 5px; background: rgba(255,255,255,.7); }
    .sb-m { flex: 1; padding: 12px; display: grid; align-content: start; gap: 8px; }
    .sb-m i { height: 12px; border-radius: 6px; background: #dbe7ff; }
    @keyframes rgbSb { 0%, 30%, 100% { width: 80px; }
    50%, 80% { width: 30px; }
    }`
});
