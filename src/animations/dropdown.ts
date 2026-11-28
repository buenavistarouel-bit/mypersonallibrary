// Animation: dropdown. A menu drops open below its button.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "dropdown",
  desc: "A menu drops open below its button.",
  tags: ["CSS", "Navigation"],
  duration: 3,
  easing: "ease",
  html: '<div class="dd"><b>Menu &#9662;</b><div><i></i><i></i><i></i><i></i></div></div>',
  css: `.dd { width: 160px; height: 150px; }
    .dd b { display: block; padding: 6px 12px; border-radius: 10px; background: var(--a); color: #fff; }
    .dd div { margin-top: 6px; padding: 8px; border-radius: 10px; background: #fff; display: grid; gap: 6px; box-shadow: 0 8px 20px rgba(15,30,61,.15); transform-origin: top; animation: rgbDrop ${d(3)}
    ease infinite; }
    .dd i { height: 12px; border-radius: 6px; background: #dbe7ff; }
    @keyframes rgbDrop { 0% { transform: scaleY(0); opacity: 0; }
    20%, 80% { transform: none; opacity: 1; }
    100% { transform: scaleY(0); opacity: 0; }
    }`
});
