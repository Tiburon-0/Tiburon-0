// Builds the animated banner and the clickable project cards for the profile README
// from the landing site's data file, so the site, résumé, chatbot and README never disagree.
//   node scripts/make-cards.mjs [path/to/profile.js]
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = process.argv[2] || join(root, "..", "Tiburon-0.github.io", "assets", "profile.js");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(src, "utf8"), ctx);
const P = ctx.window.PROFILE;

const C = { bg: "#04110d", bg2: "#0b241b", line: "#17392d", mint: "#7fe0b8", hi: "#5cffb5", ink: "#eaf7f1", mute: "#9dbfb1" };
const SANS = "'Segoe UI',-apple-system,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,Consolas,'Courier New',monospace";
const x = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const wrap = (s, n) => s.split(" ").reduce((a, w) => {
  const l = a[a.length - 1];
  (l && (l + " " + w).length <= n) ? a[a.length - 1] = l + " " + w : a.push(w);
  return a;
}, []);

// deterministic pseudo-random, so regenerating doesn't churn the git diff
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function rain(w, h, n, size) {
  let cols = "";
  for (let i = 0; i < n; i++) {
    const cx = Math.round((i + .5) * w / n), dur = (6 + rnd() * 8).toFixed(1), delay = (-rnd() * 14).toFixed(1);
    const op = (.12 + rnd() * .35).toFixed(2), len = 6 + Math.floor(rnd() * 8);
    let t = "";
    for (let k = 0; k < len; k++) t += `<text x="${cx}" y="${k * size * 1.25}">${rnd() > .5 ? 1 : 0}</text>`;
    cols += `<g class="c" style="animation-duration:${dur}s;animation-delay:${delay}s" opacity="${op}">${t}</g>`;
  }
  return `<g font-family="${MONO}" font-size="${size}" fill="${C.mint}" text-anchor="middle">${cols}</g>`;
}

// ---------- banner ----------
const photo = readFileSync(join(root, "assets", "headshot-sm.jpg")).toString("base64");
const W = 1200, H = 320, px = 1000, py = 160;
const banner = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${x(P.name)}: machine learning for fraud and risk">
<style>
.c{animation:fall linear infinite}
@keyframes fall{from{transform:translateY(-${H}px)}to{transform:translateY(${H + 40}px)}}
.sw{animation:spin 5s linear infinite;transform-origin:${px}px ${py}px}
@keyframes spin{to{transform:rotate(360deg)}}
.pg{animation:ping 2.4s ease-out infinite;transform-origin:${px}px ${py}px}
@keyframes ping{from{transform:scale(1);opacity:.7}to{transform:scale(1.6);opacity:0}}
.in{animation:up .9s ease-out both}.d1{animation-delay:.15s}.d2{animation-delay:.3s}
@keyframes up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.c,.sw,.pg,.in{animation:none}}
</style>
<defs>
<radialGradient id="g" cx="80%" cy="45%" r="75%"><stop offset="0" stop-color="#0c3326"/><stop offset="1" stop-color="${C.bg}"/></radialGradient>
<linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="${C.bg}" stop-opacity=".95"/><stop offset=".55" stop-color="${C.bg}" stop-opacity=".55"/><stop offset="1" stop-color="${C.bg}" stop-opacity="0"/></linearGradient>
<linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.hi}" stop-opacity="0"/><stop offset="1" stop-color="${C.hi}" stop-opacity=".45"/></linearGradient>
<clipPath id="cp"><circle cx="${px}" cy="${py}" r="92"/></clipPath>
</defs>
<rect width="${W}" height="${H}" rx="18" fill="url(#g)"/>
${rain(W, H, 64, 15)}
<rect width="760" height="${H}" fill="url(#fade)"/>
<circle cx="${px}" cy="${py}" r="140" fill="none" stroke="${C.mint}" stroke-opacity=".18"/>
<circle cx="${px}" cy="${py}" r="118" fill="none" stroke="${C.mint}" stroke-opacity=".28"/>
<circle class="pg" cx="${px}" cy="${py}" r="96" fill="none" stroke="${C.hi}" stroke-width="2"/>
<g class="sw"><path d="M${px} ${py} L${px + 140} ${py} A140 140 0 0 0 ${px + 121} ${py - 70} Z" fill="url(#beam)"/></g>
<image href="data:image/jpeg;base64,${photo}" x="${px - 92}" y="${py - 92}" width="184" height="184" clip-path="url(#cp)"/>
<circle cx="${px}" cy="${py}" r="92" fill="none" stroke="${C.mint}" stroke-width="2"/>
<g font-family="${SANS}">
<text class="in" x="56" y="128" font-size="58" font-weight="800" fill="${C.ink}" letter-spacing="-1.5">Terry Lee <tspan fill="${C.mint}">Harris III</tspan></text>
<text class="in d1" x="58" y="178" font-size="24" font-weight="600" fill="${C.ink}">I build machine learning models that catch fraud and rank risk.</text>
<text class="in d2" x="58" y="222" font-size="18" fill="${C.mute}">M.S. Applied Data Science &amp; AI · Former Intelligence Specialist &amp; Investigative Analyst</text>
<g class="in d2"><circle cx="66" cy="262" r="6" fill="${C.hi}"/><text x="82" y="268" font-size="17" fill="${C.ink}">USAF Veteran · Open to ML roles · Secret Clearance · Colorado, open to relocation</text></g>
</g>
</svg>`;

// ---------- project cards ----------
function card(p) {
  const CW = 600, CH = 320, title = p.title, ts = title.length > 32 ? 23 : title.length > 24 ? 26 : 30;
  const label = wrap(p.label, 46).slice(0, 2);
  let cx = 36, chips = "";
  for (const s of p.stack) {
    const w = Math.round(s.length * 7.8 + 26);
    if (cx + w > CW - 36) break;
    chips += `<rect x="${cx}" y="262" width="${w}" height="28" rx="14" fill="none" stroke="${C.line}" stroke-width="1.5"/><text x="${cx + w / 2}" y="281" font-size="14" fill="${C.ink}" text-anchor="middle">${x(s)}</text>`;
    cx += w + 8;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${CH}" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${x(p.title)}: ${x(p.metric)} ${x(p.label)}">
<style>
.scan{animation:scan 4.5s ease-in-out infinite}
@keyframes scan{0%{transform:translateX(-160px)}60%,100%{transform:translateX(${CW + 40}px)}}
.dot{animation:blink 2s ease-in-out infinite}@keyframes blink{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.scan,.dot{animation:none}}
</style>
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg2}"/><stop offset=".65" stop-color="#081c15"/></linearGradient>
<linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="${C.hi}" stop-opacity="0"/><stop offset=".5" stop-color="${C.hi}" stop-opacity=".07"/><stop offset="1" stop-color="${C.hi}" stop-opacity="0"/></linearGradient>
<clipPath id="r"><rect width="${CW}" height="${CH}" rx="20"/></clipPath>
</defs>
<g clip-path="url(#r)">
<rect width="${CW}" height="${CH}" fill="url(#bg)"/>
<rect class="scan" width="140" height="${CH}" fill="url(#sh)"/>
</g>
<rect x=".75" y=".75" width="${CW - 1.5}" height="${CH - 1.5}" rx="19.5" fill="none" stroke="${C.line}" stroke-width="1.5"/>
<g font-family="${SANS}">
<circle class="dot" cx="42" cy="47" r="5" fill="${C.hi}"/>
<text x="56" y="52" font-size="15" fill="${C.mint}">${x(p.kind)}</text>
<text x="36" y="96" font-size="${ts}" font-weight="700" fill="${C.ink}">${x(title)}</text>
<text x="36" y="172" font-size="52" font-weight="800" fill="${C.hi}" letter-spacing="-1">${x(p.metric)}</text>
${label.map((l, i) => `<text x="36" y="${208 + i * 24}" font-size="18" fill="${C.mute}">${x(l)}</text>`).join("")}
${chips}
<circle cx="${CW - 48}" cy="48" r="18" fill="none" stroke="${C.line}" stroke-width="1.5"/>
<path d="M${CW - 55} 55 L${CW - 41} 41 M${CW - 51} 41 H${CW - 41} V51" stroke="${C.mint}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</g>
</svg>`;
}

mkdirSync(join(root, "assets", "cards"), { recursive: true });
writeFileSync(join(root, "assets", "banner.svg"), banner);
for (const p of P.projects) writeFileSync(join(root, "assets", "cards", `${p.id}.svg`), card(p));
console.log(`banner + ${P.projects.length} cards written`);
