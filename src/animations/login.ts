// Animation: login. Fields fill in and the button presses.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "login",
  desc: "Fields fill in and the button presses.",
  tags: ["CSS", "App"],
  duration: 3,
  easing: "steps(8)",
  html: '<div class="lgn card-w"><b>Sign in</b><i></i><i></i><span>Continue</span></div>',
  css: `.lgn { width: 180px; padding: 14px; display: grid; gap: 8px; color: #0f1e3d; }
    .lgn i { position: relative; height: 28px; border-radius: 8px; border: 2px solid #dbe7ff; overflow: hidden; }
    .lgn i::after { content: ""; position: absolute; left: 8px; top: 9px; height: 6px; border-radius: 3px; background: #94a3b8; animation: rgbFillIn ${d(3)}
    steps(8) infinite; }
    .lgn i:nth-child(3)::after { animation-delay: ${d(.6)}; }
    .lgn span { padding: 4px; border-radius: 8px; text-align: center; color: #fff; background: linear-gradient(90deg, var(--a), var(--b)); animation: rgbPress ${d(3)}
    ease infinite; }
    @keyframes rgbFillIn { 0% { width: 0; }
    40%, 90% { width: 70%; }
    100% { width: 0; }
    }
    @keyframes rgbPress { 0%, 60%, 100% { transform: none; }
    70% { transform: scale(.95); }
    }`
});
