// Animation: table. Table rows fade up one after another.
import { defineAnimation, d, ph, rep, IMG, LOGOS, HEART } from '../lib/anim-helpers';

export default defineAnimation({
  id: "table",
  desc: "Table rows fade up one after another.",
  tags: ["CSS", "Data"],
  duration: 3,
  easing: "ease",
  html: `<div class="tbl card-w">${rep(5, i => `<i style="--i:${i}"><b></b><b></b><b></b></i>`)}</div>`,
  css: `.tbl { width: 230px; padding: 8px; display: grid; gap: 6px; }
    .tbl i { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 6px; padding: 4px; opacity: 0; animation: rgbFadeUp ${d(3)}
    ease infinite; animation-delay: calc(var(--i) * .12s); }
    .tbl b { height: 8px; border-radius: 4px; background: #dbe7ff; }
    .tbl i:first-child b { background: var(--a); }`
});
