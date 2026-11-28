// Animation: carousel. Slides move left one at a time.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "carousel",
  desc: "Slides move left one at a time.",
  tags: ["CSS", "Media"],
  duration: 6,
  easing: "ease",
  html: `<div class="car"><div>${['Slide+1', 'Slide+2', 'Slide+3', 'Slide+1'].map((t, i) => `<img src="${ph(180, 110, t, ['3b82f6', '1e40af', '60a5fa', '3b82f6'][i])}" alt="">`).join('')}</div></div>`,
  css: `.car { width: 180px; overflow: hidden; border-radius: 12px; }
    .car div { display: flex; animation: rgbCar ${d(6)}
    ease infinite; }
    .car img { width: 180px; height: 110px; flex-shrink: 0; border-radius: 0; box-shadow: none; }
    @keyframes rgbCar { 0%, 25% { transform: none; }
    33%, 58% { transform: translateX(-180px); }
    66%, 91% { transform: translateX(-360px); }
    100% { transform: translateX(-540px); }
    }`
});
