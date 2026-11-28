// Animation: type. Text types out letter by letter with a caret.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "type",
  desc: "Text types out letter by letter with a caret.",
  tags: ["CSS", "Text"],
  duration: 3,
  easing: "steps(12)",
  html: '<span class="typer">Hello, world</span>',
  css: `.typer { display: inline-block; font-weight: 700; color: var(--t); overflow: hidden; white-space: nowrap; border-right: 2px solid var(--a); width: 0; animation: rgbType ${d(3)}
    steps(12) infinite, rgbCaret .7s step-end infinite; }
    @keyframes rgbType { 0% { width: 0; }
    60%, 100% { width: 12ch; }
    }
    @keyframes rgbCaret { 50% { border-color: transparent; }
    }`
});
