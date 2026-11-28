// Animation: tabbar. An active pill slides across tabs.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "tabbar",
  desc: "An active pill slides across tabs.",
  tags: ["CSS", "Navigation"],
  duration: 4,
  easing: "ease",
  html: '<div class="tb"><span></span><i></i><i></i><i></i><i></i></div>',
  css: `.tb { position: relative; display: flex; padding: 6px; background: #fff; border-radius: 999px; box-shadow: 0 8px 20px rgba(15,30,61,.15); }
    .tb span { position: absolute; top: 6px; left: 6px; width: 44px; height: 36px; border-radius: 999px; background: linear-gradient(90deg, var(--a), var(--b)); animation: rgbTab ${d(4)}
    ease infinite; }
    .tb i { position: relative; width: 44px; height: 36px; }
    .tb i::after { content: ""; position: absolute; inset: 12px 14px; border-radius: 4px; background: #94a3b8; }
    @keyframes rgbTab { 0%, 20%, 100% { transform: none; }
    25%, 45% { transform: translateX(44px); }
    50%, 70% { transform: translateX(88px); }
    75%, 95% { transform: translateX(132px); }
    }`
});
