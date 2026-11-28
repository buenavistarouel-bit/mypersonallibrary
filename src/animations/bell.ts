// Animation: bell. A bell rings and a badge pops in.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "bell",
  desc: "A bell rings and a badge pops in.",
  tags: ["SVG", "Attention"],
  duration: 2,
  easing: "ease",
  html: '<div class="bell"><svg viewBox="0 0 24 24" width="56" height="56"><path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5-6.7V3a2 2 0 1 0-4 0v1.3A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/></svg><b>3</b></div>',
  css: `.bell { position: relative; }
    .bell svg { fill: var(--a); transform-origin: 50% 10%; animation: rgbBell ${d(2)}
    ease infinite; }
    .bell b { position: absolute; top: 0; right: -6px; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; background: var(--b); color: #fff; line-height: 1; animation: rgbPop ${d(2)}
    ease infinite; }
    @keyframes rgbBell { 0%, 50%, 100% { transform: none; }
    10% { transform: rotate(14deg); }
    20% { transform: rotate(-12deg); }
    30% { transform: rotate(8deg); }
    40% { transform: rotate(-4deg); }
    }
    @keyframes rgbPop { 0%, 40% { transform: scale(0); }
    50% { transform: scale(1.3); }
    60%, 100% { transform: scale(1); }
    }`
});
