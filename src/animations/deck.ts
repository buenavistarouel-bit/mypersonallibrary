// Animation: deck. A stack of cards fans out and back.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "deck",
  desc: "A stack of cards fans out and back.",
  tags: ["CSS", "Cards"],
  duration: 3,
  easing: "ease",
  html: '<div class="dk"><i class="l"></i><i class="r"></i><i></i></div>',
  css: `.dk { position: relative; width: 110px; height: 150px; }
    .dk i { position: absolute; inset: 0; border-radius: 14px; border: 3px solid #fff; background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 8px 20px rgba(15,30,61,.2); }
    .dk .l { animation: rgbFanL ${d(3)}
    ease infinite; }
    .dk .r { animation: rgbFanR ${d(3)}
    ease infinite; }
    @keyframes rgbFanL { 0%, 20%, 100% { transform: none; }
    50%, 80% { transform: translateX(-40px) rotate(-12deg); }
    }
    @keyframes rgbFanR { 0%, 20%, 100% { transform: none; }
    50%, 80% { transform: translateX(40px) rotate(12deg); }
    }`
});
