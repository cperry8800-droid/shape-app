// The member's own pages in the full trading treatment (the owner's call): Today, Workouts,
// Nutrition, Progress, Team, Score. The same terminal pieces as the Board and the coach
// dashboard: a ticker of the member's own numbers, one big number and its move, the chart as
// the main thing, a book, an order ticket with one big button, tabbed tables.
// ▲ is teal when a number moved for the member and ▼ coral when it moved against them.
// Two things hold whatever the skin: body weight gets no colour and no verdict, and food is
// only "filled" and "left". The example member is Jo Rivera, "Jo R." on Maya's Clients page.
import { page, WEB_CSS, LIB } from './lib.mjs';

const CSS = WEB_CSS + `
input{font:inherit;color:inherit}
input:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.in{display:block;width:100%;box-sizing:border-box;min-height:44px;margin-top:6px;padding:0 12px;border:1px solid var(--rule);border-radius:6px;background:var(--panel2)}
.in::placeholder{color:var(--ink3)}
.sq{flex:none;width:40px;min-height:40px;padding:0;justify-content:center;font-size:17px}
.chip{display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:0 10px;border:1px solid var(--rule);border-radius:6px;white-space:nowrap}
.gt{display:grid;gap:10px;align-items:center;padding:0 16px;min-height:48px;border-top:1px solid var(--rule)}
.tab{min-height:46px;padding:0 14px;background:none;border:0;font-weight:600}
.bk{position:relative;display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;min-height:42px;padding:0 14px;border:0;border-top:1px solid var(--rule);background:none;text-align:left;overflow:hidden}
.bk span,.bk svg{position:relative}
.bk i{position:absolute;top:0;bottom:0;right:0}
button.bk:hover{background:var(--panel2)}
.ln{display:flex;align-items:baseline;gap:12px;padding:7px 0}
.ln>:last-child{margin-left:auto;text-align:right}`;

const ROOT = (h) => `min-height: ${h}px; box-sizing: border-box; background: var(--bg); color: var(--ink); font-family: 'Saira', system-ui, sans-serif; font-size: 14px; display: flex; flex-direction: column`;
const MAIN = 'flex: 1; display: flex; flex-wrap: wrap; align-items: flex-start; align-content: flex-start; gap: 12px; padding: 14px 20px';
const LEFT = 'flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 12px';
const MID = 'flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 12px';
const RIGHT = 'flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 12px';
const LOGO = '<svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true"><path d="M2 1l9 5-9 5z" style="fill: currentColor"></path><path d="M20 8l-8 4.5 8 4.5z" style="fill: var(--teal)"></path></svg>SHAPE';
const ON = ' style="color: var(--ink); box-shadow: inset 0 -2px 0 var(--teal)"';

// The member's header: every tab the member area has today, in today's order. Six are drawn;
// the rest take the same look and are shown dimmed.
export const memberHeader = (active) => {
  const item = (id, label, href) => `<a class="k" href="${href}"${id === active ? ON : ''}>${label}</a>`;
  const later = (label) => `<span class="k" title="Takes the same look. Not drawn in this preview" style="color: var(--ink3); opacity: .55">${label}</span>`;
  return `<header style="display: flex; flex-wrap: wrap; align-items: center; gap: 4px 24px; padding: 6px 20px; border-bottom: 1px solid var(--rule)">
<a href="MyToday.dc.html" style="display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 600; font-size: 15px; letter-spacing: .34em">
${LOGO}</a>
<span class="l">Member</span>
<nav aria-label="Member" style="display: flex; flex-wrap: wrap">
${item('today', 'Today', 'MyToday.dc.html')}
${item('progress', 'Progress', 'MyProgress.dc.html')}
${item('workouts', 'Workouts', 'MyWorkouts.dc.html')}
${item('nutrition', 'Nutrition', 'MyNutrition.dc.html')}
${later('Library')}
${item('team', 'Team', 'MyTeam.dc.html')}
${item('score', 'Score', 'MyScore.dc.html')}
${later('Habits')}
${later('Goal')}
${later('Profile')}
${later('Settings')}
</nav>
<div style="margin-left: auto; display: flex; flex-wrap: wrap; gap: 8px">
<a class="c" href="Main.dc.html" style="min-height: 40px">Find coaches</a>
</div>
</header>`;
};

// The ticker under the header: Jo's own numbers and how each moved this week. Each one opens its page.
const TAPE = `<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; padding: 8px 20px; border-bottom: 1px solid var(--rule)">
<span class="l" style="margin-right: 4px">Your numbers · this week</span>
${[
  ['Score', '2,340', '▲ 31', 'teal', 'MyScore'],
  ['Streak', '23 d', '▲ 1', 'teal', 'MyProgress'],
  ['Momentum', '72', '▲ 6', 'teal', 'MyScore'],
  ['Squat', '110 kg', '▲ 2', 'teal', 'MyWorkouts'],
  ['Sleep', '7.1 h', '▼ 0.2', 'coral', 'MyProgress'],
  ['Protein', '134 g', '▲ 4', 'teal', 'MyNutrition'],
  ['Rank', '1 of 38', '▲ 2', 'teal', 'MyScore'],
].map(([k, v, d, tone, to]) => `<a class="chip" href="${to}.dc.html"><span class="n" style="font-size: 12px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase">${k}</span><span class="n" style="font-size: 12px">${v}</span><span class="n" style="font-size: 12px; color: var(--${tone})">${d}</span></a>`).join('\n')}
</div>`;

const FOOT = `<footer style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 10px 20px; border-top: 1px solid var(--rule)">
<a class="c" href="MyToday.dc.html" style="min-height: 36px">Open orders</a>
<a class="c" href="MyTeam.dc.html" style="min-height: 36px">Positions <span class="n" style="font-size: 12px">2</span></a>
<a class="c" href="MyScore.dc.html" style="min-height: 36px">Staked <span class="n" style="font-size: 12px">20 pts</span></a>
<span class="l" style="margin-left: auto">Example data · Jo, the plan and the numbers are made up for the mockup</span>
</footer>`;

const PH = (title, right = '') => `<div style="display: flex; align-items: baseline; gap: 8px; padding: 12px 14px"><h2 class="h" style="white-space: nowrap">${title}</h2>${right ? `<span style="margin-left: auto">${right}</span>` : ''}</div>`;
const GO = (label, href) => `<a href="${href}" style="color: var(--teal)">${label}</a>`;
const LN = (k, v, tone = '') => `<div class="ln"><span style="color: var(--ink2)">${k}</span><span class="n" style="font-size: 13px${tone ? `; color: ${tone}` : ''}">${v}</span></div>`;
const BAR = (w, tone = 'var(--teal)') => `<span aria-hidden="true" style="display: block; height: 6px; border-radius: 3px; background: var(--rule); overflow: hidden"><span style="display: block; height: 100%; width: ${w}; background: ${tone}"></span></span>`;
const FBAR = (w) => `<span aria-hidden="true" style="flex: 1; min-width: 20px; height: 6px; border-radius: 3px; background: var(--rule); overflow: hidden"><span style="display: block; height: 100%; width: ${w}; background: var(--teal)"></span></span>`;
const DOTS = (list, n, label) => `<span role="img" aria-label="${label}" style="display: inline-flex; gap: 4px">
<sc-for list="{{${list}}}" as="q" hint-placeholder-count="${n}">
<span style="width: 14px; height: 14px; box-sizing: border-box; border-radius: 3px; background: {{q.bg}}; border: 1px solid {{q.bd}}"></span>
</sc-for>
</span>`;
const FACE = (text, size = 32) => `<span aria-hidden="true" class="n" style="flex: none; width: ${size}px; height: ${size}px; border-radius: 50%; display: grid; place-items: center; background: var(--panel2); border: 1px solid var(--rule); font-size: ${Math.round(size * 0.36)}px; color: var(--ink2)">${text}</span>`;
const CHIPS = (list, n, label) => `<div role="group" aria-label="${label}" style="display: flex; flex-wrap: wrap; gap: 6px">
<sc-for list="{{${list}}}" as="s" hint-placeholder-count="${n}">
<button class="c" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="min-height: 40px; border-color: {{s.bd}}; color: {{s.ink}}; background: {{s.bg}}">{{s.label}}</button>
</sc-for>
</div>`;
// Two or three buttons that share a row: which side of a ticket is showing.
const SEG = (list, n, label) => `<div role="group" aria-label="${label}" style="display: flex; gap: 8px">
<sc-for list="{{${list}}}" as="s" hint-placeholder-count="${n}">
<button class="c" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="flex: 1; justify-content: center; min-height: 44px; font-weight: 600; border-color: {{s.bd}}; color: {{s.ink}}; background: {{s.bg}}">{{s.label}}</button>
</sc-for>
</div>`;
const TABS = (list, n, label) => `<div role="group" aria-label="${label}" style="display: flex; flex-wrap: wrap; padding: 0 4px">
<sc-for list="{{${list}}}" as="t" hint-placeholder-count="${n}">
<button class="tab" onClick="{{t.pick}}" aria-pressed="{{t.on}}" style="color: {{t.ink}}; box-shadow: inset 0 -2px 0 {{t.line}}">{{t.label}}</button>
</sc-for>
</div>`;
const KPIS = (list, n) => `<div class="p" style="display: flex; flex-wrap: wrap; overflow: hidden">
<sc-for list="{{${list}}}" as="s" hint-placeholder-count="${n}">
<div style="flex: 1 1 0; min-width: 96px; padding: 12px; margin-left: -1px; border-left: 1px solid var(--rule)">
<div class="l">{{s.k}}</div>
<div class="n" style="margin-top: 6px; font-size: 18px; font-weight: 600; white-space: nowrap; color: {{s.tone}}">{{s.v}}</div>
<div style="margin-top: 2px; font-size: 12px; color: var(--ink3)">{{s.sub}}</div>
</div>
</sc-for>
</div>`;
const CHART = (h = 190) => `<svg viewBox="0 0 600 170" preserveAspectRatio="none" role="img" aria-label="{{chartLabel}}" style="display: block; width: 100%; height: ${h}px; margin-top: 12px">
<line x1="0" y1="14" x2="600" y2="14" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="85" x2="600" y2="85" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="156" x2="600" y2="156" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<polygon points="{{area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>`;
// The bars under a chart, and the line that says what they are.
const VOL = (n, from, cap, to) => `<div aria-hidden="true" style="display: flex; align-items: flex-end; gap: 4px; height: 40px; margin-top: 8px">
<sc-for list="{{vol}}" as="b" hint-placeholder-count="${n}">
<span style="flex: 1; height: {{b.h}}; border-radius: 2px 2px 0 0; background: {{b.bg}}"></span>
</sc-for>
</div>
<div class="l" style="display: flex; justify-content: space-between; gap: 8px; margin-top: 8px"><span>${from}</span><span>${cap}</span><span>${to}</span></div>`;
// A row in a list of markets: the name, a small line, the number and its move. A button.
const MKT = (list, n) => `<sc-for list="{{${list}}}" as="x" hint-placeholder-count="${n}">
<button class="bk" onClick="{{x.pick}}" aria-pressed="{{x.on}}" style="min-height: 54px; background: {{x.bg}}">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{x.name}}</span><span class="l" style="display: block; margin-top: 3px; color: {{x.subTone}}">{{x.sub}}</span></span>
<svg viewBox="0 0 64 22" width="64" height="22" aria-hidden="true" style="flex: none"><polyline points="{{x.spark}}" style="fill: none; stroke: {{x.tone}}; stroke-width: 1.5; stroke-linejoin: round"></polyline></svg>
<span style="flex: none; width: 70px; text-align: right"><span class="n" style="display: block; font-size: 13px; font-weight: 600">{{x.v}}</span><span class="n" style="display: block; font-size: 11.5px; color: {{x.tone}}">{{x.d}}</span></span>
</button>
</sc-for>`;
// The live list down a rail: what happened, what kind of thing it was, how long ago.
const LIVE = (title, rows) => `<section class="p">
<div style="display: flex; align-items: center; gap: 8px; padding: 12px 14px"><h2 class="h">${title}</h2><span aria-hidden="true" style="width: 7px; height: 7px; border-radius: 50%; background: var(--teal)"></span></div>
${rows.map(([a, b, tone, c]) => `<div class="row" style="padding: 11px 14px"><div style="flex: 1; min-width: 0"><div>${a}</div><div class="l" style="margin-top: 5px; color: var(--${tone})">${b}</div></div><span class="n" style="flex: none; font-size: 11px; color: var(--ink3)">${c}</span></div>`).join('\n')}
</section>`;
const B = (s) => `<b style="font-weight: 600">${s}</b>`;

// This week's points, entry by entry. Today lists them; Score adds them up.
const LEDGER = [['Thu', 'Meals logged', 'Meals', 2], ['Wed', 'Workout · Upper body: push and pull', 'Workout', 8], ['Wed', 'Habit · eight glasses of water', 'Habit', 3], ['Tue', 'Meals logged', 'Meals', 2], ['Tue', 'Habit · in bed by eleven', 'Habit', 3], ['Mon', 'Workout · Lower body: heavy squat', 'Workout', 8], ['Mon', 'PR · back squat, 100 kg × 3', 'PR', 3], ['Mon', 'Meals logged', 'Meals', 2]];

// What every member page knows about Jo. Pasted after LIB.
const MLIB = `
    const SCORE12 = [1985, 2010, 2046, 2071, 2098, 2130, 2161, 2187, 2226, 2262, 2309, 2340];
    const KEPT12 = [4, 3, 4, 4, 4, 4, 4, 4, 4, 3, 4, 2];
    const LEDGER = ${JSON.stringify(LEDGER)};
    const chip = (on) => ({ on: on ? 'true' : 'false', bd: on ? T : R, ink: on ? T : I, bg: on ? 'var(--wash)' : 'transparent' });
    const tabv = (on) => ({ on: on ? 'true' : 'false', ink: on ? I : I2, line: on ? T : 'transparent' });
    const kp = (k, v, sub, tn) => ({ k, v, sub, tone: tn || I });
    // n squares: the first \`done\` are filled, the one at \`now\` is ringed.
    const dots = (n, done, now) => { const out = []; for (let i = 0; i < n; i++) out.push({ bg: i < done ? T : 'transparent', bd: i < done || i === now ? T : 'var(--seat)' }); return out; };
    const vbars = (vals) => { const hi = Math.max.apply(null, vals) || 1; return vals.map((v, i) => ({ h: Math.max(4, Math.round((v / hi) * 100)) + '%', bg: i === vals.length - 1 ? T : 'var(--seat)' })); };
    const walk = (id, a, b, wob, n) => { const r = rng(seed(id)); const out = []; for (let i = 0; i < n; i++) out.push(i === n - 1 ? b : i === 0 ? a : a + ((b - a) * i) / (n - 1) + (r() - 0.5) * wob); return out; };
    // A move, written the way a ticker writes it. dir: 1 up is good, -1 down is good, 0 no verdict.
    const mv = (d, dec, unit, dir) => {
      const z = Math.abs(d).toFixed(dec);
      if (Number(z) === 0) return { text: '—', tone: G };
      if (dir === 0) return { text: (d > 0 ? '+' : '−') + z + unit, tone: I2 };
      return { text: (d > 0 ? '▲ ' : '▼ ') + z + unit, tone: (d > 0) === (dir > 0) ? T : C };
    };
    // slot, time, three options: the first is the plan, the other two are swaps Rae approved. [title, kcal, protein, carbs, fat]
    const SLOTS = [
      ['Breakfast', '7:30 am', [['Greek yogurt, oats and berries', 520, 34, 62, 14], ['Eggs on sourdough with spinach', 510, 32, 48, 20], ['Protein oats with banana', 530, 36, 70, 11]]],
      ['Lunch', '12:30 pm', [['Chicken, rice and greens bowl', 680, 48, 78, 20], ['Turkey and avocado wrap', 660, 44, 64, 24], ['Lentil and feta salad with pita', 670, 38, 82, 20]]],
      ['Snack', '4:30 pm', [['Banana and peanut butter toast', 310, 12, 38, 12], ['Cottage cheese and pineapple', 290, 24, 30, 8], ['Trail mix and an apple', 320, 9, 40, 14]]],
      ['Dinner', '8:00 pm', [['Salmon, potatoes and broccoli', 640, 46, 62, 24], ['Beef stir-fry with noodles', 650, 44, 70, 20], ['Tofu curry with rice', 630, 34, 80, 18]]],
    ];
    const METERS = [['Calories', 1, ''], ['Protein', 2, ' g'], ['Carbs', 3, ' g'], ['Fat', 4, ' g']];
    // Jo's own markets. id, name, what it is, unit, nine months ago, 90 days ago, today, wobble, decimals,
    // which way is good (1 up, -1 down, 0 no verdict), where it stands, and a word on that.
    const MARKETS = [
      ['squat', 'Back squat', 'estimated 1RM', ' kg', 92, 101, 110, 1.2, 0, 1, 'Progressing', 'a PR on Monday'],
      ['dead', 'Deadlift', 'estimated 1RM', ' kg', 112, 127, 135, 1.6, 0, 1, 'Progressing', 'a PR three weeks ago'],
      ['bench', 'Bench press', 'estimated 1RM', ' kg', 60, 66, 66, 0.7, 0, 1, 'Holding', 'level for five weeks'],
      ['ohp', 'Overhead press', 'estimated 1RM', ' kg', 34, 38, 41, 0.8, 0, 1, 'Building', 'a PR seven weeks ago'],
      ['sleep', 'Sleep', 'hours a night, weekly average', ' h', 6.6, 6.8, 7.1, 0.3, 1, 1, 'Short twice', 'under 7 h on two nights'],
      ['hr', 'Resting HR', 'beats a minute', ' bpm', 64, 61, 58, 1.4, 0, -1, 'At its low', 'lowest since March'],
      ['protein', 'Protein', 'grams a day, weekly average', ' g', 108, 121, 134, 5, 0, 1, '6 g short', 'the target is 140 g'],
      ['weight', 'Weight', 'weekly average', ' kg', 68.9, 68.6, 68.2, 0.4, 1, 0, 'No verdict', 'depends on your goal'],
    ];
    // Twelve weeks, week by week, where other pages quote the same numbers.
    const FIXED = { squat: [101, 102, 102, 103, 104, 104, 105, 106, 107, 107, 108, 110], protein: [121, 119, 124, 123, 126, 125, 128, 127, 130, 129, 130, 134] };
    const run = (m, win) => { const q = FIXED[m[0]] || walk(m[0], m[5], m[6], m[7], 12); return win === 'all' ? walk(m[0] + 'all', m[4], m[6], m[7], 12) : win === 'd30' ? q.slice(7) : q; };
    const show = (m, v) => v.toFixed(m[8]) + m[3];
    const spark = (vals) => { const lh = span(vals); return plot(vals, lh[0], lh[1], 64, 22, 2); };
`;

// ───────────────────────── Today: the trade screen for the day ─────────────────────────
const G_ORD = '70px minmax(0, 1fr) 150px 64px 116px';
const G_FILL = '70px minmax(0, 1fr) 96px 64px';
const G_POS = 'minmax(0, 1.35fr) minmax(0, 1fr) 54px 68px minmax(0, 1fr) 88px';
const POSITIONS = [
  ['Maya Okafor', 'Monthly coaching', 'Mar', '$180/mo', 'Renews Dec 18', 'Kept 96%'],
  ['Rae Lindqvist', 'Performance plate', 'Jun', '$140/mo', 'Renews Dec 9', '4 of 7 days'],
  ['Lower-body strength', 'Program · week 5 of 8', 'Nov 2', 'In plan', 'Week 6 unlocks Mon', '18 of 32'],
  ['Squat a little more', 'Challenge · Maya', 'Nov 12', 'Free', 'Ends in 19 days', '9 sessions'],
  ['This week’s commitment', 'Stake', 'Mon', '20 pts', 'Closes Sunday', '2 of 3'],
];
const BOOKROW = (side) => `<i aria-hidden="true" style="width: {{x.w}}; background: ${side === 'ask' ? 'rgba(227,169,74,.12)' : 'var(--wash)'}"></i><span class="n" style="flex: none; width: 62px; font-size: 12.5px; color: var(--ink3)">{{x.time}}</span><span style="flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{x.name}}</span><span class="n" style="flex: none; font-size: 12.5px; color: var(--${side === 'ask' ? 'amber' : 'teal'})">{{x.size}}</span>`;
const BOOK = (list, n, side) => `<sc-for list="{{${list}}}" as="x" hint-placeholder-count="${n}">
<div>
<sc-if value="{{x.btn}}" hint-placeholder-val="{{ true }}">
<button class="bk" onClick="{{x.tap}}" aria-label="{{x.aria}}">${BOOKROW(side)}</button>
</sc-if>
<sc-if value="{{x.row}}" hint-placeholder-val="{{ false }}">
<div class="bk">${BOOKROW(side)}</div>
</sc-if>
</div>
</sc-for>`;

export const myToday = page({
  title: 'Member: Today',
  css: CSS,
  props: { $preview: { width: 1440, height: 1190 } },
  root: `<div id="top" class="bd" style="${ROOT(1190)}">

${memberHeader('today')}
${TAPE}

<main style="${MAIN}">

<div style="${LEFT}">

<section class="p" style="padding: 16px; border-color: var(--teal)">
<div class="l" style="color: var(--teal)">Up next · in 1 h 55 min</div>
<h1 style="margin: 8px 0 0; font-size: 24px; font-weight: 600; line-height: 1.15">Lower body: squat day</h1>
<div style="margin-top: 6px; color: var(--ink2)">6:00 pm · 55 minutes · 5 moves · by Maya</div>
<div style="margin-top: 12px; border-top: 1px solid var(--rule)">
${LN('Back squat', '4 × 5 at 85 kg <span style="color: var(--amber)">▼ 5</span>')}
${LN('On offer', '+8 pts', 'var(--teal)')}
${LN('Your commitment', 'makes 3 of 3')}
</div>
<a class="cta" href="MyWorkouts.dc.html" style="margin-top: 10px">Open tonight’s ticket</a>
</section>

<section class="p" style="padding: 14px">
<div style="display: flex; align-items: center; gap: 10px">
${FACE('MO')}
<span style="font-weight: 600">Maya changed tonight</span>
<span class="l" style="margin-left: auto">20 min ago</span>
</div>
<p style="margin: 10px 0 0; line-height: 1.55">“Thanks for telling me about the knee. Squats come down from 90 kg to 85 kg tonight, and stop two reps short. Tell me how it feels after.”</p>
<button class="c" style="margin-top: 12px; min-height: 40px">Reply to Maya</button>
</section>

${LIVE('Live · you and your team', [
  [`${B('Maya')} moved tonight’s squat to 85 kg`, 'Coach change', 'amber', '20 min'],
  [`${B('Priya S.')} on Maya’s team logged a session`, 'Team', 'ink3', '1 h'],
  ['You logged lunch · 680 kcal', 'Fill', 'teal', '3 h'],
  [`${B('Rae')} approved two swaps for your snack`, 'Plan', 'ink3', '5 h'],
  ['You checked in · slept 7 h 20', 'Fill', 'teal', '9 h'],
])}

</div>

<div style="${MID}">

${KPIS('kpis', 6)}

<section class="p" style="padding: 14px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px">
${CHIPS('metrics', 3, 'What to chart')}
<span class="l" style="margin-left: 6px">12 weeks</span>
<span style="margin-left: auto"><span class="n" style="font-size: 20px; font-weight: 600">{{bigVal}}</span><span class="n" style="margin-left: 10px; font-size: 12px; color: var(--teal)">{{bigDelta}}</span></span>
</div>
${CHART()}
${VOL(12, '12 weeks ago', 'Bars: sessions kept each week', 'This week, so far')}
</section>

<section class="p" style="overflow: hidden">
${TABS('tabs', 4, 'What to list')}
<div style="min-height: 420px">

<sc-if value="{{tb.orders}}" hint-placeholder-val="{{ true }}">
<div>
<div class="gt l" style="grid-template-columns: ${G_ORD}; min-height: 34px"><span>When</span><span>Order</span><span>Filled</span><span>On offer</span><span></span></div>
<sc-if value="{{ord.mealsOpen}}" hint-placeholder-val="{{ true }}">
<div class="gt" style="grid-template-columns: ${G_ORD}; min-height: 58px">
<span class="n" style="font-size: 12.5px; color: var(--ink3)">{{ord.mealsWhen}}</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600">{{ord.mealsName}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{ord.mealsSub}}</span></span>
<span style="display: flex; align-items: center; gap: 8px"><span class="n" style="font-size: 12.5px; white-space: nowrap">{{ord.mealsFill}}</span>${FBAR('{{ord.mealsW}}')}</span>
<span class="n" style="font-size: 13px; color: var(--teal)">+2 pts</span>
<button class="c" onClick="{{logNext}}" style="min-height: 40px; justify-content: center">{{ord.mealsAct}}</button>
</div>
</sc-if>
<div class="gt" style="grid-template-columns: ${G_ORD}; min-height: 58px">
<span class="n" style="font-size: 12.5px; color: var(--ink3)">6:00 pm</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600">Workout · Lower body: squat day</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">55 minutes · 5 moves · squat at 85 kg</span></span>
<span style="display: flex; align-items: center; gap: 8px"><span class="n" style="font-size: 12.5px; white-space: nowrap">0 of 1</span>${FBAR('0%')}</span>
<span class="n" style="font-size: 13px; color: var(--teal)">+8 pts</span>
<a class="c" href="MyWorkouts.dc.html" style="min-height: 40px; justify-content: center">Ticket →</a>
</div>
<sc-if value="{{ord.waterOpen}}" hint-placeholder-val="{{ true }}">
<div class="gt" style="grid-template-columns: ${G_ORD}; min-height: 58px">
<span class="n" style="font-size: 12.5px; color: var(--ink3)">All day</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600">Habit · water, 2.5 L</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">A glass is 250 ml</span></span>
<span style="display: flex; align-items: center; gap: 8px"><span class="n" style="font-size: 12.5px; white-space: nowrap">{{ord.waterFill}}</span>${FBAR('{{ord.waterW}}')}</span>
<span class="n" style="font-size: 13px; color: var(--teal)">+3 pts</span>
<button class="c" onClick="{{add250}}" style="min-height: 40px; justify-content: center">＋ 250 ml</button>
</div>
</sc-if>
<div class="gt" style="grid-template-columns: ${G_ORD}; min-height: 58px">
<span class="n" style="font-size: 12.5px; color: var(--ink3)">11:00 pm</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600">Habit · in bed by eleven</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">Check it off in the app tonight</span></span>
<span style="display: flex; align-items: center; gap: 8px"><span class="n" style="font-size: 12.5px; white-space: nowrap">0 of 1</span>${FBAR('0%')}</span>
<span class="n" style="font-size: 13px; color: var(--teal)">+3 pts</span>
<span></span>
</div>
<div class="gt" style="grid-template-columns: ${G_ORD}; min-height: 58px">
<span class="l" style="color: var(--amber)">Due</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600">Weekly check-in</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">Six ratings · Maya writes week 6 from it</span></span>
<span class="n" style="font-size: 12.5px; color: var(--ink3)">Not sent</span>
<span class="l">Stake</span>
<a class="c" href="MyProgress.dc.html" style="min-height: 40px; justify-content: center">Check in →</a>
</div>
</div>
</sc-if>

<sc-if value="{{tb.fills}}" hint-placeholder-val="{{ false }}">
<div>
<div class="gt l" style="grid-template-columns: ${G_FILL}; min-height: 34px"><span>When</span><span>Fill</span><span>Size</span><span>Points</span></div>
<sc-for list="{{fills}}" as="f" hint-placeholder-count="3">
<div class="gt" style="grid-template-columns: ${G_FILL}; min-height: 54px">
<span class="n" style="font-size: 12.5px; color: var(--ink3)">{{f.time}}</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600">{{f.what}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{f.sub}}</span></span>
<span class="n" style="font-size: 12.5px">{{f.size}}</span>
<span class="n" style="font-size: 13px; color: {{f.tone}}">{{f.pts}}</span>
</div>
</sc-for>
</div>
</sc-if>

<sc-if value="{{tb.positions}}" hint-placeholder-val="{{ false }}">
<div>
<div class="gt l" style="grid-template-columns: ${G_POS}; min-height: 34px"><span>Position</span><span>What</span><span>Since</span><span>Cost</span><span>Next</span><span>Yours</span></div>
${POSITIONS.map(([a, b, c, d, e, f]) => `<div class="gt" style="grid-template-columns: ${G_POS}; min-height: 54px"><span style="font-weight: 600">${a}</span><span style="font-size: 13px; color: var(--ink2)">${b}</span><span class="n" style="font-size: 12.5px">${c}</span><span class="n" style="font-size: 12.5px">${d}</span><span style="font-size: 13px; color: var(--ink2)">${e}</span><span class="n" style="font-size: 12.5px; color: var(--teal)">${f}</span></div>`).join('\n')}
<div style="display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--rule)"><a class="c" href="MyTeam.dc.html" style="min-height: 40px">Team →</a><a class="c" href="MyScore.dc.html" style="min-height: 40px">Stake →</a></div>
</div>
</sc-if>

<sc-if value="{{tb.ledger}}" hint-placeholder-val="{{ false }}">
<div>
<div class="gt l" style="grid-template-columns: 54px minmax(0, 1fr) 84px 64px; min-height: 34px"><span>Day</span><span>Entry</span><span>Kind</span><span>Points</span></div>
${LEDGER.map(([day, what, kind, n]) => `<div class="gt" style="grid-template-columns: 54px minmax(0, 1fr) 84px 64px; min-height: 44px"><span class="l">${day}</span><span>${what}</span><span class="l">${kind}</span><span class="n" style="font-size: 13px; color: var(--teal)">+${n}</span></div>`).join('\n')}
</div>
</sc-if>

</div>
</section>

</div>

<aside style="${RIGHT}">

<section class="p" style="overflow: hidden">
${PH('Today’s book', '<span class="l">Open ↑ · Filled ↓</span>')}
${BOOK('asks', 4, 'ask')}
<div style="display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 0 14px; border-top: 1px solid var(--rule); background: var(--panel2)">
<span class="n" style="font-size: 12.5px; color: var(--teal)">4:05 pm</span><span class="l" style="color: var(--teal)">Now</span><span class="n" style="margin-left: auto; font-size: 13px; font-weight: 600">{{offer}}</span>
</div>
${BOOK('bids', 3, 'bid')}
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; padding: 12px 14px; border-top: 1px solid var(--rule)">
<span style="font-weight: 600">{{kcalLine}}</span>
<span style="margin-left: auto">${GO('Nutrition →', 'MyNutrition.dc.html')}</span>
</div>
</section>

<section class="p">
<div style="padding: 14px 14px 0">${SEG('modes', 2, 'What to log')}</div>
<div style="min-height: 226px; box-sizing: border-box; padding: 8px 14px 14px">
<sc-if value="{{tk.meal}}" hint-placeholder-val="{{ true }}">
<div>
<div class="ln"><span class="l">{{tk.slot}}</span><span class="n" style="font-size: 13px">{{tk.time}}</span></div>
<div style="font-size: 15px; font-weight: 600">{{tk.title}}</div>
<div style="margin-top: 6px; border-top: 1px solid var(--rule)">
${LN('Calories', '{{tk.kcal}}')}
${LN('Protein', '{{tk.protein}}')}
${LN('After this', '{{tk.after}}')}
</div>
<button class="cta" onClick="{{logNext}}" style="margin-top: 8px">{{tk.cta}}</button>
</div>
</sc-if>
<sc-if value="{{tk.done}}" hint-placeholder-val="{{ false }}">
<div>
<div style="margin-top: 8px; font-size: 15px; font-weight: 600">Today’s meals are all filled</div>
<p style="margin: 6px 0 0; line-height: 1.5; color: var(--ink2)">+2 points banked. Rae sees the day in full.</p>
<button class="c" onClick="{{undoLast}}" style="margin-top: 12px; min-height: 44px">Undo the last one</button>
</div>
</sc-if>
<sc-if value="{{tk.water}}" hint-placeholder-val="{{ false }}">
<div>
<div class="ln"><span class="l">Water today</span><span class="n" style="font-size: 13px">{{waterText}}</span></div>
<div style="margin-top: 4px">${DOTS('waterDots', 10, '{{waterText}}')}</div>
<div style="margin-top: 10px; border-top: 1px solid var(--rule)">
${LN('Habit', '{{waterNote}}', 'var(--teal)')}
</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px">
<button class="c" onClick="{{add250}}" style="flex: 1 1 90px; justify-content: center; min-height: 44px">＋ 250 ml</button>
<button class="c" onClick="{{add500}}" style="flex: 1 1 90px; justify-content: center; min-height: 44px">＋ 500 ml</button>
<button class="c" onClick="{{undo}}" style="flex: none; min-height: 44px">Undo</button>
</div>
</div>
</sc-if>
</div>
</section>

<section class="p" style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 12px 14px">
<span style="flex: 1 1 160px; min-width: 0"><span class="l" style="display: block; color: var(--amber)">Weekly check-in · due</span><span style="display: block; margin-top: 4px; font-size: 13px; color: var(--ink2)">Maya writes week 6 from it.</span></span>
<a class="c" href="MyProgress.dc.html" style="min-height: 40px">Check in →</a>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const logged = Object.assign({ 0: true, 1: true }, st.logged || {});
    const ml = st.ml == null ? 1500 : st.ml;
    const litres = (ml / 1000).toFixed(ml % 500 ? 2 : 1);
    const count = [0, 1, 2, 3].filter((i) => logged[i]).length;
    const eaten = (j) => SLOTS.reduce((sum, x, i) => sum + (logged[i] ? x[2][0][j] : 0), 0);
    const toGo = 2150 - eaten(1);
    const nextI = [0, 1, 2, 3].find((i) => !logged[i]);
    const lastI = [3, 2, 1, 0].find((i) => logged[i]);
    const setLog = (i, on) => this.setState({ logged: Object.assign({}, logged, { [i]: on }) });
    const mealsDone = count === 4, waterDone = ml >= 2500;
    const banked = (mealsDone ? 2 : 0) + (waterDone ? 3 : 0);
    const nx = nextI == null ? null : SLOTS[nextI];
    const metric = st.metric || 'score', tab = st.tab || 'orders', mode = st.mode || 'meal';
    const SERIES = {
      score: ['Shape Score', SCORE12, (v) => fmt(v) + ' pts', '▲ 31 this week', 'Your Shape Score'],
      squat: ['Squat 1RM', FIXED.squat, (v) => v + ' kg', '▲ 2 kg this week', 'Your estimated one-rep max on the back squat'],
      protein: ['Protein', FIXED.protein, (v) => v + ' g a day', '▲ 4 g this week', 'Your protein, as a weekly average'],
    };
    const ser = SERIES[metric], lh = span(ser[1]);
    const line = plot(ser[1], lh[0], lh[1], 600, 170, 14);
    // The book: everything today holds, by the clock. A meal row logs or unlogs when you click it.
    const meal = (i) => { const m = SLOTS[i][2][0]; return { t: [450, 750, 990, 1200][i], time: SLOTS[i][1], name: SLOTS[i][0] + ' · ' + m[0], size: fmt(m[1]) + ' kcal', w: Math.round(m[1] / 7) + '%', done: !!logged[i], btn: true, row: false, tap: () => setLog(i, !logged[i]), aria: (logged[i] ? 'Undo ' : 'Log ') + SLOTS[i][0].toLowerCase() }; };
    const fixed = (t, time, name, size, w, done) => ({ t, time, name, size, w, done, btn: false, row: true, tap: () => {}, aria: '' });
    const items = [fixed(400, '6:40 am', 'Morning check-in', '✓', '18%', true), meal(0), meal(1), meal(2), fixed(1080, '6:00 pm', 'Workout · squat day', '+8 pts', '100%', false), meal(3), fixed(1380, '11:00 pm', 'In bed by eleven', '+3 pts', '38%', false)];
    const byLate = (x, y) => y.t - x.t;
    const fills = [];
    if (waterDone) fills.push(['Now', 'Habit · water, 2.5 L', 'Reached ' + litres + ' L', '2.5 L', '+3 pts']);
    if (mealsDone) fills.push(['Now', 'Meals · all four logged', 'Rae sees the day in full', fmt(eaten(1)) + ' kcal', '+2 pts']);
    [3, 2, 1, 0].forEach((i) => { if (logged[i]) fills.push([SLOTS[i][1], SLOTS[i][0] + ' · ' + SLOTS[i][2][0][0], 'Part of today’s meals order', fmt(SLOTS[i][2][0][1]) + ' kcal', count + ' of 4']); });
    fills.push(['6:40 am', 'Morning check-in', 'Slept 7 h 20 · energy 7 of 10', '—', '—']);
    const nOpen = (mealsDone ? 0 : 1) + (waterDone ? 0 : 1) + 3;
    return {
      kpis: [kp('Shape Score', '2,340', '2,660 to Peak'), kp('This week', '▲ 31', '+1.3%', T), kp('On offer', '+' + (16 - banked) + ' pts', banked ? '+' + banked + ' banked' : 'none banked'), kp('Streak', '23 d', 'best 31'), kp('Momentum', '72', 'bonus at 80'), kp('Rank', '1 of 38', '▲ 2 places')],
      metrics: Object.keys(SERIES).map((id) => Object.assign(chip(id === metric), { label: SERIES[id][0], pick: () => this.setState({ metric: id }) })),
      bigVal: ser[2](ser[1][11]), bigDelta: ser[3], line, area: fill(line, 170),
      chartLabel: ser[4] + ' over twelve weeks, from ' + ser[2](ser[1][0]) + ' to ' + ser[2](ser[1][11]),
      vol: vbars(KEPT12),
      tabs: [['orders', 'Open orders · ' + nOpen], ['fills', 'Fills today · ' + fills.length], ['positions', 'Positions · 5'], ['ledger', 'Ledger · +31']].map(([id, label]) => Object.assign(tabv(id === tab), { label, pick: () => this.setState({ tab: id }) })),
      tb: { orders: tab === 'orders', fills: tab === 'fills', positions: tab === 'positions', ledger: tab === 'ledger' },
      nOpen,
      ord: {
        mealsOpen: !mealsDone, mealsWhen: nx ? nx[1] : '', mealsName: nx ? 'Meals · ' + nx[0].toLowerCase() + ' next' : '', mealsSub: nx ? nx[2][0][0] + ' · ' + fmt(nx[2][0][1]) + ' kcal' : '',
        mealsFill: count + ' of 4', mealsW: count * 25 + '%', mealsAct: nx ? 'Log ' + nx[0].toLowerCase() : '',
        waterOpen: !waterDone, waterFill: litres + ' of 2.5 L', waterW: Math.min(100, Math.round(ml / 25)) + '%',
      },
      fills: fills.map(([time, what, sub, size, pts]) => ({ time, what, sub, size, pts, tone: pts.charAt(0) === '+' ? T : I2 })),
      asks: items.filter((x) => !x.done).sort(byLate), bids: items.filter((x) => x.done).sort(byLate),
      offer: '+' + (16 - banked) + ' on offer',
      modes: [['meal', 'Log a meal'], ['water', 'Water']].map(([id, label]) => Object.assign(chip(id === mode), { label, pick: () => this.setState({ mode: id }) })),
      tk: {
        meal: mode === 'meal' && !mealsDone, done: mode === 'meal' && mealsDone, water: mode === 'water',
        slot: nx ? nx[0] : '', time: nx ? nx[1] : '', title: nx ? nx[2][0][0] : '', kcal: nx ? fmt(nx[2][0][1]) + ' kcal' : '', protein: nx ? nx[2][0][2] + ' g' : '',
        after: nx ? fmt(toGo - nx[2][0][1]) + ' kcal left' : '', cta: nx ? 'Log ' + nx[0].toLowerCase() : '',
      },
      logNext: () => { if (nextI != null) setLog(nextI, true); },
      undoLast: () => { if (lastI != null) setLog(lastI, false); },
      mealsLine: count + ' of 4 meals filled',
      kcalLine: toGo > 0 ? fmt(toGo) + ' kcal left · ' + count + ' of 4 meals filled' : 'Today’s meals are all filled',
      waterText: litres + ' of 2.5 L',
      waterDots: dots(10, Math.min(10, Math.floor(ml / 250)), -1),
      waterNote: waterDone ? '+3 pts banked' : '+3 pts at 2.5 L',
      add250: () => this.setState({ ml: Math.min(4000, ml + 250) }),
      add500: () => this.setState({ ml: Math.min(4000, ml + 500) }),
      undo: () => this.setState({ ml: Math.max(0, ml - 250) }),
    };`,
});

// ───────────────────────── Workouts: the lifts are the markets ─────────────────────────
const G_LEG = '24px minmax(0, 1fr) 92px 92px 82px 152px';
const G_HIST = '92px minmax(0, 1fr) 128px 104px 84px';
const WEEK = (id, n) => `<div style="border-top: 1px solid var(--rule)">
<button onClick="{{${id}.toggle}}" aria-expanded="{{${id}.on}}" style="display: flex; align-items: center; gap: 12px; width: 100%; box-sizing: border-box; min-height: 52px; padding: 0 16px; background: none; border: 0; text-align: left">
<span style="font-weight: 600">{{${id}.title}}</span>
<span class="l" style="color: {{${id}.tone}}">{{${id}.state}}</span>
<span style="font-size: 12.5px; color: var(--ink3)">{{${id}.range}}</span>
<span class="n" style="margin-left: auto; font-size: 12.5px; color: var(--ink2)">{{${id}.tally}}</span>
<span aria-hidden="true" class="n" style="flex: none; width: 16px; text-align: center; color: var(--ink3)">{{${id}.mark}}</span>
</button>
<sc-if value="{{${id}.open}}" hint-placeholder-val="{{ true }}">
<sc-for list="{{${id}.days}}" as="d" hint-placeholder-count="${n}">
<div style="display: flex; align-items: center; gap: 12px; padding: 9px 16px 9px 28px; border-top: 1px solid var(--rule); background: var(--bg)">
<span aria-hidden="true" class="n" style="flex: none; width: 16px; color: {{d.tone}}">{{d.mark}}</span>
<span class="n" style="flex: none; width: 88px; font-size: 12.5px; color: var(--ink3)">{{d.day}}</span>
<span style="flex: 1; min-width: 0"><span style="font-weight: 600">{{d.name}}</span><span style="margin-left: 10px; font-size: 12.5px; color: var(--ink3)">{{d.meta}}</span></span>
<span class="l" style="color: {{d.tone}}">{{d.status}}</span>
</div>
</sc-for>
</sc-if>
</div>`;
const HIST = [
  ['Wed Dec 2', 'Barbell row', '4 × 8 at 50 kg', '52.5 kg × 8', '▲ PR', 'teal'],
  ['Wed Dec 2', 'Bench press', '4 × 6 at 55 kg', '55 kg × 6', 'As planned', 'ink3'],
  ['Mon Nov 30', 'Back squat', '5 × 3 at 97.5 kg', '100 kg × 3', '▲ PR', 'teal'],
  ['Mon Nov 30', 'Romanian deadlift', '3 × 8 at 70 kg', '70 kg × 8', 'As planned', 'ink3'],
  ['Fri Nov 27', 'Back squat', '4 × 5 at 90 kg', '90 kg × 5', 'As planned', 'ink3'],
  ['Fri Nov 27', 'Split squat', '3 × 10 at 2 × 12 kg', '2 × 12 kg × 10', 'As planned', 'ink3'],
];

export const myWorkouts = page({
  title: 'Member: Workouts',
  css: CSS,
  props: { $preview: { width: 1440, height: 1135 } },
  root: `<div id="top" class="bd" style="${ROOT(1135)}">

${memberHeader('workouts')}
${TAPE}

<main style="${MAIN}">

<div style="${LEFT}">

<section class="p" style="overflow: hidden">
${PH('Your lifts', '<span class="l">Est. 1RM · 4 weeks</span>')}
${MKT('lifts', 4)}
</section>

<section class="p" style="padding: 14px">
<div class="l">Position · the program</div>
<div style="margin-top: 6px; font-size: 16px; font-weight: 600">Lower-body strength</div>
<div style="margin-top: 2px; color: var(--ink2)">Week 5 of 8 · written by Maya</div>
<div style="display: flex; align-items: baseline; gap: 8px; margin: 12px 0 6px"><span class="n" style="font-size: 13px">18 of 32 sessions</span><span class="n" style="margin-left: auto; font-size: 12.5px; color: var(--ink2)">56%</span></div>
${BAR('56%')}
</section>

<section class="p" style="padding: 14px">
<h2 class="h">Add your own</h2>
<p style="margin: 6px 0 12px; font-size: 13px; line-height: 1.5; color: var(--ink2)">Anything you add sits beside Maya’s program. She sees it.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
<button class="c" style="flex: 1 1 120px; justify-content: center; min-height: 44px">Starter sessions</button>
<button class="c" style="flex: 1 1 120px; justify-content: center; min-height: 44px">Custom session</button>
<button class="c" style="flex: 1 1 100%; justify-content: center; min-height: 44px">Ask Nora to draft a week</button>
</div>
</section>

</div>

<div style="${MID}">

${KPIS('kpis', 5)}

<section class="p" style="padding: 14px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px 16px">
<div style="flex: 1 1 260px; min-width: 0">
<div class="l">Estimated 1RM · 12 weeks</div>
<h1 style="margin: 6px 0 0; font-size: 24px; font-weight: 600; line-height: 1.15">{{sel.name}}</h1>
</div>
<span><span class="n" style="font-size: 28px; font-weight: 600; line-height: 1">{{sel.v}}</span><span class="n" style="margin-left: 10px; font-size: 13px; color: {{sel.tone}}">{{sel.d4}}</span></span>
</div>
${CHART()}
${VOL(12, '12 weeks ago', 'Bars: sets logged each week', 'This week, so far')}
</section>

<section class="p" style="overflow: hidden">
${TABS('tabs', 3, 'What to list')}
<div style="min-height: 430px">

<sc-if value="{{tb.tonight}}" hint-placeholder-val="{{ true }}">
<div>
<div style="display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-top: 1px solid var(--rule); background: var(--panel2)">
${FACE('MO', 28)}
<span style="line-height: 1.45">Maya changed this 20 minutes ago: squats come down from 90 kg to 85 kg, for your knee.</span>
</div>
<div class="gt l" style="grid-template-columns: ${G_LEG}; min-height: 34px"><span></span><span>Leg</span><span>Sets × reps</span><span>Load</span><span>Last time</span><span>Change</span></div>
<sc-for list="{{moves}}" as="x" hint-placeholder-count="5">
<div class="gt" style="grid-template-columns: ${G_LEG}; min-height: 58px">
<span class="n" style="font-size: 12.5px; color: var(--ink3)">{{x.b}}</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600">{{x.name}}</span><span style="display: block; font-size: 12.5px; color: var(--ink2)">{{x.cue}}</span></span>
<span class="n" style="font-size: 13px">{{x.scheme}}</span>
<span class="n" style="font-size: 13px; font-weight: 600">{{x.load}}</span>
<span class="n" style="font-size: 12.5px; color: var(--ink3)">{{x.was}}</span>
<span class="n" style="font-size: 12.5px; color: {{x.tone}}">{{x.d}}</span>
</div>
</sc-for>
</div>
</sc-if>

<sc-if value="{{tb.program}}" hint-placeholder-val="{{ false }}">
<div>
<div style="display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 16px; border-top: 1px solid var(--rule); color: var(--ink2)"><span style="font-weight: 600">Weeks 1 to 3</span><span class="l" style="color: var(--teal)">Done</span><span class="n" style="margin-left: auto; font-size: 12.5px">12 of 12</span><span style="width: 16px"></span></div>
${WEEK('w4', 4)}
${WEEK('w5', 4)}
<div style="padding: 12px 16px; border-top: 1px solid var(--rule)">
<div style="display: flex; align-items: center; gap: 12px"><span style="font-weight: 600; color: var(--ink2)">Week 6</span><span class="l">Locked</span><span style="font-size: 12.5px; color: var(--ink3)">Dec 7 to 13 · unlocks Monday, after your weekly check-in</span></div>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span style="font-weight: 600; color: var(--ink2)">Weeks 7 and 8</span><span class="l">Not written yet</span>
<a class="c" href="MyProgress.dc.html" style="margin-left: auto; min-height: 40px">Weekly check-in →</a>
</div>
</div>
</sc-if>

<sc-if value="{{tb.fills}}" hint-placeholder-val="{{ false }}">
<div>
<div class="gt l" style="grid-template-columns: ${G_HIST}; min-height: 34px"><span>Day</span><span>Lift</span><span>Planned</span><span>Filled</span><span>Result</span></div>
${HIST.map(([day, lift, plan, did, res, tone]) => `<div class="gt" style="grid-template-columns: ${G_HIST}; min-height: 50px"><span class="n" style="font-size: 12.5px; color: var(--ink3)">${day}</span><span style="font-weight: 600">${lift}</span><span class="n" style="font-size: 12.5px; color: var(--ink2)">${plan}</span><span class="n" style="font-size: 13px">${did}</span><span class="l" style="color: var(--${tone})">${res}</span></div>`).join('\n')}
<div style="padding: 12px 16px; border-top: 1px solid var(--rule)">${GO('PR tape →', 'MyProgress.dc.html')}</div>
</div>
</sc-if>

</div>
</section>

</div>

<aside style="${RIGHT}">

<section class="p" style="padding: 16px; border-color: var(--teal)">
<div class="l" style="color: var(--teal)">Tonight’s ticket · in 1 h 55 min</div>
<div style="margin-top: 8px; font-size: 20px; font-weight: 600; line-height: 1.2">Lower body: squat day</div>
<div style="margin-top: 10px; border-top: 1px solid var(--rule)">
${LN('Starts', '6:00 pm')}
${LN('Length', '55 minutes')}
${LN('Legs', '5 moves')}
${LN('On offer', '+8 pts', 'var(--teal)')}
${LN('Your commitment', 'makes 3 of 3')}
${LN('Maya’s challenge', '+1 session')}
</div>
<div style="margin-top: 8px; padding: 12px; border-radius: 6px; background: var(--panel2); line-height: 1.5">Start it in the app. Each set fills here as you log it.</div>
<span class="c" style="margin-top: 10px; min-height: 36px; color: var(--ink2)">♪ Maya’s lifting playlist</span>
</section>

<section class="p" style="padding: 14px">
<h2 class="h">Sessions kept</h2>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 10px">
<span class="n" style="font-size: 30px; font-weight: 600; line-height: 1">96%</span>
<span style="color: var(--ink2)">23 of 24, last six weeks</span>
</div>
<div role="img" aria-label="Sessions kept each week for twelve weeks: four most weeks, three in two of them, and two so far this week" style="display: flex; align-items: flex-end; gap: 4px; height: 56px; margin-top: 12px">
<sc-for list="{{bars}}" as="b" hint-placeholder-count="12">
<span style="flex: 1; height: {{b.h}}; border-radius: 2px; background: {{b.bg}}"></span>
</sc-for>
</div>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>12 weeks ago</span><span>This week</span></div>
<div style="display: flex; margin: 14px -14px -14px; border-top: 1px solid var(--rule)">
<div style="flex: 1; padding: 10px 14px"><div class="l">This week</div><div class="n" style="margin-top: 5px; font-size: 16px; font-weight: 600">2 of 4</div></div>
<div style="flex: 1; padding: 10px 14px; border-left: 1px solid var(--rule)"><div class="l">All time</div><div class="n" style="margin-top: 5px; font-size: 16px; font-weight: 600">142</div></div>
<div style="flex: 1; padding: 10px 14px; border-left: 1px solid var(--rule)"><div class="l">Streak</div><div class="n" style="margin-top: 5px; font-size: 16px; font-weight: 600">23 d</div></div>
</div>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const liftId = st.lift || 'squat', tab = st.tab || 'tonight';
    // best set, when, what comes next and when
    const LIFT = { squat: ['100 kg × 3', 'Monday · a PR', 'Tonight', '4 × 5 at 85 kg'], dead: ['122.5 kg × 3', '3 weeks ago · a PR', 'Monday', '3 × 3 at 115 kg'], bench: ['60 kg × 3', '5 weeks ago · a PR', 'Wednesday', '4 × 6 at 55 kg'], ohp: ['37.5 kg × 3', '7 weeks ago · a PR', 'Wednesday', '3 × 8 at 30 kg'] };
    const lifts = MARKETS.slice(0, 4).map((m) => {
      const q = run(m, 'd90'), d = mv(q[11] - q[7], 0, ' kg', 1), on = m[0] === liftId;
      return { id: m[0], name: m[1], sub: m[10], subTone: m[10] === 'Progressing' ? T : G, v: show(m, m[6]), d: d.text, d4: d.text === '—' ? 'level for 4 weeks' : d.text + ' in 4 weeks', tone: d.tone, spark: spark(q), on: on ? 'true' : 'false', bg: on ? 'var(--wash)' : 'transparent', pick: () => this.setState({ lift: m[0] }), q, from: show(m, q[0]) };
    });
    const sel = lifts.find((x) => x.id === liftId), lh = span(sel.q);
    const line = plot(sel.q, lh[0], lh[1], 600, 170, 14);
    const rv = rng(seed(liftId + 'sets'));
    const openId = st.week === undefined ? 'w5' : st.week;
    const week = (id, title, state, range, tally, days) => ({
      title, state, range, tally, tone: state === 'Done' ? T : I, open: openId === id, on: openId === id ? 'true' : 'false', mark: openId === id ? '−' : '＋',
      toggle: () => this.setState({ week: openId === id ? null : id }),
      days: days.map(([day, name, meta, status]) => ({ day, name, meta, status, mark: status.charAt(0) === 'D' ? '✓' : '○', tone: status.charAt(0) === 'D' ? T : status === 'Tonight' ? I : G })),
    });
    return {
      lifts, sel: { name: sel.name, v: sel.v, d4: sel.d4, tone: sel.tone },
      kpis: [kp('Est. 1RM', sel.v, sel.d4, I), kp('Best set', LIFT[liftId][0], LIFT[liftId][1]), kp('12 weeks ago', sel.from, 'today ' + sel.v), kp('Next', LIFT[liftId][2], LIFT[liftId][3]), kp('Status', sel.sub, MARKETS.find((m) => m[0] === liftId)[11], sel.subTone === T ? T : I)],
      line, area: fill(line, 170),
      chartLabel: sel.name + ', estimated one-rep max over twelve weeks: from ' + sel.from + ' to ' + sel.v,
      vol: vbars(KEPT12.map((k) => Math.round((k / 4) * (8 + rv() * 6)))),
      tabs: [['tonight', 'Tonight · 5 legs'], ['program', 'The program · 18 of 32'], ['fills', 'Fills · last sessions']].map(([id, label]) => Object.assign(tabv(id === tab), { label, pick: () => this.setState({ tab: id }) })),
      tb: { tonight: tab === 'tonight', program: tab === 'program', fills: tab === 'fills' },
      moves: [
        ['A', 'Back squat', '4 × 5', '85 kg', '90 kg', '▼ 5 kg · your knee', A, 'Stop two reps short.'],
        ['B1', 'Romanian deadlift', '3 × 8', '70 kg', '70 kg', '—', G, 'Slow on the way down.'],
        ['B2', 'Split squat', '3 × 10 each', '2 × 14 kg', '2 × 12 kg', '▲ 2 kg', T, 'Shorten the stride if the knee talks.'],
        ['C', 'Leg curl', '3 × 12', '35 kg', '32.5 kg', '▲ 2.5 kg', T, ''],
        ['D', 'Plank', '3 × 45 s', 'Bodyweight', '3 × 40 s', '▲ 5 s', T, ''],
      ].map(([b, name, scheme, load, was, d, tn, cue]) => ({ b, name, scheme, load, was, d, tone: tn, cue: cue ? '“' + cue + '”' : '' })),
      w4: week('w4', 'Week 4', 'Done', 'Nov 23 to 29', '4 of 4', [
        ['Mon Nov 23', 'Lower body: heavy squat', '5 moves · 60 min', 'Done'], ['Wed Nov 25', 'Upper body: push and pull', '6 moves · 50 min', 'Done'],
        ['Fri Nov 27', 'Lower body: squat day', '5 moves · 55 min', 'Done'], ['Sat Nov 28', 'Conditioning: easy bike', '30 min', 'Done'],
      ]),
      w5: week('w5', 'Week 5', 'This week', 'Nov 30 to Dec 6', '2 of 4', [
        ['Mon Nov 30', 'Lower body: heavy squat', '5 moves · 60 min · squat PR, 100 kg × 3', 'Done'], ['Wed Dec 2', 'Upper body: push and pull', '6 moves · 50 min', 'Done'],
        ['Fri Dec 4', 'Lower body: squat day', '5 moves · 55 min', 'Tonight'], ['Sat Dec 5', 'Conditioning: easy bike', '30 min', 'Scheduled'],
      ]),
      bars: KEPT12.map((n, i) => ({ h: n * 25 + '%', bg: i === 11 ? T : 'var(--seat)' })),
    };`,
});

// ───────────────────────── Nutrition: the day as a blotter ─────────────────────────
const GROCERY = [['Greek yogurt', 'Breakfast', 5], ['Oats', 'Breakfast', 5], ['Bananas', 'Breakfast, snack', 4], ['Rice', 'Lunch, dinner', 4], ['Chicken breast', 'Lunch', 3], ['Broccoli', 'Dinner', 3], ['Eggs', 'Breakfast', 3], ['Salmon', 'Dinner', 2]];
const G_MEAL = '84px minmax(0, 1fr) 58px 58px 66px 176px';

export const myNutrition = page({
  title: 'Member: Nutrition',
  css: CSS,
  props: { $preview: { width: 1440, height: 1165 } },
  root: `<div id="top" class="bd" style="${ROOT(1165)}">

${memberHeader('nutrition')}
${TAPE}

<main style="${MAIN}">

<div style="${LEFT}">

<section class="p" style="padding: 14px">
<div style="display: flex; align-items: center; gap: 10px">
${FACE('RL')}
<span style="font-weight: 600">From Rae</span>
<span class="l" style="margin-left: auto">Thursday</span>
</div>
<p style="margin: 10px 0 0; line-height: 1.55">“Next week’s meals land on Sunday. Tuesday is your travel day, so both meals that day pack cold and need no kitchen.”</p>
<button class="c" style="margin-top: 12px; min-height: 40px">Reply to Rae</button>
</section>

<section class="p">
<div style="padding: 14px 14px 12px"><div class="l">Position · the plan</div><div style="margin-top: 6px; font-size: 16px; font-weight: 600">Performance plate</div><div style="margin-top: 2px; color: var(--ink2)">Rae Lindqvist · since June</div></div>
<div class="row" style="padding: 9px 14px"><span style="flex: 1; color: var(--ink2)">Price</span><span class="n" style="font-size: 13px">$140 a month</span></div>
<div class="row" style="padding: 9px 14px"><span style="flex: 1; color: var(--ink2)">Renews</span><span class="n" style="font-size: 13px">Dec 9</span></div>
<div class="row" style="padding: 9px 14px"><span style="flex: 1; color: var(--ink2)">Rae’s Shape Score</span><span class="n" style="font-size: 13px">{{pos.score}} <span style="color: var(--teal)">{{pos.up}}</span></span></div>
<div class="row" style="padding: 9px 14px"><span style="flex: 1; color: var(--ink2)">Meal days</span>${DOTS('wkMeals', 7, 'Meals logged on 4 of 7 days this week')}<span class="n" style="font-size: 13px">4 of 7</span></div>
<div class="row" style="padding: 9px 14px"><span style="flex: 1; color: var(--ink2)">Logging streak</span><span class="n" style="font-size: 13px">23 d · best 31</span></div>
</section>

<section class="p">
${PH('Saved recipes', '<span class="n" style="font-size: 12.5px; color: var(--ink2)">3</span>')}
<div class="row" style="padding: 10px 14px"><span aria-hidden="true" style="color: var(--teal)">♡</span><span style="flex: 1; min-width: 0">Chicken, rice and greens bowl</span><span class="n" style="font-size: 12.5px; color: var(--ink3)">680</span></div>
<div class="row" style="padding: 10px 14px"><span aria-hidden="true" style="color: var(--teal)">♡</span><span style="flex: 1; min-width: 0">Protein oats with banana</span><span class="n" style="font-size: 12.5px; color: var(--ink3)">530</span></div>
<div class="row" style="padding: 10px 14px"><span aria-hidden="true" style="color: var(--teal)">♡</span><span style="flex: 1; min-width: 0">Tofu curry with rice</span><span class="n" style="font-size: 12.5px; color: var(--ink3)">630</span></div>
</section>

</div>

<div style="${MID}">

<section class="p" style="overflow: hidden">
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px 16px; padding: 14px 16px">
<div style="flex: 1 1 300px; min-width: 0">
<div class="l">Performance plate · {{dayLine}}</div>
<h1 style="margin: 6px 0 0; font-size: 24px; font-weight: 600; line-height: 1.15">{{kcalLine}}</h1>
</div>
<span class="n" style="font-size: 13px; color: var(--ink2)">{{mealsLine}}</span>
<sc-if value="{{notToday}}" hint-placeholder-val="{{ false }}">
<button class="c" onClick="{{toToday}}" style="min-height: 40px">Back to today</button>
</sc-if>
</div>
<div style="display: flex; flex-wrap: wrap; border-top: 1px solid var(--rule)">
<sc-for list="{{meters}}" as="x" hint-placeholder-count="4">
<div style="flex: 1 1 150px; min-width: 0; padding: 12px 14px; margin-left: -1px; border-left: 1px solid var(--rule)">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l">{{x.k}}</span><span class="l" style="margin-left: auto; color: var(--teal)">{{x.p}}</span></div>
<div class="n" style="margin: 6px 0 8px; font-size: 15px; font-weight: 600">{{x.v}}</div>
${BAR('{{x.w}}')}
</div>
</sc-for>
</div>
</section>

<section class="p" style="padding: 12px 14px">
<div role="group" aria-label="Day of the week" style="display: flex; gap: 8px">
<sc-for list="{{days}}" as="d" hint-placeholder-count="7">
<button onClick="{{d.pick}}" aria-pressed="{{d.on}}" style="flex: 1 1 0; min-width: 0; padding: 8px 4px; border: 1px solid {{d.bd}}; border-radius: 6px; background: {{d.bg}}; display: flex; flex-direction: column; align-items: center; gap: 4px">
<span class="l" style="color: {{d.ink}}">{{d.dow}}</span>
<span class="n" style="font-size: 15px; font-weight: 600">{{d.date}}</span>
<span aria-hidden="true" style="display: flex; align-items: flex-end; width: 26px; height: 30px; box-sizing: border-box; border: 1px solid var(--seat); border-radius: 3px; overflow: hidden"><span style="display: block; width: 100%; height: {{d.h}}; background: var(--teal)"></span></span>
<span class="n" style="font-size: 11.5px; color: var(--ink3)">{{d.kcal}}</span>
</button>
</sc-for>
</div>
<div class="l" style="margin-top: 8px">Bars: how much of each day’s plan is filled</div>
</section>

<section class="p" style="overflow: hidden">
<div class="gt l" style="grid-template-columns: ${G_MEAL}; min-height: 34px; border-top: 0"><span>Slot</span><span>Meal</span><span>Kcal</span><span>Protein</span><span>Status</span><span></span></div>
<sc-for list="{{meals}}" as="m" hint-placeholder-count="4">
<div class="gt" style="grid-template-columns: ${G_MEAL}; min-height: 76px">
<span><span class="l" style="display: block">{{m.slot}}</span><span class="n" style="display: block; margin-top: 3px; font-size: 12.5px; color: var(--ink3)">{{m.time}}</span></span>
<span style="min-width: 0"><span style="display: block; font-weight: 600; font-size: 15px">{{m.title}}</span><span class="n" style="display: block; margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{m.macros}}</span><span style="display: block; font-size: 12.5px; color: var(--teal)">{{m.note}}</span></span>
<span class="n" style="font-size: 13px">{{m.kcal}}</span>
<span class="n" style="font-size: 13px">{{m.protein}}</span>
<span class="l" style="color: {{m.stTone}}">{{m.st}}</span>
<span style="display: flex; justify-content: flex-end; gap: 8px">
<sc-if value="{{m.canLog}}" hint-placeholder-val="{{ true }}">
<button class="c" onClick="{{m.swap}}" style="min-height: 44px; padding: 0 10px">⇄ Swap</button>
</sc-if>
<sc-if value="{{m.canLog}}" hint-placeholder-val="{{ true }}">
<button class="c" onClick="{{m.log}}" aria-pressed="{{m.on}}" style="min-height: 44px; min-width: 88px; padding: 0 10px; justify-content: center; color: {{m.ink}}; border-color: {{m.bd}}">{{m.label}}</button>
</sc-if>
</span>
</div>
</sc-for>
</section>

<section class="p" style="overflow: hidden">
${PH('Grocery list', '<span style="color: var(--ink2)">Built from your plan · 31 items</span>')}
<div style="display: flex; flex-wrap: wrap; border-top: 1px solid var(--rule)">
${GROCERY.map(([item, used, n]) => `<div style="flex: 1 1 300px; min-width: 0; display: flex; align-items: center; gap: 12px; padding: 9px 16px; margin: 0 0 -1px -1px; border-left: 1px solid var(--rule); border-bottom: 1px solid var(--rule)"><span style="flex: 1; min-width: 0">${item}<span style="margin-left: 8px; font-size: 12.5px; color: var(--ink3)">${used}</span></span><span class="n" style="font-size: 12.5px; color: var(--ink2)">${n}× this week</span></div>`).join('\n')}
</div>
<div style="padding: 10px 16px; border-top: 1px solid var(--rule)"><button class="c" style="min-height: 44px">See the full list</button></div>
</section>

</div>

<aside style="${RIGHT}">

<section class="p" style="min-height: 372px; box-sizing: border-box; border-color: var(--teal); overflow: hidden">
<div style="padding: 16px 14px 12px">
<div class="l" style="color: var(--teal)">{{tk.head}}</div>
</div>
<sc-if value="{{tk.open}}" hint-placeholder-val="{{ true }}">
<div>
<sc-for list="{{tk.opts}}" as="o" hint-placeholder-count="3">
<button class="bk" onClick="{{o.pick}}" aria-pressed="{{o.on}}" style="min-height: 58px; background: {{o.bg}}">
<span aria-hidden="true" class="n" style="flex: none; width: 14px; color: var(--teal)">{{o.mark}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{o.title}}</span><span class="l" style="display: block; margin-top: 3px">{{o.tag}}</span></span>
<span class="n" style="flex: none; font-size: 12.5px; color: var(--ink2)">{{o.size}}</span>
</button>
</sc-for>
<div style="padding: 6px 14px 14px; border-top: 1px solid var(--rule)">
${LN('After this', '{{tk.after}}')}
${LN('Protein', '{{tk.protein}}')}
<button class="cta" onClick="{{tk.go}}" style="margin-top: 8px">{{tk.cta}}</button>
</div>
</div>
</sc-if>
<sc-if value="{{tk.done}}" hint-placeholder-val="{{ false }}">
<div style="padding: 0 14px 14px">
<div style="font-size: 18px; font-weight: 600">Today’s meals are all filled</div>
<p style="margin: 6px 0 0; line-height: 1.5; color: var(--ink2)">+2 points banked. Rae sees the day in full.</p>
<button class="c" onClick="{{tk.undo}}" style="margin-top: 12px; min-height: 44px">Undo the last one</button>
</div>
</sc-if>
<sc-if value="{{tk.away}}" hint-placeholder-val="{{ false }}">
<div style="padding: 0 14px 14px">
<div style="font-size: 18px; font-weight: 600">{{tk.awayTitle}}</div>
<p style="margin: 6px 0 0; line-height: 1.5; color: var(--ink2)">Logging happens on the day. Swaps open on the day too.</p>
<button class="c" onClick="{{toToday}}" style="margin-top: 12px; min-height: 44px">Back to today</button>
</div>
</sc-if>
</section>

<section class="p" style="padding: 14px">
<h2 class="h">Water</h2>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 8px"><span class="n" style="font-size: 22px; font-weight: 600; line-height: 1">1.5 L</span><span style="color: var(--ink2)">of 2.5 L · 60% filled</span></div>
<div style="margin-top: 10px">${BAR('60%')}</div>
<div style="margin-top: 10px">${GO('Log water on Today →', 'MyToday.dc.html')}</div>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const DAYS = [['Mon', 30], ['Tue', 1], ['Wed', 2], ['Thu', 3], ['Fri', 4], ['Sat', 5], ['Sun', 6]];
    const NOW = 4;
    const day = st.day == null ? NOW : st.day;
    const swaps = st.swaps || {};
    const logged = Object.assign({ 0: true, 1: true }, st.logged || {});
    // Which of a slot's three options a day serves. Today starts on the plan; a swap moves it on.
    const opt = (d, s) => (d === NOW ? (swaps[s] || 0) : (((d - NOW) * (s + 1)) % 3 + 3) % 3);
    const dish = (d, s) => SLOTS[s][2][opt(d, s)];
    const total = (d, j) => SLOTS.reduce((sum, x, s) => sum + dish(d, s)[j], 0);
    const eatenOn = (d, j) => (d < NOW ? total(d, j) : d > NOW ? 0 : SLOTS.reduce((sum, x, s) => sum + (logged[s] ? dish(d, s)[j] : 0), 0));
    const eaten = (j) => eatenOn(day, j);
    const count = day < NOW ? 4 : day > NOW ? 0 : [0, 1, 2, 3].filter((s) => logged[s]).length;
    const toGo = total(day, 1) - eaten(1);
    const name = DAYS[day][0];
    const nextS = day === NOW ? [0, 1, 2, 3].find((s) => !logged[s]) : undefined;
    const lastS = [3, 2, 1, 0].find((s) => logged[s]);
    const tkOpen = nextS != null;
    const rae = byId('rae');
    return {
      days: DAYS.map(([dow, date], d) => Object.assign(chip(d === day), { dow: d === NOW ? 'Today' : dow, date: String(date), kcal: fmt(total(d, 1)), h: Math.round((eatenOn(d, 1) / total(d, 1)) * 100) + '%', pick: () => this.setState({ day: d }) })),
      notToday: day !== NOW, toToday: () => this.setState({ day: NOW }),
      dayLine: day === NOW ? 'Friday, Dec 4' : 'viewing ' + name,
      kcalLine: day < NOW ? name + ' was filled in full' : day > NOW ? name + '’s plan: ' + fmt(total(day, 1)) + ' kcal' : toGo > 0 ? fmt(toGo) + ' kcal left today' : 'Today’s meals are all filled',
      mealsLine: count + ' of 4 meals filled',
      meters: METERS.map(([k, j, u]) => { const share = Math.min(100, Math.round((eaten(j) / total(day, j)) * 100)); return { k, v: fmt(eaten(j)) + ' of ' + fmt(total(day, j)) + u, w: share + '%', p: share + '% filled' }; }),
      meals: SLOTS.map((x, s) => {
        const m = dish(day, s), done = day < NOW || (day === NOW && !!logged[s]);
        return {
          slot: x[0], time: x[1], title: m[0], kcal: fmt(m[1]), protein: m[2] + ' g', macros: 'C ' + m[3] + ' · F ' + m[4],
          note: day === NOW && swaps[s] ? 'Swapped. Rae approved this one.' : day === NOW && s === 3 ? 'Prepped ✓ just plate it' : '',
          canLog: day === NOW,
          st: done ? 'Filled' : day > NOW ? 'Planned' : 'Open', stTone: done ? T : day > NOW ? G : A,
          label: done ? '✓ Logged' : 'Log meal', on: done ? 'true' : 'false', ink: done ? T : I, bd: done ? 'transparent' : R,
          swap: () => this.setState({ swaps: Object.assign({}, swaps, { [s]: ((swaps[s] || 0) + 1) % 3 }) }),
          log: () => this.setState({ logged: Object.assign({}, logged, { [s]: !logged[s] }) }),
        };
      }),
      tk: {
        open: tkOpen, done: day === NOW && !tkOpen, away: day !== NOW,
        head: day !== NOW ? 'The ticket · ' + name : tkOpen ? 'Next up · ' + SLOTS[nextS][0] + ' · ' + SLOTS[nextS][1] : 'The ticket · today',
        awayTitle: day < NOW ? name + ' is closed' : name + ' is not open yet',
        opts: tkOpen ? SLOTS[nextS][2].map((o, k) => { const on = (swaps[nextS] || 0) === k; return { title: o[0], tag: k === 0 ? 'Rae’s plan' : 'Swap · Rae approved', size: fmt(o[1]) + ' · P ' + o[2], mark: on ? '●' : '○', on: on ? 'true' : 'false', bg: on ? 'var(--wash)' : 'transparent', pick: () => this.setState({ swaps: Object.assign({}, swaps, { [nextS]: k }) }) }; }) : [],
        after: tkOpen ? fmt(toGo - dish(day, nextS)[1]) + ' kcal left' : '',
        protein: tkOpen ? (eaten(2) + dish(day, nextS)[2]) + ' of ' + total(day, 2) + ' g' : '',
        cta: tkOpen ? 'Log ' + SLOTS[nextS][0].toLowerCase() : '',
        go: () => { if (tkOpen) this.setState({ logged: Object.assign({}, logged, { [nextS]: true }) }); },
        undo: () => { if (lastS != null) this.setState({ logged: Object.assign({}, logged, { [lastS]: false }) }); },
      },
      pos: { score: fmt(rae.score), up: '▲ ' + gain(rae, 'week') },
      wkMeals: dots(7, 4, 4),
    };`,
});

// ───────────────────────── Progress: your own markets ─────────────────────────
const G_PR = '104px minmax(0, 1fr) 118px 118px 84px';
const PRS = [
  ['Monday', 'Back squat', '100 kg × 3', '97.5 kg × 3', '▲ 2.5 kg'],
  ['Wednesday', 'Barbell row', '52.5 kg × 8', '50 kg × 8', '▲ 2.5 kg'],
  ['3 weeks ago', 'Deadlift', '122.5 kg × 3', '117.5 kg × 3', '▲ 5 kg'],
  ['5 weeks ago', 'Bench press', '60 kg × 3', '57.5 kg × 3', '▲ 2.5 kg'],
  ['7 weeks ago', 'Overhead press', '37.5 kg × 3', '35 kg × 3', '▲ 2.5 kg'],
];

export const myProgress = page({
  title: 'Member: Progress',
  css: CSS,
  props: { $preview: { width: 1440, height: 990 } },
  root: `<div id="top" class="bd" style="${ROOT(990)}">

${memberHeader('progress')}
${TAPE}

<main style="${MAIN}">

<div style="${LEFT}">

<section class="p" style="overflow: hidden">
${PH('Your markets', '<span class="l">{{winLabel}}</span>')}
${MKT('markets', 8)}
</section>

<section class="p">
${PH('Milestones')}
<div class="row" style="padding: 10px 14px"><span aria-hidden="true" style="color: var(--teal)">✓</span><span style="flex: 1; min-width: 0">100 kg squat</span><span class="l">Monday</span></div>
<div class="row" style="padding: 10px 14px"><span aria-hidden="true" style="color: var(--teal)">✓</span><span style="flex: 1; min-width: 0">100 workouts</span><span class="l">6 weeks ago</span></div>
<div style="padding: 12px 14px; border-top: 1px solid var(--rule)">
<div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 8px"><span class="l">Next up</span><span style="flex: 1">150 workouts</span><span class="n" style="font-size: 12.5px; color: var(--ink2)">142 of 150</span></div>
${BAR('95%')}
</div>
</section>

</div>

<div style="${MID}">

${KPIS('kpis', 5)}

<section class="p" style="padding: 14px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px 16px">
<div style="flex: 1 1 220px; min-width: 0">
<div class="l">{{what}}</div>
<h1 style="margin: 6px 0 0; font-size: 24px; font-weight: 600; line-height: 1.15">{{name}}</h1>
</div>
<span><span class="n" style="font-size: 28px; font-weight: 600; line-height: 1">{{big}}</span><span class="n" style="margin-left: 10px; font-size: 13px; color: {{dTone}}">{{dText}}</span></span>
${CHIPS('wins', 3, 'How far back')}
</div>
<p style="margin: 8px 0 0; color: var(--ink2)">{{note}}</p>
${CHART(200)}
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>{{fromLabel}}</span><span>Today</span></div>
</section>

<section class="p" style="overflow: hidden">
${TABS('tabs', 3, 'What to list')}
<div style="min-height: 290px">

<sc-if value="{{tb.prs}}" hint-placeholder-val="{{ true }}">
<div>
<div class="gt l" style="grid-template-columns: ${G_PR}; min-height: 34px"><span>When</span><span>Lift</span><span>New best</span><span>Before</span><span>Move</span></div>
${PRS.map(([when, lift, set, was, d]) => `<div class="gt" style="grid-template-columns: ${G_PR}"><span class="l">${when}</span><span style="font-weight: 600">${lift}</span><span class="n" style="font-size: 13px">${set}</span><span class="n" style="font-size: 12.5px; color: var(--ink3)">${was}</span><span class="n" style="font-size: 12.5px; color: var(--teal)">${d}</span></div>`).join('\n')}
</div>
</sc-if>

<sc-if value="{{tb.read}}" hint-placeholder-val="{{ false }}">
<div style="padding: 14px 16px; border-top: 1px solid var(--rule)">
<div class="l">The read · this week · from Nora</div>
<p style="margin: 8px 0 0; font-size: 15px; line-height: 1.6">Two sessions kept and a squat PR on Monday. Sleep was under seven hours twice. The knee is the thing to watch, and Maya has already taken tonight’s squats down for it.</p>
<p style="margin: 12px 0 0; line-height: 1.55; color: var(--ink2)">Nine months with Maya, six with Rae. Five PRs this quarter, two of them this week.</p>
</div>
</sc-if>

<sc-if value="{{tb.photos}}" hint-placeholder-val="{{ false }}">
<div style="padding: 14px 16px; border-top: 1px solid var(--rule)">
<div class="l">Private · you and your coaches</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px">
<div style="flex: 1 1 140px; height: 120px; border: 1px dashed var(--rule); border-radius: 6px; display: grid; place-items: center; color: var(--ink3)">March</div>
<div style="flex: 1 1 140px; height: 120px; border: 1px dashed var(--rule); border-radius: 6px; display: grid; place-items: center; color: var(--ink3)">December</div>
<p style="flex: 2 1 280px; margin: 0; align-self: center; line-height: 1.55; color: var(--ink2)">Front, side and back, with six tape sites. Shape shows them side by side and leaves the reading to you, Maya and Rae. Nothing here is scored, coloured or ranked.</p>
</div>
</div>
</sc-if>

</div>
</section>

</div>

<aside style="${RIGHT}">

<section class="p" style="padding: 16px 14px; border-color: var(--teal)">
<sc-if value="{{open}}" hint-placeholder-val="{{ true }}">
<div>
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">Weekly check-in · the ticket</span><span class="l" style="margin-left: auto; color: var(--amber)">Due</span></div>
<p style="margin: 8px 0 10px; font-size: 13px; line-height: 1.5; color: var(--ink2)">Two minutes. Maya and Rae read it, and week 6 unlocks from it.</p>
<sc-for list="{{ratings}}" as="q" hint-placeholder-count="6">
<div style="display: flex; align-items: center; gap: 10px; padding: 6px 0">
<span style="flex: 1; min-width: 0"><span style="display: block; margin-bottom: 6px">{{q.k}}</span>${BAR('{{q.w}}')}</span>
<button class="c sq" onClick="{{q.down}}" aria-label="Lower {{q.k}}">−</button>
<span class="n" style="flex: none; width: 22px; text-align: center; font-weight: 600">{{q.v}}</span>
<button class="c sq" onClick="{{q.up}}" aria-label="Raise {{q.k}}">＋</button>
</div>
</sc-for>
<label style="display: block; margin-top: 12px"><span class="l">A win</span><input class="in" type="text" placeholder="Squatted 100 kg for three"></label>
<label style="display: block; margin-top: 12px"><span class="l">A struggle</span><input class="in" type="text" placeholder="Left knee after Monday"></label>
<label style="display: block; margin-top: 12px"><span class="l">A question for your coaches</span><input class="in" type="text" placeholder="Optional"></label>
<div style="margin-top: 10px; border-top: 1px solid var(--rule)">
${LN('Your stake', 'last leg of 20 pts')}
</div>
<button class="cta" onClick="{{send}}" style="margin-top: 8px">Send check-in</button>
</div>
</sc-if>
<sc-if value="{{sent}}" hint-placeholder-val="{{ false }}">
<div>
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">Weekly check-in · the ticket</span><span class="l" style="margin-left: auto; color: var(--teal)">✓ Filled</span></div>
<p style="margin: 10px 0 0; line-height: 1.55">Sent to Maya and Rae. Week 6 unlocks on Monday, once Maya has read it.</p>
<button class="c" onClick="{{send}}" style="margin-top: 12px; min-height: 44px">Change my answers</button>
</div>
</sc-if>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const WINS = { d30: ['30D', '30 days ago', '30 days'], d90: ['90D', '90 days ago', '90 days'], all: ['ALL', 'Nine months ago', 'Nine months'] };
    const mid = st.mkt || 'squat', win = st.win || 'd90', tab = st.tab || 'prs';
    const m = MARKETS.find((x) => x[0] === mid), w = WINS[win];
    const pts = run(m, win), lh = span(pts);
    const line = plot(pts, lh[0], lh[1], 600, 170, 14);
    const d = mv(pts[pts.length - 1] - pts[0], m[8], m[3], m[9]);
    const rate = st.rate || {};
    const sent = !!st.sent;
    return {
      winLabel: 'Last · ' + w[2].toLowerCase(),
      markets: MARKETS.map((x) => {
        const q = run(x, win), dd = mv(q[q.length - 1] - q[0], x[8], x[3], x[9]), on = x[0] === mid;
        return { name: x[1], sub: x[2].split(',')[0].replace('estimated', 'est.'), subTone: G, v: show(x, x[6]), d: dd.text, tone: dd.tone, spark: spark(q), on: on ? 'true' : 'false', bg: on ? 'var(--wash)' : 'transparent', pick: () => this.setState({ mkt: x[0] }) };
      }),
      kpis: [kp('Last', show(m, m[6]), m[2].split(',')[0]), kp(w[2], d.text, 'from ' + show(m, pts[0]), d.tone), kp('High', show(m, lh[1]), 'in ' + w[2].toLowerCase()), kp('Low', show(m, lh[0]), 'in ' + w[2].toLowerCase()), kp('Status', m[10], m[11], m[9] === 0 ? I2 : m[0] === 'sleep' ? A : m[10] === 'Progressing' || m[0] === 'hr' ? T : I)],
      name: m[1], what: m[2],
      big: show(m, m[6]), dText: d.text, dTone: d.tone,
      wins: Object.keys(WINS).map((id) => Object.assign(chip(id === win), { label: WINS[id][0], pick: () => this.setState({ win: id }) })),
      note: m[9] === 0 ? 'No verdict on this one. What it should do depends on the goal you set with Maya and Rae.' : 'It was ' + show(m, pts[0]) + ' ' + w[1].toLowerCase() + '.',
      line, area: fill(line, 170), fromLabel: w[1],
      chartLabel: m[1] + ', ' + m[2] + ': ' + show(m, pts[0]) + ' ' + w[1].toLowerCase() + ', ' + show(m, m[6]) + ' today',
      tabs: [['prs', 'PR tape · 5 this quarter'], ['read', 'The read · Nora'], ['photos', 'Photos and measurements']].map(([id, label]) => Object.assign(tabv(id === tab), { label, pick: () => this.setState({ tab: id }) })),
      tb: { prs: tab === 'prs', read: tab === 'read', photos: tab === 'photos' },
      ratings: [['Training adherence', 8], ['Nutrition adherence', 7], ['Sleep quality', 6], ['Energy', 7], ['Stress · 10 is calm', 6], ['Hunger control', 8]].map(([k, dflt], i) => {
        const v = rate[i] == null ? dflt : rate[i];
        return { k, v: String(v), w: v * 10 + '%', down: () => this.setState({ rate: Object.assign({}, rate, { [i]: Math.max(1, v - 1) }) }), up: () => this.setState({ rate: Object.assign({}, rate, { [i]: Math.min(10, v + 1) }) }) };
      }),
      open: !sent, sent, send: () => this.setState({ sent: !sent }),
    };`,
});

// ───────────────────────── Team: the coaches are the positions ─────────────────────────
const G_WATCH = 'minmax(0, 1.3fr) 110px 96px 84px 60px';
const COACH = (id, face) => `<section class="p" style="flex: 1 1 340px; min-width: 0; overflow: hidden">
<div style="display: flex; align-items: center; gap: 12px; padding: 14px">
${face}
<div style="flex: 1; min-width: 0">
<div class="l">{{${id}.role}}</div>
<div style="margin-top: 3px; font-size: 20px; font-weight: 600; line-height: 1.2">{{${id}.name}}</div>
<div style="margin-top: 2px; font-size: 13px; color: var(--ink2)">{{${id}.spec}}</div>
</div>
</div>
<div style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-top: 1px solid var(--rule); background: var(--panel2)">
<span style="flex: 1; min-width: 0"><span class="l" style="display: block">Shape Score</span><span style="display: block; margin-top: 4px"><span class="n" style="font-size: 18px; font-weight: 600">{{${id}.score}}</span><span class="n" style="margin-left: 8px; font-size: 12px; color: var(--teal)">{{${id}.up}}</span></span></span>
<svg viewBox="0 0 64 22" width="96" height="30" preserveAspectRatio="none" aria-hidden="true" style="flex: none"><polyline points="{{${id}.spark}}" style="fill: none; stroke: var(--teal); stroke-width: 1.5; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline></svg>
</div>
<div style="display: flex; flex-wrap: wrap; border-top: 1px solid var(--rule); overflow: hidden">
<sc-for list="{{${id}.stats}}" as="s" hint-placeholder-count="6">
<div style="flex: 1 1 104px; min-width: 0; padding: 10px 14px; margin: 0 0 -1px -1px; border-left: 1px solid var(--rule); border-bottom: 1px solid var(--rule)"><div class="l">{{s.k}}</div><div class="n" style="margin-top: 5px; font-size: 14px; font-weight: 600; white-space: nowrap; color: {{s.tone}}">{{s.v}}</div></div>
</sc-for>
</div>
<div class="row" style="padding: 10px 14px"><span class="l" style="flex: none; width: 52px">Next</span><span style="flex: 1; min-width: 0">{{${id}.next}}</span></div>
<div class="row" style="padding: 10px 14px; align-items: flex-start"><span class="l" style="flex: none; width: 52px; padding-top: 3px">Latest</span><span style="flex: 1; min-width: 0; line-height: 1.5; color: var(--ink2)">{{${id}.latest}}</span></div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 14px; border-top: 1px solid var(--rule)">
<button class="c" style="flex: 1 1 96px; justify-content: center; min-height: 44px">Message</button>
<button class="c" onClick="{{${id}.book}}" aria-pressed="{{${id}.on}}" style="flex: 1 1 96px; justify-content: center; min-height: 44px; border-color: {{${id}.bd}}; color: {{${id}.ink}}">Book</button>
${id === 'maya' ? '<a class="c" href="Profile.dc.html" style="flex: 1 1 96px; justify-content: center; min-height: 44px">Her page →</a>' : ''}
</div>
</section>`;

export const myTeam = page({
  title: 'Member: Team',
  css: CSS,
  props: { $preview: { width: 1440, height: 1135 } },
  root: `<div id="top" class="bd" style="${ROOT(1135)}">

${memberHeader('team')}
${TAPE}

<main style="${MAIN}">

<div style="${LEFT}">

${LIVE('Live · your team', [
  [`${B('Maya Okafor')} moved tonight’s squat to 85 kg`, 'Coach change', 'amber', '20 min'],
  [`${B('Maya Okafor')} took on a new client`, 'New client', 'teal', '2 h'],
  [`${B('Rae Lindqvist')} approved two swaps for your snack`, 'Plan', 'ink3', '5 h'],
  [`${B('Rae Lindqvist')} got a 10/10 review`, 'Review', 'ink3', 'Thu'],
  [`A client of ${B('Maya Okafor')} squatted 100 kg. That was you.`, 'Client result', 'teal', 'Mon'],
])}

<section class="p" style="overflow: hidden">
${PH('Coming up')}
${[['Tonight 6:00 pm', 'Lower body: squat day', 'Maya', 'teal'], ['Sun Dec 6', 'Next week’s meals land', 'Rae', 'ink3'], ['Tue 7:30 am', 'Check-in call · 20 minutes', 'Maya', 'ink3'], ['Wed Dec 9', 'Performance plate renews · $140', 'Rae', 'ink3'], ['Fri Dec 18', 'Monthly coaching renews · $180', 'Maya', 'ink3']].map(([when, what, who, tone]) => `<div class="row" style="padding: 9px 14px"><div style="flex: 1; min-width: 0"><div class="n" style="font-size: 12px; color: var(--${tone})">${when}</div><div style="margin-top: 3px">${what}</div></div><span class="l" style="flex: none">${who}</span></div>`).join('\n')}
</section>

</div>

<div style="${MID}">

${KPIS('kpis', 5)}

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 12px">
${COACH('maya', '<img src="/_blob/cb080c4294d7003fe30d4b82c959c7cf" alt="" style="flex: none; width: 56px; height: 56px; border-radius: 50%; object-fit: cover; background: var(--panel2)">')}
${COACH('rae', FACE('RL', 56))}
</div>

<section class="p" style="overflow: hidden">
${PH('Coaches you watch', GO('Watchlist →', 'Watchlist.dc.html'))}
<div class="gt l" style="grid-template-columns: ${G_WATCH}; min-height: 34px"><span>Coach</span><span>Price</span><span>Spots left</span><span>This week</span><span>Rank</span></div>
<sc-for list="{{watch}}" as="c" hint-placeholder-count="2">
<div class="gt" style="grid-template-columns: ${G_WATCH}; min-height: 54px">
<span style="min-width: 0"><span style="display: block; font-weight: 600">{{c.name}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{c.role}}</span></span>
<span class="n" style="font-size: 12.5px">{{c.price}}</span>
<span class="n" style="font-size: 12.5px">{{c.spots}}</span>
<span class="n" style="font-size: 12.5px; color: var(--teal)">{{c.up}}</span>
<span class="n" style="font-size: 13px; font-weight: 600">{{c.rank}}</span>
</div>
</sc-for>
</section>

</div>

<aside style="${RIGHT}">

<section class="p" style="border-color: var(--teal); overflow: hidden">
${PH('Book a session', '<span class="l">Next two weeks</span>')}
<div style="padding: 0 14px 12px">${SEG('whos', 2, 'Which coach')}</div>
<div style="min-height: 220px">
<sc-for list="{{slots}}" as="s" hint-placeholder-count="5">
<button class="bk" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="min-height: 44px; background: {{s.bg}}">
<span style="flex: none; width: 44px; font-weight: 600">{{s.day}}</span>
<span class="n" style="flex: 1; font-size: 13px">{{s.time}}</span>
<span class="l" style="color: {{s.tone}}">{{s.note}}</span>
</button>
</sc-for>
</div>
<div style="padding: 6px 14px 14px; border-top: 1px solid var(--rule)">
${LN('With', '{{bk.who}}')}
${LN('Time', '{{bk.time}}')}
${LN('Confirms', '{{bk.confirms}}')}
<button class="cta" onClick="{{bk.go}}" style="margin-top: 8px; opacity: {{bk.dim}}">{{bk.cta}}</button>
</div>
</section>

<section class="p" style="padding: 14px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">A challenge you joined</h2><span style="margin-left: auto">${GO('All →', 'Challenges.dc.html')}</span></div>
<div style="margin-top: 10px; font-weight: 600">{{ch.title}}</div>
<div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">Run by Maya · {{ch.joined}} people · ends in {{ch.time}}</div>
<div style="margin: 12px 0 6px; display: flex; align-items: baseline; gap: 8px"><span class="n" style="font-size: 13px">{{ch.live}} of {{ch.target}} sessions</span><span class="n" style="margin-left: auto; font-size: 12.5px; color: var(--ink2)">{{ch.w}}</span></div>
${BAR('{{ch.w}}')}
<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">Nine of those sessions are yours. Tonight’s squats count.</p>
</section>

<section class="p" style="padding: 14px">
<h2 class="h">Thinking about a change?</h2>
<p style="margin: 6px 0 12px; font-size: 13px; line-height: 1.5; color: var(--ink2)">Put your coach beside another one, or see who has a spot open this week.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
<a class="c" href="Compare.dc.html" style="flex: 1 1 120px; justify-content: center; min-height: 44px">Compare</a>
<a class="c" href="Leaderboard.dc.html" style="flex: 1 1 120px; justify-content: center; min-height: 44px">Leaderboard</a>
<a class="c" href="Coaches.dc.html" style="flex: 1 1 100%; justify-content: center; min-height: 44px">＋ Add a specialist</a>
</div>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const ranks = board('week', 'score', 'all');
    const who = st.who || 'maya', picked = st.slot || {}, req = st.req || {};
    const card = (id, price, renew, since, mineK, mine, next, latest) => {
      const c = byId(id), rk = ranks.find((x) => x.c.id === id), on = who === id;
      const pm = mv(rk.mv, 0, '', 1);
      return {
        name: c.name, role: c.kind + ' · with you since ' + since, spec: c.role,
        score: fmt(c.score), up: '▲ ' + gain(c, 'week') + ' this week', spark: spark(series(c, 'score')),
        stats: [['Price', price, I], ['Renews', renew, I], ['Replies in', c.reply, I], ['Rank', rk.rank + (rk.mv ? ' · ' + pm.text : ''), I], [mineK, mine, T], ['Since', since, I]].map(([k, v, tn]) => ({ k, v, tone: tn })),
        rank: String(rk.rank), next, latest,
        on: on ? 'true' : 'false', bd: on ? T : R, ink: on ? T : I,
        book: () => this.setState({ who: id }),
      };
    };
    const tc = byId(who), pk = picked[who];
    const ch = CHALLENGES.find((x) => x.id === 'c1');
    return {
      kpis: [kp('Positions', '2', 'Maya and Rae'), kp('Cost', '$320', 'a month, paid to them'), kp('Next renewal', 'Dec 9', 'Rae · $140'), kp('Next session', 'Tue 7:30', 'a call with Maya'), kp('Sessions kept', '96%', '23 of 24', T)],
      maya: card('maya', '$180/mo', 'Dec 18', 'March', 'You kept', '96%', 'Tue 7:30 am · check-in call, 20 minutes', '“Squats come down to 85 kg tonight, and stop two reps short.” · 20 min ago'),
      rae: card('rae', '$140/mo', 'Dec 9', 'June', 'Meal days', '4 of 7', 'Sunday · next week’s meals land', '“Tuesday is your travel day, so both meals pack cold.” · Thursday'),
      whos: ['maya', 'rae'].map((id) => Object.assign(chip(id === who), { label: byId(id).first, pick: () => this.setState({ who: id }) })),
      slots: slotsOf(tc).map((t) => {
        const parts = t.split(' '), on = pk === t, asked = req[who] === t;
        return { t, day: parts[0], time: parts.slice(1).join(' '), note: asked ? 'Asked ✓' : on ? 'Picked ✓' : '20 min', tone: on || asked ? T : G, on: on ? 'true' : 'false', bg: on ? 'var(--wash)' : 'transparent', pick: () => this.setState({ slot: Object.assign({}, picked, { [who]: t }) }) };
      }),
      bk: {
        who: tc.name, time: pk || 'Pick a time above', confirms: (pk && req[who] === pk ? 'asked ✓ · ' : 'usually ') + 'within ' + tc.reply.replace('~', ''),
        cta: !pk ? 'Pick a time' : req[who] === pk ? '✓ Asked for ' + pk : 'Request ' + pk, dim: pk ? '1' : '.5',
        go: () => { if (pk) this.setState({ req: Object.assign({}, req, { [who]: pk }) }); },
        asked: !!req[who],
      },
      ch: { title: ch.title, joined: String(ch.joined), time: ch.time, live: fmt(ch.live), target: fmt(ch.target), w: pct(ch) + '%' },
      watch: ['leo', 'cal'].map((id) => { const c = byId(id); return { name: c.name, role: c.role + ' · ' + c.city, price: '$' + c.price + ' a ' + c.per, spots: left(c) + ' of ' + c.cap, up: '▲ ' + gain(c, 'week') + ' pts', rank: String(ranks.find((x) => x.c.id === id).rank) }; }),
    };`,
});

// ───────────────────────── Score: the portfolio ─────────────────────────
const G_LED = '44px minmax(0, 1fr) 70px 48px';
const G_LB = '36px minmax(0, 1fr) 58px 52px 46px';

export const myScore = page({
  title: 'Member: Score',
  css: CSS,
  props: { $preview: { width: 1440, height: 1140 } },
  root: `<div id="top" class="bd" style="${ROOT(1140)}">

${memberHeader('score')}
${TAPE}

<main style="${MAIN}">

<div style="${LEFT}">

<section class="p" style="overflow: hidden">
${PH('Reward tiers', '<span class="l">Kept once reached</span>')}
<sc-for list="{{ladder}}" as="t" hint-placeholder-count="6">
<div>
<sc-if value="{{t.tier}}" hint-placeholder-val="{{ true }}">
<div class="bk" style="min-height: 60px">
<i aria-hidden="true" style="width: {{t.w}}; background: {{t.wash}}"></i>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; color: {{t.ink}}">{{t.name}}</span><span style="display: block; font-size: 12.5px; line-height: 1.35; color: var(--ink3)">{{t.reward}}</span></span>
<span style="flex: none; text-align: right"><span class="n" style="display: block; font-size: 13px">{{t.at}}</span><span class="l" style="display: block; margin-top: 3px; color: {{t.tone}}">{{t.state}}</span></span>
</div>
</sc-if>
<sc-if value="{{t.mark}}" hint-placeholder-val="{{ false }}">
<div style="display: flex; align-items: center; gap: 10px; min-height: 38px; padding: 0 14px; border-top: 1px solid var(--teal); background: var(--wash)">
<span class="l" style="color: var(--teal)">You</span><span class="n" style="font-weight: 600">2,340</span><span class="n" style="margin-left: auto; font-size: 12px; color: var(--teal)">11% of the way to Peak</span>
</div>
</sc-if>
</div>
</sc-for>
</section>

<section class="p" style="overflow: hidden">
${PH('Where the points came from', '<span class="n" style="font-size: 12.5px; color: var(--ink2)">2,340</span>')}
<sc-for list="{{parts}}" as="b" hint-placeholder-count="10">
<div style="display: flex; align-items: center; gap: 10px; padding: 7px 14px; border-top: 1px solid var(--rule)">
<span style="flex: none; width: 112px; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{b.k}}</span>
<span style="flex: 1; min-width: 0">${BAR('{{b.w}}')}</span>
<span class="n" style="flex: none; width: 42px; text-align: right; font-size: 12.5px">{{b.v}}</span>
<span class="n" style="flex: none; width: 32px; text-align: right; font-size: 11.5px; color: var(--ink3)">{{b.share}}</span>
</div>
</sc-for>
</section>

</div>

<div style="${MID}">

${KPIS('kpis', 6)}

<section class="p" style="padding: 14px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px 16px">
<div style="flex: 1 1 220px; min-width: 0">
<div class="l">Shape Score · updated nightly · {{chartTitle}}</div>
<h1 style="margin: 6px 0 0; font-size: 34px; font-weight: 600; line-height: 1.05"><span class="n">2,340</span></h1>
</div>
<span class="n" style="font-size: 13px; color: var(--teal)">{{chartGain}}</span>
${CHIPS('wins', 3, 'How far back')}
</div>
${CHART(200)}
${VOL(12, '{{fromLabel}}', 'Bars: points gained each step', 'Today')}
</section>

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 12px">

<section class="p" style="flex: 1 1 330px; min-width: 0; overflow: hidden">
${PH('Fills · this week', '<span class="n" style="font-size: 13px; color: var(--teal)">+31</span>')}
<sc-for list="{{ledger}}" as="e" hint-placeholder-count="8">
<div class="gt" style="grid-template-columns: ${G_LED}; min-height: 42px; padding: 0 14px"><span class="l">{{e.day}}</span><span style="min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{e.what}}</span><span class="l">{{e.kind}}</span><span class="n" style="font-size: 13px; text-align: right; color: var(--teal)">{{e.v}}</span></div>
</sc-for>
<div style="padding: 10px 14px; border-top: 1px solid var(--rule)"><button class="c" style="width: 100%; justify-content: center; min-height: 44px">Every entry, since March</button></div>
</section>

<section class="p" style="flex: 1 1 330px; min-width: 0; overflow: hidden">
<div style="padding: 12px 14px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">Leaderboard</h2><span class="l" style="margin-left: auto">Last 7 days</span></div>
<div style="margin-top: 10px">${CHIPS('scopes', 3, 'Whose board')}</div>
</div>
<div class="gt l" style="grid-template-columns: ${G_LB}; min-height: 34px; padding: 0 14px"><span>Rank</span><span>Name</span><span>Tier</span><span>Move</span><span style="text-align: right">Pts</span></div>
<sc-for list="{{standing}}" as="p" hint-placeholder-count="5">
<div class="gt" style="grid-template-columns: ${G_LB}; min-height: 44px; padding: 0 14px; background: {{p.bg}}"><span class="n" style="font-size: 13px; color: var(--ink3)">{{p.rank}}</span><span style="font-weight: {{p.wt}}">{{p.name}}</span><span class="l">{{p.tier}}</span><span class="n" style="font-size: 12px; color: {{p.mvTone}}">{{p.mv}}</span><span class="n" style="font-size: 13px; text-align: right">{{p.v}}</span></div>
</sc-for>
<p style="margin: 0; padding: 10px 14px; border-top: 1px solid var(--rule); font-size: 12.5px; line-height: 1.5; color: var(--ink3)">{{standingNote}}</p>
</section>

</div>

</div>

<aside style="${RIGHT}">

<section class="p" style="border-color: var(--teal); overflow: hidden">
<div style="padding: 16px 14px 12px">
<div class="l" style="color: var(--teal)">This week’s stake · closes Sunday</div>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 8px"><span class="n" style="font-size: 30px; font-weight: 600; line-height: 1">20 pts</span><span style="color: var(--ink2)">on your commitment</span></div>
</div>
<div class="row" style="padding: 10px 14px"><span style="flex: 1">Workouts</span>${DOTS('cWork', 3, '2 of 3 workouts done')}<span class="n" style="width: 48px; text-align: right; font-size: 13px">2 of 3</span></div>
<div class="row" style="padding: 10px 14px"><span style="flex: 1">Habit check-offs</span>${DOTS('cHabit', 5, '2 of 5 habit check-offs done')}<span class="n" style="width: 48px; text-align: right; font-size: 13px">2 of 5</span></div>
<div class="row" style="padding: 10px 14px"><span style="flex: 1">Weekly check-in</span><a href="MyProgress.dc.html" style="color: var(--amber)">Due →</a></div>
<div style="padding: 14px; border-top: 1px solid var(--rule); background: var(--panel2)">
<div class="l">Maya proposed next week</div>
<div style="margin-top: 6px; line-height: 1.5">4 workouts, 5 habit check-offs and the check-in.</div>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 12px">
<span style="flex: 1; color: var(--ink2)">Points on it</span>
<button class="c sq" onClick="{{stake.down}}" aria-label="Fewer points">−</button>
<span class="n" style="flex: none; width: 56px; text-align: center; font-weight: 600">{{stake.v}}</span>
<button class="c sq" onClick="{{stake.up}}" aria-label="More points">＋</button>
</div>
<button class="cta" onClick="{{accept}}" aria-pressed="{{acceptOn}}" style="margin-top: 12px; border: 1px solid var(--teal); background: {{acceptBg}}; color: {{acceptInk}}">{{acceptLabel}}</button>
</div>
</section>

<section class="p" style="padding: 14px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">Momentum</h2><span class="n" style="margin-left: auto; font-size: 13px">72 of 100 <span style="color: var(--teal)">▲ 6</span></span></div>
<div style="position: relative; margin-top: 12px">
${BAR('72%')}
<span aria-hidden="true" style="position: absolute; left: 80%; top: -4px; width: 1px; height: 14px; background: var(--ink2)"></span>
</div>
<div class="l" style="margin-top: 8px; text-align: right; padding-right: 12%">Bonus at 80</div>
<p style="margin: 8px 0 0; font-size: 13px; line-height: 1.5; color: var(--ink2)">At 80 you earn 25 extra points a week, growing to 100. Tonight’s workout and the weekly check-in take you past it.</p>
</section>

<section class="p" style="padding: 12px 14px">
<button class="c" style="width: 100%; justify-content: center; min-height: 44px">How the score works</button>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const WINS = { m1: ['1M', SCORE12.slice(7), 'Four weeks ago', 'four weeks'], m3: ['3M', SCORE12, 'Twelve weeks ago', 'twelve weeks'], all: ['ALL', [0, 180, 420, 690, 960, 1210, 1480, 1730, 1985, 2130, 2262, 2340], 'March', 'since March'] };
    const win = st.win || 'm3', w = WINS[win], pts = w[1];
    const lh = span(pts);
    const line = plot(pts, lh[0], lh[1], 600, 170, 14);
    const TIERS = [['Raw', 0, 'Starting level'], ['Tempo', 750, 'A free Shape cap'], ['Form', 2000, 'A free workout or plan from a coach'], ['Peak', 5000, 'A free month with a coach'], ['Legend', 15000, 'A free year of Shape, and a cap']];
    const PARTS = [['Workouts logged', 1136], ['Meals logged', 520], ['Plan adherence', 260], ['Habits', 189], ['PRs hit', 95], ['Career milestones', 60], ['Community', 40], ['Coach endorsements', 25], ['Radio', 10], ['Referrals', 5]];
    // rank, name, tier, points this week, places moved since last week
    const BOARDS = {
      team: [[['1', 'Jo R. · you', 'Form', 31, 2], ['2', 'Priya S.', 'Tempo', 26, -1], ['3', 'Mia V.', 'Form', 19, -1], ['4', 'Chris B.', 'Raw', 18, 3], ['5', 'Tess W.', 'Tempo', 15, 0]], 'Maya’s team', 'You are first of 38 on Maya’s team this week, up two places. Only first names and an initial show.'],
      follow: [[['1', 'Jo R. · you', 'Form', 31, 1], ['2', 'Kai D.', 'Peak', 11, -1], ['3', 'Alex M.', 'Peak', 6, 0], ['4', 'Theo N.', 'Form', 4, 0]], 'Following', 'The three people you follow, and you.'],
      all: [[['1', 'Ari N.', 'Legend', 64, 0], ['2', 'Lu T.', 'Peak', 58, 1], ['3', 'Dev S.', 'Peak', 55, -1], ['…', '', '', '', 0], ['212', 'Jo R. · you', 'Form', 31, 140]], 'Everyone', 'You are 212th of 4,870 this week. You choose in Settings whether you show here at all.'],
    };
    const scope = st.scope || 'team';
    const pointsOn = st.stake == null ? 25 : st.stake;
    const accepted = !!st.accepted;
    const tier = ([name, at, reward], i) => {
      const here = name === 'Form', got = at <= 2340;
      return { tier: true, mark: false, name, at: fmt(at), reward, state: here ? 'You are here' : got ? '✓ Reached' : fmt(at - 2340) + ' to go', tone: here ? T : got ? I2 : G, ink: got ? I : I2, w: got ? '100%' : name === 'Peak' ? '11%' : '0%', wash: 'var(--wash)' };
    };
    const rows = TIERS.map(tier).reverse();
    rows.splice(2, 0, { tier: false, mark: true });
    const steps = pts.map((v, i) => (i ? v - pts[i - 1] : pts[1] - v));
    return {
      kpis: [kp('Tier', 'Form', '2,660 to Peak'), kp('This week', '▲ 31', '+1.3%', T), kp('3 months', '▲ 355', 'from 1,985', T), kp('Momentum', '72', 'bonus at 80'), kp('Rank', '1 of 38', '▲ 2 places'), kp('Staked', '20 pts', 'closes Sunday')],
      wins: Object.keys(WINS).map((id) => Object.assign(chip(id === win), { label: WINS[id][0], pick: () => this.setState({ win: id }) })),
      chartTitle: w[3], chartGain: '▲ ' + fmt(pts[pts.length - 1] - pts[0]) + ' points', fromLabel: w[2],
      chartLabel: 'Your Shape Score, ' + w[3] + ': from ' + fmt(pts[0]) + ' to ' + fmt(pts[pts.length - 1]),
      line, area: fill(line, 170), vol: vbars(steps),
      ladder: rows,
      parts: PARTS.map(([k, n]) => ({ k, v: fmt(n), share: Math.round((n / 2340) * 100) + '%', w: Math.max(2, Math.round((Math.sqrt(n) / Math.sqrt(1136)) * 100)) + '%' })),
      ledger: LEDGER.map(([day, what, kind, n]) => ({ day, what, kind, v: '+' + n })),
      cWork: dots(3, 2, 2), cHabit: dots(5, 2, -1),
      stake: { v: pointsOn + ' pts', down: () => this.setState({ stake: Math.max(5, pointsOn - 5), accepted: false }), up: () => this.setState({ stake: Math.min(50, pointsOn + 5), accepted: false }) },
      accept: () => this.setState({ accepted: !accepted }), acceptOn: accepted ? 'true' : 'false',
      acceptLabel: accepted ? '✓ Accepted at ' + pointsOn + ' pts' : 'Accept at ' + pointsOn + ' pts', acceptInk: accepted ? T : 'var(--on)', acceptBg: accepted ? 'transparent' : T,
      scopes: Object.keys(BOARDS).map((id) => Object.assign(chip(id === scope), { label: BOARDS[id][1], pick: () => this.setState({ scope: id }) })),
      standing: BOARDS[scope][0].map(([rank, name, tr, v, moved]) => { const pm = mv(moved, 0, '', 1); return { rank, name, tier: tr, v: v === '' ? '' : '+' + v, mv: v === '' ? '' : pm.text, mvTone: pm.tone, wt: /you$/.test(name) ? '600' : '400', bg: /you$/.test(name) ? 'var(--wash)' : 'transparent' }; }),
      standingNote: BOARDS[scope][2],
    };`,
});
