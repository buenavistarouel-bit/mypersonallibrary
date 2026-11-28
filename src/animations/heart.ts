// Animation: heart. A heart beats twice, then rests.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "heart",
  desc: "A heart beats twice, then rests.",
  tags: ["CSS", "Loop"],
  duration: 1.2,
  easing: "ease-in-out",
  html: '<div class="hrt"></div>',
  css: `.hrt { position: relative; width: 44px; height: 44px; margin-top: 16px; background: var(--a); transform: rotate(45deg); animation: rgbHeart ${d(1.2)}
    ease-in-out infinite; }
    .hrt::before, .hrt::after { content: ""; position: absolute; width: 44px; height: 44px; border-radius: 50%; background: var(--a); }
    .hrt::before { left: -22px; }
    .hrt::after { top: -22px; }
    @keyframes rgbHeart { 0%, 30%, 100% { transform: rotate(45deg) scale(1); }
    15% { transform: rotate(45deg) scale(1.2); }
    45% { transform: rotate(45deg) scale(1.12); }
    }`
});
