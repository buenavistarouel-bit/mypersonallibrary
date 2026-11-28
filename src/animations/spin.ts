// Animation: spin. Ring with a blue arc that spins.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "spin",
  desc: "Ring with a blue arc that spins.",
  tags: ["CSS", "Loader"],
  duration: 1,
  easing: "linear",
  html: '<div class="spinner"></div>',
  css: `.spinner { width: 56px; height: 56px; border-radius: 50%; border: 6px solid #dbe7ff; border-top-color: var(--a); animation: rgbSpin ${d(1)}
    linear infinite; }`
});
