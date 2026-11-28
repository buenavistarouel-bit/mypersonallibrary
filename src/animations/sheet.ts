// Animation: sheet. A bottom sheet slides up on a phone.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "sheet",
  desc: "A bottom sheet slides up on a phone.",
  tags: ["CSS", "Mobile"],
  duration: 3,
  easing: "ease",
  html: '<div class="sh"><div class="sh-s"><i></i><i></i><i></i></div></div>',
  css: `.sh { position: relative; width: 110px; height: 190px; border-radius: 20px; border: 5px solid #0f1e3d; overflow: hidden; background: linear-gradient(var(--a), var(--b)); }
    .sh-s { position: absolute; left: 0; right: 0; bottom: 0; height: 60%; padding: 16px 10px; display: grid; align-content: start; gap: 8px; background: #fff; border-radius: 14px 14px 0 0; animation: rgbSheet ${d(3)}
    ease infinite; }
    .sh-s::before { content: ""; justify-self: center; width: 30px; height: 4px; border-radius: 2px; background: #cbd5e1; }
    .sh-s i { height: 10px; border-radius: 5px; background: #dbe7ff; }
    @keyframes rgbSheet { 0% { transform: translateY(100%); }
    25%, 80% { transform: none; }
    100% { transform: translateY(100%); }
    }`
});
