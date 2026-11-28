// Animation: avatars. Avatars slide in to form a stack.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "avatars",
  desc: "Avatars slide in to form a stack.",
  tags: ["CSS", "Social"],
  duration: 3,
  easing: "ease",
  html: `<div class="av">${rep(4, i => `<img style="--i:${i}" src="${ph(44, 44, String.fromCharCode(65 + i), ['3b82f6', '1e40af', '60a5fa', '0369a1'][i])}" alt="">`)}</div>`,
  css: `.av { display: flex; padding-left: 12px; }
    .av img { width: 44px; height: 44px; margin-left: -12px; border-radius: 50%; border: 3px solid #fff; opacity: 0; animation: rgbAv ${d(3)}
    ease infinite; animation-delay: calc(var(--i) * .15s); }
    @keyframes rgbAv { 0% { opacity: 0; transform: translateX(-10px); }
    20%, 80% { opacity: 1; transform: none; }
    100% { opacity: 0; }
    }`
});
