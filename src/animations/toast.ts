// Animation: toast. A notice slides up, waits, and leaves.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "toast",
  desc: "A notice slides up, waits, and leaves.",
  tags: ["CSS", "Feedback"],
  duration: 3,
  easing: "ease",
  html: '<div class="toast-p">Saved successfully</div>',
  css: `.toast-p { padding: 12px 18px; background: #fff; color: #0f1e3d; border-left: 4px solid var(--a); border-radius: 10px; box-shadow: 0 8px 20px rgba(15,30,61,.15); animation: rgbToast ${d(3)}
    ease infinite; }
    @keyframes rgbToast { 0% { opacity: 0; transform: translateY(30px); }
    15%, 80% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translateY(30px); }
    }`
});
