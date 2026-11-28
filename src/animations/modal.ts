// Animation: modal. The page dims and a dialog pops in.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "modal",
  desc: "The page dims and a dialog pops in.",
  tags: ["CSS", "Overlay"],
  duration: 3,
  easing: "ease",
  html: '<div class="mdl box"><div class="mdl-d"><i></i><i></i><b>OK</b></div></div>',
  css: `.mdl { display: grid; place-items: center; animation: rgbDim ${d(3)}
    ease infinite; }
    .mdl-d { width: 150px; padding: 14px; border-radius: 12px; background: #fff; display: grid; gap: 8px; animation: rgbPopIn ${d(3)}
    ease infinite; }
    .mdl-d i { height: 10px; border-radius: 5px; background: #dbe7ff; }
    .mdl-d i:nth-child(2) { width: 70%; }
    .mdl-d b { justify-self: end; padding: 0 14px; border-radius: 999px; background: var(--a); color: #fff; }
    @keyframes rgbDim { 0%, 100% { background: transparent; }
    15%, 85% { background: rgba(15,30,61,.25); }
    }
    @keyframes rgbPopIn { 0% { transform: scale(.7); opacity: 0; }
    20%, 80% { transform: none; opacity: 1; }
    100% { transform: scale(.7); opacity: 0; }
    }`
});
