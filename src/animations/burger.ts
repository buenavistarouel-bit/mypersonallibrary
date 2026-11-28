// Animation: burger. Three lines turn into a close icon.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "burger",
  desc: "Three lines turn into a close icon.",
  tags: ["CSS", "Navigation"],
  duration: 2.4,
  easing: "ease",
  html: '<div class="bgr"><i></i><i></i><i></i></div>',
  css: `.bgr { position: relative; width: 48px; height: 35px; }
    .bgr i { position: absolute; left: 0; width: 48px; height: 5px; border-radius: 3px; background: var(--a); }
    .bgr i:nth-child(1) { top: 0; animation: rgbB1 ${d(2.4)}
    ease infinite; }
    .bgr i:nth-child(2) { top: 15px; animation: rgbB2 ${d(2.4)}
    ease infinite; }
    .bgr i:nth-child(3) { top: 30px; animation: rgbB3 ${d(2.4)}
    ease infinite; }
    @keyframes rgbB1 { 0%, 30%, 100% { transform: none; }
    50%, 80% { transform: translateY(15px) rotate(45deg); }
    }
    @keyframes rgbB2 { 0%, 30%, 100% { opacity: 1; }
    50%, 80% { opacity: 0; }
    }
    @keyframes rgbB3 { 0%, 30%, 100% { transform: none; }
    50%, 80% { transform: translateY(-15px) rotate(-45deg); }
    }`
});
