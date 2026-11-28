// Animation: phone. A phone screen floats in place.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "phone",
  desc: "A phone screen floats in place.",
  tags: ["CSS", "Mobile"],
  duration: 3,
  easing: "ease-in-out",
  html: `<div class="phone"><img src="${ph(90, 170, 'App')}" alt=""></div>`,
  css: `.phone { width: 100px; height: 190px; border-radius: 20px; border: 5px solid #0f1e3d; overflow: hidden; background: #fff; animation: rgbFloat ${d(3)}
    ease-in-out infinite; }
    .phone img { width: 100%; height: 100%; object-fit: cover; border-radius: 0; box-shadow: none; }`
});
