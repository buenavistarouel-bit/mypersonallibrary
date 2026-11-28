// Animation: underline. An underline draws in under a link.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "underline",
  desc: "An underline draws in under a link.",
  tags: ["CSS", "Text"],
  duration: 2.4,
  easing: "ease-in-out",
  html: '<span class="ul">Read the story</span>',
  css: `.ul { position: relative; padding-bottom: 4px; font-weight: 600; color: var(--t); }
    .ul::after { content: ""; position: absolute; left: 0; bottom: 0; width: 100%; height: 3px; background: linear-gradient(90deg, var(--a), var(--b)); transform-origin: left; animation: rgbUl ${d(2.4)}
    ease-in-out infinite; }`
});
