// Animation: kanban. A task card moves across board columns.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "kanban",
  desc: "A task card moves across board columns.",
  tags: ["CSS", "App"],
  duration: 4,
  easing: "ease-in-out",
  html: '<div class="kb"><div></div><div></div><div></div><i></i></div>',
  css: `.kb { position: relative; display: flex; gap: 10px; }
    .kb div { width: 70px; height: 120px; border-radius: 10px; background: rgba(255,255,255,.7); border: 1px dashed #94a3b8; }
    .kb i { position: absolute; top: 12px; left: 6px; width: 58px; height: 34px; border-radius: 8px; background: #fff; border-left: 4px solid var(--a); box-shadow: 0 4px 10px rgba(15,30,61,.15); animation: rgbKb ${d(4)}
    ease-in-out infinite; }
    @keyframes rgbKb { 0%, 15%, 100% { transform: none; }
    30%, 45% { transform: translateX(80px) rotate(3deg); }
    60%, 80% { transform: translateX(160px); }
    }`
});
