// Builds an animated GitHub stats card from the GitHub GraphQL API, so the profile
// doesn't depend on the rate-limited public github-readme-stats server.
// In Actions:  GITHUB_TOKEN=... node scripts/stats-card.mjs Tiburon-0 dist/stats.svg
// Locally, with no token, it draws sample numbers so you can preview the design.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const [login = "Tiburon-0", out = "dist/stats.svg"] = process.argv.slice(2);
const token = process.env.GITHUB_TOKEN;

const Q = `query($login:String!){ user(login:$login){
  repositories(ownerAffiliations:OWNER, privacy:PUBLIC, first:100){ totalCount nodes{ stargazerCount } }
  contributionsCollection{ totalCommitContributions totalPullRequestContributions restrictedContributionsCount
    contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount } } } } } }`;

async function load() {
  if (!token) {
    const days = Array.from({ length: 365 }, (_, i) => ({ date: new Date(Date.now() - (364 - i) * 864e5).toISOString().slice(0, 10), contributionCount: (i * 7) % 5 }));
    return { repos: 14, stars: 3, commits: 98, prs: 4, total: 115, days, sample: true };
  }
  const r = await fetch("https://api.github.com/graphql", {
    method: "POST", headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: Q, variables: { login } })
  });
  const j = await r.json();
  if (!r.ok || j.errors) throw new Error(JSON.stringify(j.errors || j));
  const u = j.data.user, c = u.contributionsCollection;
  return {
    repos: u.repositories.totalCount,
    stars: u.repositories.nodes.reduce((s, n) => s + n.stargazerCount, 0),
    commits: c.totalCommitContributions + c.restrictedContributionsCount,
    prs: c.totalPullRequestContributions,
    total: c.contributionCalendar.totalContributions,
    days: c.contributionCalendar.weeks.flatMap(w => w.contributionDays)
  };
}

const d = await load();
// contributions per month, last 12 months
const months = new Map();
for (const { date, contributionCount } of d.days) months.set(date.slice(0, 7), (months.get(date.slice(0, 7)) || 0) + contributionCount);
const m12 = [...months.entries()].slice(-12);
const max = Math.max(1, ...m12.map(([, v]) => v));
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const C = { bg: "#04110d", line: "#17392d", mint: "#7fe0b8", hi: "#5cffb5", ink: "#eaf7f1", mute: "#9dbfb1" };
const SANS = "'Segoe UI',-apple-system,Helvetica,Arial,sans-serif";
const W = 495, H = 195, bx = 262, bw = 15, gap = 4.5, base = 150, bh = 92;

const stats = [["Contributions", d.total], ["Commits", d.commits], ["Public repos", d.repos], ["Pull requests", d.prs]];
const stat = ([label, v], i) => {
  const x = 26 + (i % 2) * 112, y = 82 + Math.floor(i / 2) * 58;
  return `<g class="in" style="animation-delay:${0.1 + i * 0.12}s"><text x="${x}" y="${y}" font-size="28" font-weight="800" fill="${i ? C.ink : C.hi}">${v}</text><text x="${x}" y="${y + 19}" font-size="12.5" fill="${C.mute}">${label}</text></g>`;
};
const bars = m12.map(([ym, v], i) => {
  const h = Math.max(2, Math.round(v / max * bh)), x = bx + i * (bw + gap);
  const label = i % 3 === 0 || i === 11 ? `<text x="${x + bw / 2}" y="${base + 16}" font-size="10.5" fill="${C.mute}" text-anchor="middle">${MON[+ym.slice(5) - 1]}</text>` : "";
  return `<rect class="bar" style="animation-delay:${0.3 + i * 0.06}s" x="${x}" y="${base - h}" width="${bw}" height="${h}" rx="3" fill="${v === max ? C.hi : C.mint}" fill-opacity="${v ? (v === max ? 1 : .65) : .2}"><title>${ym}: ${v}</title></rect>${label}`;
}).join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="GitHub activity: ${d.total} contributions in the last year">
<style>
.in{animation:in .7s ease-out both}@keyframes in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.bar{transform-box:fill-box;transform-origin:bottom;animation:grow .8s cubic-bezier(.2,.8,.2,1) both}
@keyframes grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@media (prefers-reduced-motion:reduce){.in,.bar{animation:none}}
</style>
<rect width="${W}" height="${H}" rx="16" fill="${C.bg}"/>
<g font-family="${SANS}">
<text x="26" y="36" font-size="16" font-weight="700" fill="${C.mint}">GitHub activity · last 12 months</text>
${stats.map(stat).join("")}
<line x1="${bx - 14}" y1="58" x2="${bx - 14}" y2="${base + 18}" stroke="${C.line}"/>
${bars}
<line x1="${bx}" y1="${base + .5}" x2="${bx + 12 * (bw + gap) - gap}" y2="${base + .5}" stroke="${C.line}"/>
${d.sample ? `<text x="${W - 20}" y="36" font-size="11" fill="${C.mute}" text-anchor="end">sample data</text>` : ""}
</g>
</svg>`;

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, svg);
console.log(`stats card written to ${out}${d.sample ? " (sample data)" : ""}`);
