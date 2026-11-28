// Animation: drawer. A side panel slides in from the right.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "drawer",
  desc: "A side panel slides in from the right.",
  tags: ["CSS", "Overlay"],
  duration: 3,
  easing: "ease",
  html: '<div class="dw box card-w"><div class="dw-p"><i></i><i></i><i></i></div></div>',
  css: `.dw { position: relative; }
    .dw-p { position: absolute; top: 0; right: 0; bottom: 0; width: 45%; padding: 14px 10px; display: grid; align-content: start; gap: 8px; background: linear-gradient(var(--a), var(--b)); animation: rgbInOut ${d(3)}
    ease infinite; }
    .dw-p i { height: 10px; border-radius: 5px; background: rgba(255,255,255,.7); }`
});
