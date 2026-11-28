// Animation: gborder. A gradient light runs around the border.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "gborder",
  desc: "A gradient light runs around the border.",
  tags: ["CSS", "Border"],
  duration: 3,
  easing: "linear",
  html: '<div class="gb"><div>Pro plan</div></div>',
  css: `.gb { position: relative; padding: 3px; border-radius: 16px; overflow: hidden; }
    .gb::before { content: ""; position: absolute; inset: -50%; background: conic-gradient(var(--a), transparent 30%, var(--b), transparent 70%, var(--a)); animation: rgbSpin ${d(3)}
    linear infinite; }
    .gb div { position: relative; padding: 28px 40px; border-radius: 13px; background: #fff; color: #0f1e3d; font-weight: 600; }`
});
