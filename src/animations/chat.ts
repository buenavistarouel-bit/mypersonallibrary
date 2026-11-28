// Animation: chat. Chat bubbles appear one by one.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "chat",
  desc: "Chat bubbles appear one by one.",
  tags: ["CSS", "App"],
  duration: 4.5,
  easing: "ease",
  html: '<div class="cht"><p>Hi there!</p><p class="me">Hello! How can I help?</p><p>Show me pricing</p></div>',
  css: `.cht { width: 220px; display: grid; gap: 6px; }
    .cht p { justify-self: start; max-width: 85%; margin: 0; padding: 6px 12px; border-radius: 14px 14px 14px 4px; background: #fff; color: #0f1e3d; opacity: 0; animation: rgbMsg ${d(4.5)}
    ease infinite; }
    .cht p.me { justify-self: end; border-radius: 14px 14px 4px 14px; background: var(--a); color: #fff; animation-delay: ${d(.6)}; }
    .cht p:nth-child(3) { animation-delay: ${d(1.2)}; }
    @keyframes rgbMsg { 0% { opacity: 0; transform: translateY(10px); }
    10%, 80% { opacity: 1; transform: none; }
    90%, 100% { opacity: 0; }
    }`
});
