// Animation: pin. A map pin drops and bounces into place.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "pin",
  desc: "A map pin drops and bounces into place.",
  tags: ["CSS", "Map"],
  duration: 2.6,
  easing: "ease",
  html: '<div class="pin box"><b></b><i></i></div>',
  css: `.pin { position: relative; background-color: #e8f1ff; background-image: repeating-linear-gradient(0deg, transparent 0 28px, #fff 28px 31px), repeating-linear-gradient(90deg, transparent 0 40px, #fff 40px 43px); }
    .pin i { position: absolute; left: 50%; top: 40%; width: 28px; height: 28px; margin-left: -14px; border-radius: 50% 50% 50% 0; background: var(--a); animation: rgbPin ${d(2.6)}
    ease infinite; }
    .pin b { position: absolute; left: 50%; top: calc(40% + 30px); width: 20px; height: 6px; margin-left: -10px; border-radius: 50%; background: rgba(15,30,61,.25); }
    @keyframes rgbPin { 0% { opacity: 0; transform: translateY(-80px) rotate(-45deg); }
    30% { opacity: 1; transform: rotate(-45deg); }
    40% { transform: translateY(-8px) rotate(-45deg); }
    50%, 85% { opacity: 1; transform: rotate(-45deg); }
    100% { opacity: 0; transform: rotate(-45deg); }
    }`
});
