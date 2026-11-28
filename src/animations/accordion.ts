// Animation: accordion. A panel opens and closes.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "accordion",
  desc: "A panel opens and closes.",
  tags: ["CSS", "Disclosure"],
  duration: 3,
  easing: "ease",
  html: '<div class="acc card-w"><div>How does it work?</div><p></p></div>',
  css: `.acc { width: 220px; color: #0f1e3d; overflow: hidden; }
    .acc div { padding: 10px 14px; font-weight: 600; }
    .acc p { margin: 0 14px; height: 0; background: repeating-linear-gradient(#dbe7ff 0 10px, transparent 10px 20px); animation: rgbAcc ${d(3)}
    ease infinite; }
    @keyframes rgbAcc { 0%, 20%, 100% { height: 0; margin-bottom: 0; }
    40%, 80% { height: 50px; margin-bottom: 12px; }
    }`
});
