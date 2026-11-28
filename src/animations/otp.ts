// Animation: otp. Code boxes fill one digit at a time.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "otp",
  desc: "Code boxes fill one digit at a time.",
  tags: ["CSS", "Input"],
  duration: 4,
  easing: "ease",
  html: `<div class="otp">${[4, 8, 1, 5, 9, 2].map((n, i) => `<i style="--i:${i}">${n}</i>`).join('')}</div>`,
  css: `.otp { display: flex; gap: 6px; }
    .otp i { width: 32px; height: 40px; border-radius: 8px; border: 2px solid #cbd5e1; background: #fff; display: grid; place-items: center; font-weight: 700; color: transparent; animation: rgbOtp ${d(4)}
    ease infinite; animation-delay: calc(var(--k) * var(--i) * .3s); }
    @keyframes rgbOtp { 0% { color: transparent; border-color: #cbd5e1; }
    10%, 70% { color: #0f1e3d; border-color: var(--a); }
    80%, 100% { color: transparent; border-color: #cbd5e1; }
    }`
});
