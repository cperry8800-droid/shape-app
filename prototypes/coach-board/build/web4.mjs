// The member's own pages in the full trading treatment (the owner's call): Today, Workouts,
// Nutrition, Progress, Team, Score. The same terminal pieces as the Board and the coach
// dashboard: a ticker of the member's own numbers, one big number with its chart, an order
// ticket with one big button, tables that fill.
// Kept simple on purpose (the owner's second call): each page has one job, one ticket with a
// teal ring, and no number shown twice on a page. What another page owns is a link, not a copy.
// ▲ is teal when a number moved for the member and ▼ coral when it moved against them.
// Two things hold whatever the skin: body weight gets no colour and no verdict, and food is
// only "filled" and "left". The example member is Jo Rivera, "Jo R." on Maya's Clients page.
import { page, WEB_CSS, LIB, pTitle as TITLE, pSection as SEC, P_COLS as COLS, P_WIDE as WIDE, P_SIDE as SIDE, P_HALF as HALF } from './lib.mjs';

const CSS = WEB_CSS + `
input{font:inherit;color:inherit}
input:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.in{display:block;width:100%;box-sizing:border-box;min-height:44px;margin-top:6px;padding:0 12px;border:1px solid var(--rule);border-radius:6px;background:var(--panel2)}
.in::placeholder{color:var(--ink3)}
.sq{flex:none;width:40px;min-height:40px;padding:0;justify-content:center;font-size:17px}
.chip{display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:0 10px;border:1px solid var(--rule);border-radius:6px;white-space:nowrap}
.gt{display:grid;gap:12px;align-items:center;padding:0 20px;min-height:56px;border-top:1px solid var(--rule)}
.bk{position:relative;display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;min-height:48px;padding:0 20px;border:0;border-top:1px solid var(--rule);background:none;text-align:left;overflow:hidden}
button.bk:hover{background:var(--panel2)}
.ln{display:flex;align-items:baseline;gap:12px;padding:8px 0}
.ln>:last-child{margin-left:auto;text-align:right}
.tk{border-color:var(--teal);box-shadow:0 0 0 4px var(--wash)}
.big{font:600 44px/1 'JetBrains Mono',monospace;font-variant-numeric:tabular-nums;letter-spacing:-.02em}`;

const ROOT = (h) => `min-height: ${h}px; box-sizing: border-box; background: var(--bg); color: var(--ink); font-family: 'Saira', system-ui, sans-serif; font-size: 14px; display: flex; flex-direction: column`;
// A member page is a page, not a terminal: one centred column, a title, then named sections
// that read top to bottom. Only Progress and Score lay a list beside a chart, because those
// two are about numbers.
const WRAP = 'width: 100%; max-width: 1200px; box-sizing: border-box; margin: 0 auto; padding-left: 24px; padding-right: 24px';
const MAIN = `flex: 1; ${WRAP}; padding-top: 32px; padding-bottom: 48px; display: flex; flex-direction: column; gap: 44px`;
const LOGO = '<svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true"><path d="M2 1l9 5-9 5z" style="fill: currentColor"></path><path d="M20 8l-8 4.5 8 4.5z" style="fill: var(--teal)"></path></svg>SHAPE';
const ON = ' style="color: var(--ink); box-shadow: inset 0 -2px 0 var(--teal)"';

// The member's header: the six tabs that are drawn, in today's order. The other five the
// member area has today (Library, Habits, Goal, Profile, Settings) sit behind More.
export const memberHeader = (active) => {
  const item = (id, label, href) => `<a class="k" href="${href}"${id === active ? ON : ''}>${label}</a>`;
  return `<header style="border-bottom: 1px solid var(--rule)">
<div style="${WRAP}; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 24px; padding-top: 6px; padding-bottom: 6px">
<a href="MyToday.dc.html" style="display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 600; font-size: 15px; letter-spacing: .34em">
${LOGO}</a>
<span class="l">Member</span>
<nav aria-label="Member" style="display: flex; flex-wrap: wrap">
${item('today', 'Today', 'MyToday.dc.html')}
${item('progress', 'Progress', 'MyProgress.dc.html')}
${item('workouts', 'Workouts', 'MyWorkouts.dc.html')}
${item('nutrition', 'Nutrition', 'MyNutrition.dc.html')}
${item('team', 'Team', 'MyTeam.dc.html')}
${item('score', 'Score', 'MyScore.dc.html')}
<span class="k" title="Library, Habits, Goal, Profile and Settings take the same look. Not drawn in this preview" style="color: var(--ink3); opacity: .6">More</span>
</nav>
<div style="margin-left: auto; display: flex; flex-wrap: wrap; gap: 8px">
<a class="c" href="Main.dc.html" style="min-height: 40px">Find coaches</a>
</div>
</div>
</header>`;
};

// The ticker under the header: five of Jo's numbers and how each moved this week. None has a
// page of its own: each opens the page that owns it.
const TAPE = `<div style="border-bottom: 1px solid var(--rule)">
<div style="${WRAP}; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; padding-top: 8px; padding-bottom: 8px">
<span class="l" style="margin-right: 4px">Your numbers · this week</span>
${[
  ['Score', '2,340', '▲ 31', 'teal', 'MyScore'],
  ['Streak', '23 d', '▲ 1', 'teal', 'MyScore'],
  ['Squat', '110 kg', '▲ 2', 'teal', 'MyProgress'],
  ['Sleep', '7.1 h', '▼ 0.2', 'coral', 'MyProgress'],
  ['Protein', '134 g', '▲ 4', 'teal', 'MyNutrition'],
].map(([k, v, d, tone, to]) => `<a class="chip" href="${to}.dc.html"><span class="n" style="font-size: 12px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase">${k}</span><span class="n" style="font-size: 12px">${v}</span><span class="n" style="font-size: 12px; color: var(--${tone})">${d}</span></a>`).join('\n')}
</div>
</div>`;

const FOOT = `<footer style="border-top: 1px solid var(--rule)">
<div style="${WRAP}; padding-top: 12px; padding-bottom: 12px"><span class="l">Example data · Jo, the plan and the numbers are made up for the mockup</span></div>
</footer>`;

const PH = (title, right = '') => `<div style="display: flex; align-items: baseline; gap: 8px; padding: 16px 20px"><h3 class="h" style="white-space: nowrap">${title}</h3>${right ? `<span style="margin-left: auto">${right}</span>` : ''}</div>`;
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
// Two buttons that share a row: which side of a ticket is showing.
const SEG = (list, n, label) => `<div role="group" aria-label="${label}" style="display: flex; gap: 8px">
<sc-for list="{{${list}}}" as="s" hint-placeholder-count="${n}">
<button class="c" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="flex: 1; justify-content: center; min-height: 44px; font-weight: 600; border-color: {{s.bd}}; color: {{s.ink}}; background: {{s.bg}}">{{s.label}}</button>
</sc-for>
</div>`;
const CHART = (h = 190) => `<svg viewBox="0 0 600 170" preserveAspectRatio="none" role="img" aria-label="{{chartLabel}}" style="display: block; width: 100%; height: ${h}px; margin-top: 16px">
<line x1="0" y1="14" x2="600" y2="14" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="85" x2="600" y2="85" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="156" x2="600" y2="156" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<polygon points="{{area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>`;
// A coach's words, set inside a ticket or a panel.
const SAID = (face, who, when, words, reply) => `<div style="padding: 14px; border-radius: 6px; background: var(--panel2)">
<div style="display: flex; align-items: center; gap: 10px">${FACE(face, 28)}<span style="font-weight: 600">${who}</span><span class="l" style="margin-left: auto">${when}</span></div>
<p style="margin: 10px 0 0; line-height: 1.55">${words}</p>
${reply ? `<button class="c" style="margin-top: 12px; min-height: 40px">${reply}</button>` : ''}
</div>`;
const B = (s) => `<b style="font-weight: 600">${s}</b>`;

// This week's points, entry by entry. Score adds them up by kind.
const LEDGER = [['Thu', 'Meals logged', 'Meals', 2], ['Wed', 'Workout · Upper body: push and pull', 'Workout', 8], ['Wed', 'Habit · eight glasses of water', 'Habit', 3], ['Tue', 'Meals logged', 'Meals', 2], ['Tue', 'Habit · in bed by eleven', 'Habit', 3], ['Mon', 'Workout · Lower body: heavy squat', 'Workout', 8], ['Mon', 'PR · back squat, 100 kg × 3', 'PR', 3], ['Mon', 'Meals logged', 'Meals', 2]];

// What every member page knows about Jo. Pasted after LIB.
const MLIB = `
    const SCORE12 = [1985, 2010, 2046, 2071, 2098, 2130, 2161, 2187, 2226, 2262, 2309, 2340];
    const KEPT12 = [4, 3, 4, 4, 4, 4, 4, 4, 4, 3, 4, 2];
    const LEDGER = ${JSON.stringify(LEDGER)};
    const chip = (on) => ({ on: on ? 'true' : 'false', bd: on ? T : R, ink: on ? T : I, bg: on ? 'var(--wash)' : 'transparent' });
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
    // which way is good (1 up, -1 down, 0 no verdict).
    const MARKETS = [
      ['squat', 'Back squat', 'estimated 1RM', ' kg', 92, 101, 110, 1.2, 0, 1],
      ['dead', 'Deadlift', 'estimated 1RM', ' kg', 112, 127, 135, 1.6, 0, 1],
      ['bench', 'Bench press', 'estimated 1RM', ' kg', 60, 66, 66, 0.7, 0, 1],
      ['ohp', 'Overhead press', 'estimated 1RM', ' kg', 34, 38, 41, 0.8, 0, 1],
      ['sleep', 'Sleep', 'hours a night, weekly average', ' h', 6.6, 6.8, 7.1, 0.3, 1, 1],
      ['hr', 'Resting HR', 'beats a minute', ' bpm', 64, 61, 58, 1.4, 0, -1],
      ['protein', 'Protein', 'grams a day, weekly average', ' g', 108, 121, 134, 5, 0, 1],
      ['weight', 'Weight', 'weekly average', ' kg', 68.9, 68.6, 68.2, 0.4, 1, 0],
    ];
    // Twelve weeks, week by week, where other pages quote the same numbers.
    const FIXED = { squat: [101, 102, 102, 103, 104, 104, 105, 106, 107, 107, 108, 110], protein: [121, 119, 124, 123, 126, 125, 128, 127, 130, 129, 130, 134] };
    const run = (m, win) => { const q = FIXED[m[0]] || walk(m[0], m[5], m[6], m[7], 12); return win === 'all' ? walk(m[0] + 'all', m[4], m[6], m[7], 12) : win === 'd30' ? q.slice(7) : q; };
    const show = (m, v) => v.toFixed(m[8]) + m[3];
    const spark = (vals) => { const lh = span(vals); return plot(vals, lh[0], lh[1], 64, 22, 2); };
`;

// ───────────────────────── Today: what is open, and what is next ─────────────────────────
const G_ORD = 'minmax(0, 1fr) 150px 60px 124px';
const ORD = (name, sub, fill, w, pts, act) => `<div class="gt" style="grid-template-columns: ${G_ORD}; min-height: 68px">
<span style="min-width: 0"><span style="display: block; font-size: 15px; font-weight: 600">${name}</span><span style="display: block; font-size: 12.5px; color: var(--ink3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${sub}</span></span>
<span style="display: flex; align-items: center; gap: 10px"><span class="n" style="font-size: 12.5px; white-space: nowrap">${fill}</span>${FBAR(w)}</span>
<span class="n" style="font-size: 13px; color: var(--teal)">${pts}</span>
${act}
</div>`;

export const myToday = page({
  title: 'Member: Today',
  css: CSS,
  props: { $preview: { width: 1440, height: 1515 } },
  root: `<div id="top" class="bd" style="${ROOT(1515)}">

${memberHeader('today')}
${TAPE}

<main style="${MAIN}">

${TITLE('Friday, December 4', 'Squat day tonight, and your weekly check-in is due.')}

${SEC('Up next', 'in 1 h 55 min', '', `<div class="p tk" style="display: flex; flex-wrap: wrap; align-items: center; gap: 24px 48px; padding: 28px">
<div style="flex: 1 1 340px; min-width: 0">
<div class="l" style="color: var(--teal)">Workout · 6:00 pm</div>
<div style="margin-top: 10px; font-size: 30px; font-weight: 600; line-height: 1.15">Lower body: squat day</div>
<div style="margin-top: 6px; color: var(--ink2)">55 minutes · 5 moves · +8 pts</div>
<a class="cta" href="MyWorkouts.dc.html" style="margin-top: 22px; max-width: 320px">Open tonight’s session</a>
</div>
<div style="flex: 1 1 340px; min-width: 0">
${SAID('MO', 'Maya changed it', '20 min ago', '“Thanks for telling me about the knee. Squats come down from 90 kg to 85 kg tonight, and stop two reps short.”', 'Reply to Maya')}
</div>
</div>`)}

${SEC('Today’s list', '{{openLine}}', '', `<div style="${COLS}">
<div class="p" style="${WIDE}; overflow: hidden">
<div class="l" style="padding: 14px 20px 12px">Open</div>
<sc-if value="{{ord.mealsOpen}}" hint-placeholder-val="{{ true }}">
${ORD('{{ord.mealsName}}', '{{ord.mealsSub}}', '{{ord.mealsFill}}', '{{ord.mealsW}}', '+2 pts', '<button class="c" onClick="{{logNext}}" style="min-height: 44px; justify-content: center; border-color: var(--teal); color: var(--teal)">{{ord.mealsAct}}</button>')}
</sc-if>
${ORD('Workout · squat day', '6:00 pm · 55 minutes · 5 moves', '0 of 1', '0%', '+8 pts', '<a class="c" href="MyWorkouts.dc.html" style="min-height: 44px; justify-content: center">Open →</a>')}
<sc-if value="{{ord.waterOpen}}" hint-placeholder-val="{{ true }}">
${ORD('Water · 2.5 L', 'All day · a glass is 250 ml', '{{ord.waterFill}}', '{{ord.waterW}}', '+3 pts', '<button class="c" onClick="{{add250}}" style="min-height: 44px; justify-content: center">＋ 250 ml</button>')}
</sc-if>
${ORD('In bed by eleven', '11:00 pm · check it off in the app tonight', '0 of 1', '0%', '+3 pts', '<span></span>')}
${ORD('Weekly check-in', 'Two minutes · Maya writes week 6 from it', '<span style="color: var(--amber)">Due today</span>', '0%', '', '<a class="c" href="MyProgress.dc.html" style="min-height: 44px; justify-content: center">Check in →</a>')}
</div>
<div class="p" style="${SIDE}; overflow: hidden">
<div class="l" style="padding: 14px 20px 12px">Done · {{mealsLine}}</div>
<sc-for list="{{filled}}" as="f" hint-placeholder-count="3">
<div style="display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 0 20px; border-top: 1px solid var(--rule)">
<span aria-hidden="true" style="flex: none; color: var(--teal)">✓</span>
<span style="flex: 1; min-width: 0"><span style="display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--ink2)">{{f.name}}</span><span class="n" style="display: block; margin-top: 2px; font-size: 12px; color: var(--ink3)">{{f.meta}}</span></span>
<sc-if value="{{f.undo}}" hint-placeholder-val="{{ true }}">
<button class="c" onClick="{{f.tap}}" aria-label="{{f.aria}}" style="flex: none; min-height: 40px; color: var(--ink2)">Undo</button>
</sc-if>
</div>
</sc-for>
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; padding: 14px 20px; border-top: 1px solid var(--rule)">
<span style="font-weight: 600">{{kcalLine}}</span>
<span style="margin-left: auto">${GO('Nutrition →', 'MyNutrition.dc.html')}</span>
</div>
</div>
</div>`)}

${SEC('Your score', 'What today is worth', GO('Score →', 'MyScore.dc.html'), `<div class="p" style="display: flex; flex-wrap: wrap">
<div style="flex: 1 1 240px; min-width: 0; padding: 24px">
<div class="l">On offer today</div>
<div class="big" style="margin-top: 12px">{{offer}}</div>
<div style="margin-top: 10px; color: var(--ink2)">{{banked}}</div>
</div>
<div style="flex: 3 1 480px; min-width: 0; padding: 24px; border-left: 1px solid var(--rule)">
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px"><span class="l">Shape Score · 12 weeks</span><span class="n" style="margin-left: auto; font-size: 14px">2,340 <span style="color: var(--teal)">▲ 31 this week</span></span></div>
${CHART(110)}
</div>
</div>`)}

</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const logged = Object.assign({ 0: true, 1: true }, st.logged || {});
    const ml = st.ml == null ? 1500 : st.ml;
    const litres = (ml / 1000).toFixed(ml % 500 ? 2 : 1);
    const count = [0, 1, 2, 3].filter((i) => logged[i]).length;
    const eaten = SLOTS.reduce((sum, x, i) => sum + (logged[i] ? x[2][0][1] : 0), 0);
    const toGo = 2150 - eaten;
    const nextI = [0, 1, 2, 3].find((i) => !logged[i]);
    const setLog = (i, on) => this.setState({ logged: Object.assign({}, logged, { [i]: on }) });
    const mealsDone = count === 4, waterDone = ml >= 2500;
    const banked = (mealsDone ? 2 : 0) + (waterDone ? 3 : 0);
    const nx = nextI == null ? null : SLOTS[nextI];
    const lh = span(SCORE12);
    const line = plot(SCORE12, lh[0], lh[1], 600, 170, 14);
    // What is done, newest first. A meal or the water can be undone from here.
    const filled = [];
    if (waterDone) filled.push({ name: 'Water · ' + litres + ' L', meta: 'Just now · +3 pts', undo: true, tap: () => this.setState({ ml: ml - 250 }), aria: 'Undo the last glass of water' });
    [3, 2, 1, 0].forEach((i) => { if (logged[i]) filled.push({ name: SLOTS[i][0] + ' · ' + SLOTS[i][2][0][0], meta: SLOTS[i][1] + ' · ' + fmt(SLOTS[i][2][0][1]) + ' kcal', undo: true, tap: () => setLog(i, false), aria: 'Undo ' + SLOTS[i][0].toLowerCase() }); });
    filled.push({ name: 'Morning check-in', meta: '6:40 am · slept 7 h 20', undo: false, tap: () => {}, aria: '' });
    const nOpen = (mealsDone ? 0 : 1) + (waterDone ? 0 : 1) + 3;
    return {
      offer: '+' + (16 - banked) + ' pts', banked: banked ? '+' + banked + ' banked so far' : 'nothing banked yet',
      line, area: fill(line, 170),
      chartLabel: 'Your Shape Score over twelve weeks, from ' + fmt(SCORE12[0]) + ' to ' + fmt(SCORE12[11]),
      openLine: nOpen + ' open · ' + filled.length + ' done',
      ord: {
        mealsOpen: !mealsDone, mealsName: nx ? 'Meals · ' + nx[0].toLowerCase() + ' next' : '', mealsSub: nx ? nx[1] + ' · ' + nx[2][0][0] + ' · ' + fmt(nx[2][0][1]) + ' kcal' : '',
        mealsFill: count + ' of 4', mealsW: count * 25 + '%', mealsAct: nx ? 'Log ' + nx[0].toLowerCase() : '',
        waterOpen: !waterDone, waterFill: litres + ' of 2.5 L', waterW: Math.min(100, Math.round(ml / 25)) + '%',
      },
      filled,
      logNext: () => { if (nextI != null) setLog(nextI, true); },
      add250: () => this.setState({ ml: Math.min(4000, ml + 250) }),
      mealsLine: count + ' of 4 meals',
      kcalLine: toGo > 0 ? fmt(toGo) + ' kcal left today' : 'Today’s meals are all filled',
    };`,
});

// ───────────────────────── Workouts: tonight, and the program ─────────────────────────
const G_LEG = 'minmax(0, 1fr) 140px 130px 220px';
const WEEK = (id, n) => `<div style="border-top: 1px solid var(--rule)">
<button onClick="{{${id}.toggle}}" aria-expanded="{{${id}.on}}" style="display: flex; align-items: center; gap: 12px; width: 100%; box-sizing: border-box; min-height: 56px; padding: 0 20px; background: none; border: 0; text-align: left">
<span style="font-size: 15px; font-weight: 600">{{${id}.title}}</span>
<span class="l" style="color: {{${id}.tone}}">{{${id}.state}}</span>
<span style="font-size: 12.5px; color: var(--ink3)">{{${id}.range}}</span>
<span class="n" style="margin-left: auto; font-size: 12.5px; color: var(--ink2)">{{${id}.tally}}</span>
<span aria-hidden="true" class="n" style="flex: none; width: 16px; text-align: center; color: var(--ink3)">{{${id}.mark}}</span>
</button>
<sc-if value="{{${id}.open}}" hint-placeholder-val="{{ true }}">
<sc-for list="{{${id}.days}}" as="d" hint-placeholder-count="${n}">
<div style="display: flex; align-items: center; gap: 12px; padding: 10px 20px 10px 32px; border-top: 1px solid var(--rule); background: var(--bg)">
<span aria-hidden="true" class="n" style="flex: none; width: 16px; color: {{d.tone}}">{{d.mark}}</span>
<span class="n" style="flex: none; width: 88px; font-size: 12.5px; color: var(--ink3)">{{d.day}}</span>
<span style="flex: 1; min-width: 0"><span style="font-weight: 600">{{d.name}}</span><span style="margin-left: 10px; font-size: 12.5px; color: var(--ink3)">{{d.meta}}</span></span>
<span class="l" style="color: {{d.tone}}">{{d.status}}</span>
</div>
</sc-for>
</sc-if>
</div>`;

export const myWorkouts = page({
  title: 'Member: Workouts',
  css: CSS,
  props: { $preview: { width: 1440, height: 1644 } },
  root: `<div id="top" class="bd" style="${ROOT(1644)}">

${memberHeader('workouts')}
${TAPE}

<main style="${MAIN}">

${TITLE('Lower-body strength', 'Your program, written by Maya · week 5 of 8')}

${SEC('Tonight', 'in 1 h 55 min', '', `<div class="p tk" style="overflow: hidden">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 20px 48px; padding: 28px 28px 24px">
<div style="flex: 1 1 340px; min-width: 0">
<div class="l" style="color: var(--teal)">6:00 pm · 55 minutes · 5 moves</div>
<div style="margin-top: 10px; font-size: 30px; font-weight: 600; line-height: 1.15">Lower body: squat day</div>
<div style="margin-top: 6px; color: var(--ink2)">+8 pts, and it makes 3 of 3 workouts on your commitment</div>
</div>
<div style="flex: 1 1 340px; min-width: 0">
${SAID('MO', 'Maya changed it', '20 min ago', 'Squats come down from 90 kg to 85 kg, for your knee.', '')}
</div>
</div>
<div class="gt l" style="grid-template-columns: ${G_LEG}; min-height: 38px; padding: 0 28px"><span>Move</span><span>Sets × reps</span><span>Load</span><span>Against last time</span></div>
<sc-for list="{{moves}}" as="x" hint-placeholder-count="5">
<div class="gt" style="grid-template-columns: ${G_LEG}; min-height: 60px; padding: 0 28px">
<span style="min-width: 0"><span style="font-size: 15px; font-weight: 600">{{x.name}}</span><span style="margin-left: 12px; font-size: 12.5px; color: var(--ink2)">{{x.cue}}</span></span>
<span class="n" style="font-size: 13px">{{x.scheme}}</span>
<span class="n" style="font-size: 13px; font-weight: 600">{{x.load}}</span>
<span class="n" style="font-size: 12.5px; color: {{x.tone}}">{{x.d}}</span>
</div>
</sc-for>
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; padding: 16px 28px; border-top: 1px solid var(--rule)"><span style="font-weight: 600">Start it in the app.</span><span style="color: var(--ink2)">Each set fills in here as you log it.</span></div>
</div>`)}

${SEC('The program', '18 of 32 sessions done', '', `<div style="${COLS}">
<div class="p" style="${WIDE}; overflow: hidden">
<div style="display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 20px; color: var(--ink2)"><span style="font-weight: 600">Weeks 1 to 3</span><span class="l" style="color: var(--teal)">Done</span><span class="n" style="margin-left: auto; font-size: 12.5px">12 of 12</span><span style="width: 16px"></span></div>
${WEEK('w4', 4)}
${WEEK('w5', 4)}
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 14px 20px; border-top: 1px solid var(--rule)">
<span style="font-weight: 600; color: var(--ink2)">Week 6</span><span class="l">Locked</span>
<span style="flex: 1 1 260px; font-size: 12.5px; color: var(--ink3)">Unlocks Monday, after your weekly check-in. Weeks 7 and 8 are not written yet.</span>
<a class="c" href="MyProgress.dc.html" style="min-height: 40px">Weekly check-in →</a>
</div>
</div>
<div class="p" style="${SIDE}; padding: 20px">
<div class="l">Sessions kept</div>
<div style="display: flex; align-items: baseline; gap: 12px; margin-top: 10px"><span class="big" style="font-size: 36px">96%</span><span style="color: var(--ink2)">23 of 24, last six weeks</span></div>
<div role="img" aria-label="Sessions kept each week for twelve weeks: four most weeks, three in two of them, and two so far this week" style="display: flex; align-items: flex-end; gap: 5px; height: 96px; margin-top: 20px">
<sc-for list="{{bars}}" as="b" hint-placeholder-count="12">
<span style="flex: 1; height: {{b.h}}; border-radius: 3px 3px 0 0; background: {{b.bg}}"></span>
</sc-for>
</div>
<div class="l" style="display: flex; justify-content: space-between; gap: 8px; margin-top: 8px"><span>12 weeks ago</span><span>This week · 2 of 4</span></div>
</div>
</div>`)}

${SEC('Your own sessions', 'Add your own beside Maya’s program. She sees it.', '', `<div style="display: flex; flex-wrap: wrap; gap: 12px">
<button class="c" style="flex: 1 1 240px; justify-content: center; min-height: 52px">Starter sessions</button>
<button class="c" style="flex: 1 1 240px; justify-content: center; min-height: 52px">Custom session</button>
<button class="c" style="flex: 1 1 240px; justify-content: center; min-height: 52px">Ask Nora to draft a week</button>
</div>`)}

</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const openId = st.week === undefined ? 'w5' : st.week;
    const week = (id, title, state, range, tally, days) => ({
      title, state, range, tally, tone: state === 'Done' ? T : I, open: openId === id, on: openId === id ? 'true' : 'false', mark: openId === id ? '−' : '＋',
      toggle: () => this.setState({ week: openId === id ? null : id }),
      days: days.map(([day, name, meta, status]) => ({ day, name, meta, status, mark: status.charAt(0) === 'D' ? '✓' : '○', tone: status.charAt(0) === 'D' ? T : status === 'Tonight' ? I : G })),
    });
    return {
      moves: [
        ['Back squat', '4 × 5', '85 kg', '▼ 5 kg · your knee', A, 'Stop two reps short.'],
        ['Romanian deadlift', '3 × 8', '70 kg', '—', G, 'Slow on the way down.'],
        ['Split squat', '3 × 10 each', '2 × 14 kg', '▲ 2 kg', T, 'Shorten the stride if the knee talks.'],
        ['Leg curl', '3 × 12', '35 kg', '▲ 2.5 kg', T, ''],
        ['Plank', '3 × 45 s', 'Bodyweight', '▲ 5 s', T, ''],
      ].map(([name, scheme, load, d, tn, cue]) => ({ name, scheme, load, d, tone: tn, cue: cue ? '“' + cue + '”' : '' })),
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

// ───────────────────────── Nutrition: the day's meals, filling ─────────────────────────
const G_MEAL = '96px minmax(0, 1fr) 70px 70px 176px';

export const myNutrition = page({
  title: 'Member: Nutrition',
  css: CSS,
  props: { $preview: { width: 1440, height: 1283 } },
  root: `<div id="top" class="bd" style="${ROOT(1283)}">

${memberHeader('nutrition')}
${TAPE}

<main style="${MAIN}">

${TITLE('Performance plate', 'Your meal plan, written by Rae · $140 a month · renews Dec 9')}

${SEC('{{dayHead}}', '{{mealsLine}}', '<sc-if value="{{notToday}}" hint-placeholder-val="{{ false }}"><button class="c" onClick="{{toToday}}" style="min-height: 40px">Back to today</button></sc-if>', `<div role="group" aria-label="Day of the week" style="display: flex; gap: 8px">
<sc-for list="{{days}}" as="d" hint-placeholder-count="7">
<button onClick="{{d.pick}}" aria-pressed="{{d.on}}" style="flex: 1 1 0; min-width: 0; min-height: 56px; padding: 6px 4px; border: 1px solid {{d.bd}}; border-radius: 6px; background: {{d.bg}}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 7px">
<span style="font-weight: 600; color: {{d.ink}}">{{d.dow}} <span class="n" style="font-weight: 400; color: var(--ink3)">{{d.date}}</span></span>
<span aria-hidden="true" style="display: block; width: 60%; height: 4px; border-radius: 2px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: {{d.h}}; background: var(--teal)"></span></span>
</button>
</sc-for>
</div>
<div style="${COLS}">
<div style="${WIDE}; display: flex; flex-direction: column; gap: 16px">

<div class="p" style="padding: 24px">
<div style="font-size: 28px; font-weight: 600; line-height: 1.15">{{kcalLine}}</div>
<div style="display: flex; flex-wrap: wrap; gap: 16px 28px; margin-top: 20px">
<sc-for list="{{meters}}" as="x" hint-placeholder-count="4">
<div style="flex: 1 1 140px; min-width: 0">
<div style="color: var(--ink2)">{{x.k}}</div>
<div class="n" style="margin: 4px 0 10px; font-size: 13px; white-space: nowrap">{{x.v}}</div>
${BAR('{{x.w}}')}
</div>
</sc-for>
</div>
</div>

<div class="p" style="overflow: hidden">
<div class="gt l" style="grid-template-columns: ${G_MEAL}; min-height: 38px; border-top: 0"><span>Slot</span><span>Meal</span><span>Kcal</span><span>Protein</span><span></span></div>
<sc-for list="{{meals}}" as="m" hint-placeholder-count="4">
<div class="gt" style="grid-template-columns: ${G_MEAL}; min-height: 72px">
<span><span style="display: block; font-weight: 600">{{m.slot}}</span><span class="n" style="display: block; margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{m.time}}</span></span>
<span style="min-width: 0"><span style="display: block; font-size: 15px; font-weight: 600">{{m.title}}</span><span style="display: block; font-size: 12.5px; color: var(--teal)">{{m.note}}</span></span>
<span class="n" style="font-size: 13px">{{m.kcal}}</span>
<span class="n" style="font-size: 13px">{{m.protein}}</span>
<span style="display: flex; justify-content: flex-end; align-items: center; gap: 8px">
<sc-if value="{{m.canLog}}" hint-placeholder-val="{{ true }}">
<button class="c" onClick="{{m.swap}}" aria-label="{{m.swapAria}}" title="Swap for one Rae approved" style="min-height: 44px; width: 44px; padding: 0; justify-content: center">⇄</button>
</sc-if>
<sc-if value="{{m.canLog}}" hint-placeholder-val="{{ true }}">
<button class="c" onClick="{{m.log}}" aria-pressed="{{m.on}}" style="min-height: 44px; min-width: 96px; justify-content: center; color: {{m.ink}}; border-color: {{m.bd}}">{{m.label}}</button>
</sc-if>
<sc-if value="{{m.fixed}}" hint-placeholder-val="{{ false }}">
<span class="l" style="color: {{m.stTone}}">{{m.st}}</span>
</sc-if>
</span>
</div>
</sc-for>
</div>

</div>

<div class="p tk" style="${SIDE}; min-height: 396px; box-sizing: border-box; overflow: hidden">
<div style="padding: 20px 20px 14px">
<div class="l" style="color: var(--teal)">{{tk.kicker}}</div>
<div style="margin-top: 8px; font-size: 22px; font-weight: 600; line-height: 1.2">{{tk.title}}</div>
</div>
<sc-if value="{{tk.open}}" hint-placeholder-val="{{ true }}">
<div>
<sc-for list="{{tk.opts}}" as="o" hint-placeholder-count="3">
<button class="bk" onClick="{{o.pick}}" aria-pressed="{{o.on}}" style="min-height: 60px; background: {{o.bg}}">
<span aria-hidden="true" class="n" style="flex: none; width: 14px; color: var(--teal)">{{o.mark}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{o.title}}</span><span style="display: block; margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{o.tag}}</span></span>
<span class="n" style="flex: none; font-size: 12.5px; color: var(--ink2)">{{o.size}}</span>
</button>
</sc-for>
<div style="padding: 14px 20px 20px; border-top: 1px solid var(--rule)">
<div style="margin-bottom: 12px; color: var(--ink2)">{{tk.after}}</div>
<button class="cta" onClick="{{tk.go}}">{{tk.cta}}</button>
</div>
</div>
</sc-if>
<sc-if value="{{tk.done}}" hint-placeholder-val="{{ false }}">
<div style="padding: 0 20px 20px">
<p style="margin: 0; line-height: 1.5; color: var(--ink2)">+2 points banked. Rae sees the day in full.</p>
<button class="c" onClick="{{tk.undo}}" style="margin-top: 14px; min-height: 44px">Undo the last one</button>
</div>
</sc-if>
<sc-if value="{{tk.away}}" hint-placeholder-val="{{ false }}">
<div style="padding: 0 20px 20px">
<p style="margin: 0; line-height: 1.5; color: var(--ink2)">Logging and swaps open on the day.</p>
<button class="c" onClick="{{toToday}}" style="margin-top: 14px; min-height: 44px">Back to today</button>
</div>
</sc-if>
</div>
</div>`)}

${SEC('From Rae', 'Your nutritionist', '', `<div style="${COLS}">
<div style="${WIDE}">
${SAID('RL', 'Rae Lindqvist', 'Thursday', '“Next week’s meals land on Sunday. Tuesday is your travel day, so both meals that day pack cold and need no kitchen.”', 'Reply to Rae')}
</div>
<div class="p" style="${SIDE}; padding: 20px">
<div class="l">Grocery list</div>
<div style="margin-top: 8px; font-size: 18px; font-weight: 600">31 items</div>
<div style="margin-top: 2px; color: var(--ink2)">Built from this week’s plan</div>
<button class="c" style="margin-top: 14px; min-height: 44px">Open the list</button>
</div>
</div>`)}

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
    return {
      days: DAYS.map(([dow, date], d) => Object.assign(chip(d === day), { dow: d === NOW ? 'Today' : dow, date: String(date), h: Math.round((eatenOn(d, 1) / total(d, 1)) * 100) + '%', pick: () => this.setState({ day: d }) })),
      notToday: day !== NOW, toToday: () => this.setState({ day: NOW }),
      dayHead: day === NOW ? 'Today · Friday, Dec 4' : ['Monday, Nov 30', 'Tuesday, Dec 1', 'Wednesday, Dec 2', 'Thursday, Dec 3', '', 'Saturday, Dec 5', 'Sunday, Dec 6'][day],
      kcalLine: day < NOW ? name + ' was filled in full' : day > NOW ? name + '’s plan: ' + fmt(total(day, 1)) + ' kcal' : toGo > 0 ? fmt(toGo) + ' kcal left today' : 'Today’s meals are all filled',
      mealsLine: count + ' of 4 meals filled',
      meters: METERS.map(([k, j, u]) => ({ k, v: fmt(eaten(j)) + ' of ' + fmt(total(day, j)) + u, w: Math.min(100, Math.round((eaten(j) / total(day, j)) * 100)) + '%' })),
      meals: SLOTS.map((x, s) => {
        const m = dish(day, s), done = day < NOW || (day === NOW && !!logged[s]);
        return {
          slot: x[0], time: x[1], title: m[0], kcal: fmt(m[1]), protein: m[2] + ' g',
          note: day === NOW && swaps[s] ? 'Swapped. Rae approved this one.' : day === NOW && s === 3 ? 'Prepped ✓ just plate it' : '',
          canLog: day === NOW, fixed: day !== NOW,
          st: done ? 'Filled' : 'Planned', stTone: done ? T : G,
          label: done ? '✓ Filled' : 'Log', on: done ? 'true' : 'false', ink: done ? T : I, bd: done ? 'transparent' : R,
          swapAria: 'Swap ' + x[0].toLowerCase() + ' for one Rae approved',
          swap: () => this.setState({ swaps: Object.assign({}, swaps, { [s]: ((swaps[s] || 0) + 1) % 3 }) }),
          log: () => this.setState({ logged: Object.assign({}, logged, { [s]: !logged[s] }) }),
        };
      }),
      tk: {
        open: tkOpen, done: day === NOW && !tkOpen, away: day !== NOW,
        kicker: day !== NOW ? name : tkOpen ? 'Next up · ' + SLOTS[nextS][1] : 'Today',
        title: day < NOW ? name + ' is closed' : day > NOW ? name + ' is not open yet' : tkOpen ? SLOTS[nextS][0] : 'All four meals are filled',
        opts: tkOpen ? SLOTS[nextS][2].map((o, k) => { const on = (swaps[nextS] || 0) === k; return { title: o[0], tag: k === 0 ? 'Rae’s plan' : 'A swap Rae approved', size: fmt(o[1]) + ' kcal', mark: on ? '●' : '○', on: on ? 'true' : 'false', bg: on ? 'var(--wash)' : 'transparent', pick: () => this.setState({ swaps: Object.assign({}, swaps, { [nextS]: k }) }) }; }) : [],
        after: tkOpen ? 'Leaves ' + fmt(toGo - dish(day, nextS)[1]) + ' kcal for today' : '',
        cta: tkOpen ? 'Log ' + SLOTS[nextS][0].toLowerCase() : '',
        go: () => { if (tkOpen) this.setState({ logged: Object.assign({}, logged, { [nextS]: true }) }); },
        undo: () => { if (lastS != null) this.setState({ logged: Object.assign({}, logged, { [lastS]: false }) }); },
      },
    };`,
});

// ───────────────────────── Progress: your own markets ─────────────────────────
const G_PR = '160px minmax(0, 1fr) 180px 120px';
const PRS = [
  ['Monday', 'Back squat', '100 kg × 3', '▲ 2.5 kg'],
  ['Wednesday', 'Barbell row', '52.5 kg × 8', '▲ 2.5 kg'],
  ['3 weeks ago', 'Deadlift', '122.5 kg × 3', '▲ 5 kg'],
  ['5 weeks ago', 'Bench press', '60 kg × 3', '▲ 2.5 kg'],
  ['7 weeks ago', 'Overhead press', '37.5 kg × 3', '▲ 2.5 kg'],
];

export const myProgress = page({
  title: 'Member: Progress',
  css: CSS,
  props: { $preview: { width: 1440, height: 1685 } },
  root: `<div id="top" class="bd" style="${ROOT(1685)}">

${memberHeader('progress')}
${TAPE}

<main style="${MAIN}">

${TITLE('Progress', 'The eight numbers you and your coaches watch, and the week’s check-in.')}

${SEC('Weekly check-in', '{{ciSub}}', '', `<div class="p tk" style="padding: 24px 28px">
<sc-if value="{{open}}" hint-placeholder-val="{{ true }}">
<div>
<div style="display: flex; flex-wrap: wrap; gap: 4px 48px">
<sc-for list="{{ratings}}" as="q" hint-placeholder-count="6">
<div style="flex: 1 1 280px; min-width: 0; display: flex; align-items: center; gap: 10px; padding: 5px 0">
<span style="flex: 1; min-width: 0">{{q.k}}</span>
<button class="c sq" onClick="{{q.down}}" aria-label="Lower {{q.k}}">−</button>
<span class="n" style="flex: none; width: 22px; text-align: center; font-weight: 600">{{q.v}}</span>
<button class="c sq" onClick="{{q.up}}" aria-label="Raise {{q.k}}">＋</button>
</div>
</sc-for>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 16px; margin-top: 16px">
<label style="flex: 1 1 400px; min-width: 0"><span style="color: var(--ink2)">A note for your coaches</span><input class="in" type="text" placeholder="A win, a struggle or a question"></label>
<button class="cta" onClick="{{send}}" style="flex: 0 1 260px; width: auto; min-height: 44px">Send check-in</button>
</div>
</div>
</sc-if>
<sc-if value="{{sent}}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px">
<span aria-hidden="true" style="color: var(--teal)">✓</span>
<span style="flex: 1 1 300px; min-width: 0"><span style="font-weight: 600">Sent to Maya and Rae.</span> <span style="color: var(--ink2)">Week 6 unlocks on Monday, once Maya has read it.</span></span>
<button class="c" onClick="{{send}}" style="min-height: 44px">Change my answers</button>
</div>
</sc-if>
</div>`)}

${SEC('Your numbers', '{{winLabel}}', CHIPS('wins', 3, 'How far back'), `<div style="${COLS}; align-items: stretch">
<div class="p" style="${SIDE}; overflow: hidden">
<sc-for list="{{markets}}" as="x" hint-placeholder-count="8">
<button class="bk" onClick="{{x.pick}}" aria-pressed="{{x.on}}" style="min-height: 58px; border-top-color: {{x.rule}}; background: {{x.bg}}">
<span style="flex: 1; min-width: 0; font-weight: 600">{{x.name}}</span>
<svg viewBox="0 0 64 22" width="64" height="22" aria-hidden="true" style="flex: none"><polyline points="{{x.spark}}" style="fill: none; stroke: {{x.tone}}; stroke-width: 1.5; stroke-linejoin: round"></polyline></svg>
<span style="flex: none; width: 72px; text-align: right"><span class="n" style="display: block; font-size: 13px; font-weight: 600">{{x.v}}</span><span class="n" style="display: block; font-size: 11.5px; color: {{x.tone}}">{{x.d}}</span></span>
</button>
</sc-for>
</div>
<div class="p" style="${WIDE}; padding: 24px; box-sizing: border-box">
<div class="l">{{what}}</div>
<div style="margin-top: 10px; font-size: 20px; font-weight: 600; line-height: 1.2">{{name}}</div>
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; margin-top: 6px"><span class="big">{{big}}</span><span class="n" style="font-size: 14px; color: {{dTone}}">{{dText}}</span></div>
<p style="margin: 10px 0 0; color: var(--ink2)">{{note}}</p>
${CHART(250)}
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>{{fromLabel}}</span><span>Today</span></div>
</div>
</div>`)}

${SEC('Personal records', '5 this quarter', '', `<div class="p" style="overflow: hidden">
${PRS.map(([when, lift, set, d], i) => `<div class="gt" style="grid-template-columns: ${G_PR}; min-height: 52px${i ? '' : '; border-top: 0'}"><span style="color: var(--ink3)">${when}</span><span style="font-weight: 600">${lift}</span><span class="n" style="font-size: 13px">${set}</span><span class="n" style="font-size: 12.5px; color: var(--teal)">${d}</span></div>`).join('\n')}
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 12px 20px; border-top: 1px solid var(--rule)">
<span style="margin-right: auto; color: var(--ink2)">Photos and measurements · private to you and your coaches</span>
<button class="c" style="min-height: 44px">Open</button>
</div>
</div>`)}

</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const WINS = { d30: ['30D', '30 days ago', '30 days'], d90: ['90D', '90 days ago', '90 days'], all: ['ALL', 'Nine months ago', 'Nine months'] };
    const mid = st.mkt || 'squat', win = st.win || 'd90';
    const m = MARKETS.find((x) => x[0] === mid), w = WINS[win];
    const pts = run(m, win), lh = span(pts);
    const line = plot(pts, lh[0], lh[1], 600, 170, 14);
    const d = mv(pts[pts.length - 1] - pts[0], m[8], m[3], m[9]);
    const rate = st.rate || {};
    const sent = !!st.sent;
    return {
      winLabel: 'Pick one to see its chart. Moves are over ' + w[2].toLowerCase() + '.',
      ciSub: sent ? 'Sent today' : 'Due today · two minutes. Maya and Rae read it, and week 6 unlocks from it.',
      markets: MARKETS.map((x) => {
        const q = run(x, win), dd = mv(q[q.length - 1] - q[0], x[8], x[3], x[9]), on = x[0] === mid;
        return { name: x[1], v: show(x, x[6]), d: dd.text, tone: dd.tone, spark: spark(q), on: on ? 'true' : 'false', bg: on ? 'var(--wash)' : 'transparent', rule: x[0] === MARKETS[0][0] ? 'transparent' : R, pick: () => this.setState({ mkt: x[0] }) };
      }),
      name: m[1], what: m[2],
      big: show(m, m[6]), dText: d.text === '—' ? 'level' : d.text + ' in ' + w[2].toLowerCase(), dTone: d.tone,
      wins: Object.keys(WINS).map((id) => Object.assign(chip(id === win), { label: WINS[id][0], pick: () => this.setState({ win: id }) })),
      note: m[9] === 0 ? 'No verdict on this one. What it should do depends on the goal you set with Maya and Rae.' : 'It was ' + show(m, pts[0]) + ' ' + w[1].toLowerCase() + '.',
      line, area: fill(line, 170), fromLabel: w[1],
      chartLabel: m[1] + ', ' + m[2] + ': ' + show(m, pts[0]) + ' ' + w[1].toLowerCase() + ', ' + show(m, m[6]) + ' today',
      ratings: [['Training', 8], ['Nutrition', 7], ['Sleep', 6], ['Energy', 7], ['Calm', 6], ['Hunger control', 8]].map(([k, dflt], i) => {
        const v = rate[i] == null ? dflt : rate[i];
        return { k, v: String(v), down: () => this.setState({ rate: Object.assign({}, rate, { [i]: Math.max(1, v - 1) }) }), up: () => this.setState({ rate: Object.assign({}, rate, { [i]: Math.min(10, v + 1) }) }) };
      }),
      open: !sent, sent, send: () => this.setState({ sent: !sent }),
    };`,
});

// ───────────────────────── Team: your coaches, and booking one ─────────────────────────
const G_UP = '130px minmax(0, 1fr) 60px';
const COACH = (id, face, link) => `<div class="p" style="${HALF}; overflow: hidden">
<div style="display: flex; align-items: center; gap: 14px; padding: 20px">
${face}
<div style="flex: 1; min-width: 0">
<div class="l">{{${id}.role}}</div>
<div style="margin-top: 4px; font-size: 22px; font-weight: 600; line-height: 1.2">{{${id}.name}}</div>
<div style="margin-top: 2px; color: var(--ink2)">{{${id}.spec}}</div>
</div>
${link}
</div>
<div style="display: flex; align-items: center; gap: 12px; padding: 14px 20px; border-top: 1px solid var(--rule); background: var(--panel2)">
<span style="flex: 1; min-width: 0"><span class="l" style="display: block">Shape Score · rank {{${id}.rank}}</span><span style="display: block; margin-top: 6px"><span class="n" style="font-size: 22px; font-weight: 600">{{${id}.score}}</span><span class="n" style="margin-left: 10px; font-size: 12.5px; color: var(--teal)">{{${id}.up}}</span></span></span>
<svg viewBox="0 0 64 22" width="120" height="36" preserveAspectRatio="none" aria-hidden="true" style="flex: none"><polyline points="{{${id}.spark}}" style="fill: none; stroke: var(--teal); stroke-width: 1.5; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline></svg>
</div>
<div style="display: flex; border-top: 1px solid var(--rule); overflow: hidden">
<sc-for list="{{${id}.stats}}" as="s" hint-placeholder-count="3">
<div style="flex: 1 1 0; min-width: 0; padding: 12px 20px; margin-left: -1px; border-left: 1px solid var(--rule)"><div style="font-size: 12.5px; color: var(--ink3)">{{s.k}}</div><div class="n" style="margin-top: 4px; font-size: 14px; font-weight: 600; white-space: nowrap">{{s.v}}</div></div>
</sc-for>
</div>
<p style="margin: 0; padding: 14px 20px; border-top: 1px solid var(--rule); line-height: 1.5; color: var(--ink2)">{{${id}.latest}}</p>
<div style="display: flex; gap: 8px; padding: 0 20px 20px">
<button class="c" style="flex: 1; justify-content: center; min-height: 44px">Message</button>
<button class="c" onClick="{{${id}.book}}" aria-pressed="{{${id}.on}}" style="flex: 1; justify-content: center; min-height: 44px; border-color: {{${id}.bd}}; color: {{${id}.ink}}">Book a session</button>
</div>
</div>`;

export const myTeam = page({
  title: 'Member: Team',
  css: CSS,
  props: { $preview: { width: 1440, height: 1727 } },
  root: `<div id="top" class="bd" style="${ROOT(1727)}">

${memberHeader('team')}
${TAPE}

<main style="${MAIN}">

${TITLE('Your team', 'Maya for training, Rae for food.')}

${SEC('Your coaches', 'What each one is doing for you, and what it costs', '', `<div style="${COLS}">
${COACH('maya', '<img src="/_blob/cb080c4294d7003fe30d4b82c959c7cf" alt="" style="flex: none; width: 60px; height: 60px; border-radius: 50%; object-fit: cover; background: var(--panel2)">', '<a href="Profile.dc.html" style="flex: none; align-self: flex-start; color: var(--teal)">Her page →</a>')}
${COACH('rae', FACE('RL', 60), '')}
</div>`)}

${SEC('Your calendar', 'What is coming up, and a call if you want one', '', `<div style="${COLS}">
<div class="p" style="${HALF}; overflow: hidden">
<div class="l" style="padding: 14px 20px 12px">Coming up</div>
${[['Tonight 6:00 pm', 'Lower body: squat day', 'Maya', 'teal'], ['Sun Dec 6', 'Next week’s meals land', 'Rae', 'ink3'], ['Tue 7:30 am', 'Check-in call · 20 minutes', 'Maya', 'ink3'], ['Wed Dec 9', 'Performance plate renews · $140', 'Rae', 'ink3'], ['Fri Dec 18', 'Monthly coaching renews · $180', 'Maya', 'ink3']].map(([when, what, who, tone]) => `<div class="gt" style="grid-template-columns: ${G_UP}; min-height: 56px"><span class="n" style="font-size: 12.5px; color: var(--${tone})">${when}</span><span>${what}</span><span style="text-align: right; color: var(--ink3)">${who}</span></div>`).join('\n')}
</div>
<div class="p tk" style="${HALF}; overflow: hidden">
<div style="padding: 20px 20px 14px">
<div class="l" style="color: var(--teal)">Book a session · next two weeks</div>
<div style="margin-top: 8px; font-size: 22px; font-weight: 600; line-height: 1.2">{{bk.title}}</div>
<div style="margin-top: 14px">${SEG('whos', 2, 'Which coach')}</div>
</div>
<div style="min-height: 240px">
<sc-for list="{{slots}}" as="s" hint-placeholder-count="5">
<button class="bk" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="background: {{s.bg}}">
<span aria-hidden="true" class="n" style="flex: none; width: 14px; color: var(--teal)">{{s.mark}}</span>
<span style="flex: none; width: 44px; font-weight: 600">{{s.day}}</span>
<span class="n" style="flex: 1; font-size: 13px">{{s.time}}</span>
<span style="font-size: 12.5px; color: {{s.tone}}">{{s.note}}</span>
</button>
</sc-for>
</div>
<div style="padding: 14px 20px 20px; border-top: 1px solid var(--rule)">
<button class="cta" onClick="{{bk.go}}" style="opacity: {{bk.dim}}">{{bk.cta}}</button>
<div style="margin-top: 10px; font-size: 12.5px; color: var(--ink3)">{{bk.note}}</div>
</div>
</div>
</div>`)}

${SEC('Lately', 'What your coaches have been doing', '', `<div style="${COLS}">
<div class="p" style="${WIDE}; overflow: hidden">
${[
  [`${B('Maya')} moved tonight’s squat to 85 kg`, '20 min'],
  [`${B('Maya')} took on a new client`, '2 h'],
  [`${B('Rae')} approved two swaps for your snack`, '5 h'],
  [`${B('Rae')} got a 10/10 review`, 'Thu'],
].map(([a, c], i) => `<div class="row" style="padding: 14px 20px${i ? '' : '; border-top: 0'}"><span style="flex: 1; min-width: 0">${a}</span><span class="n" style="flex: none; font-size: 11.5px; color: var(--ink3)">${c}</span></div>`).join('\n')}
</div>
<div class="p" style="${SIDE}; padding: 20px; display: flex; flex-direction: column; gap: 8px">
<div style="margin-bottom: 4px; font-weight: 600">Thinking about a change?</div>
<a class="c" href="Compare.dc.html" style="min-height: 44px">Compare coaches</a>
<a class="c" href="Watchlist.dc.html" style="min-height: 44px">Your watchlist · 2</a>
<a class="c" href="Coaches.dc.html" style="min-height: 44px">＋ Add a specialist</a>
</div>
</div>`)}

</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const ranks = board('week', 'score', 'all');
    const who = st.who || 'maya', picked = st.slot || {}, req = st.req || {};
    const card = (id, price, renew, since, latest) => {
      const c = byId(id), on = who === id;
      return {
        name: c.name, role: c.kind + ' · with you since ' + since, spec: c.role,
        score: fmt(c.score), up: '▲ ' + gain(c, 'week') + ' this week', rank: String(ranks.find((x) => x.c.id === id).rank), spark: spark(series(c, 'score')),
        stats: [['Price', price], ['Renews', renew], ['Replies in', c.reply]].map(([k, v]) => ({ k, v })),
        latest,
        on: on ? 'true' : 'false', bd: on ? T : R, ink: on ? T : I,
        book: () => this.setState({ who: id }),
      };
    };
    const tc = byId(who), pk = picked[who], asked = !!pk && req[who] === pk;
    const within = 'usually within ' + tc.reply.replace('~', '') + '.';
    return {
      maya: card('maya', '$180/mo', 'Dec 18', 'March', '“Squats come down to 85 kg tonight, and stop two reps short.” · 20 min ago'),
      rae: card('rae', '$140/mo', 'Dec 9', 'June', '“Tuesday is your travel day, so both meals pack cold.” · Thursday'),
      whos: ['maya', 'rae'].map((id) => Object.assign(chip(id === who), { label: byId(id).first, pick: () => this.setState({ who: id }) })),
      slots: slotsOf(tc).map((t) => {
        const parts = t.split(' '), on = pk === t, was = req[who] === t;
        return { t, day: parts[0], time: parts.slice(1).join(' '), note: was ? 'Asked ✓' : '20 min', tone: was ? T : G, mark: on ? '●' : '○', on: on ? 'true' : 'false', bg: on ? 'var(--wash)' : 'transparent', pick: () => this.setState({ slot: Object.assign({}, picked, { [who]: t }) }) };
      }),
      bk: {
        title: 'A call with ' + tc.first,
        cta: !pk ? 'Pick a time' : asked ? '✓ Asked for ' + pk : 'Request ' + pk, dim: pk ? '1' : '.5',
        go: () => { if (pk) this.setState({ req: Object.assign({}, req, { [who]: pk }) }); },
        asked: !!req[who],
        note: (asked ? 'Asked. ' : '') + tc.first + ' confirms it, ' + within,
      },
    };`,
});

// ───────────────────────── Score: the number, where it came from, the commitment ─────────────────────────
const G_LB = '40px minmax(0, 1fr) 64px 56px';

export const myScore = page({
  title: 'Member: Score',
  css: CSS,
  props: { $preview: { width: 1440, height: 1647 } },
  root: `<div id="top" class="bd" style="${ROOT(1647)}">

${memberHeader('score')}
${TAPE}

<main style="${MAIN}">

${TITLE('Shape Score', 'Updated nightly from what you log.', '<button class="c" style="min-height: 44px">How the score works</button>')}

${SEC('Your score', 'You are in the Form tier', CHIPS('wins', 3, 'How far back'), `<div class="p" style="padding: 24px">
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px"><span class="big">2,340</span><span class="n" style="font-size: 14px; color: var(--teal)">{{chartGain}}</span></div>
${CHART(210)}
<div aria-hidden="true" style="display: flex; align-items: flex-end; gap: 4px; height: 36px; margin-top: 8px">
<sc-for list="{{vol}}" as="b" hint-placeholder-count="12">
<span style="flex: 1; height: {{b.h}}; border-radius: 2px 2px 0 0; background: {{b.bg}}"></span>
</sc-for>
</div>
<div class="l" style="display: flex; justify-content: space-between; gap: 8px; margin-top: 8px"><span>{{fromLabel}}</span><span>Bars: points gained each step</span><span>Today</span></div>
<div style="display: flex; flex-wrap: wrap; gap: 20px 48px; margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--rule)">
<div style="flex: 1 1 360px; min-width: 0">
<div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 10px"><span style="font-weight: 600">Next tier · Peak</span><span class="n" style="margin-left: auto; font-size: 13px">2,660 to go</span></div>
${BAR('11%')}
<p style="margin: 10px 0 0; line-height: 1.5; color: var(--ink2)">Peak earns a free month with a coach.</p>
</div>
<div style="flex: 1 1 360px; min-width: 0">
<div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 10px"><span style="font-weight: 600">Momentum</span><span class="n" style="margin-left: auto; font-size: 13px">72 of 100 <span style="color: var(--teal)">▲ 6</span></span></div>
<div style="position: relative">
${BAR('72%')}
<span aria-hidden="true" style="position: absolute; left: 80%; top: -4px; width: 1px; height: 14px; background: var(--ink2)"></span>
</div>
<p style="margin: 10px 0 0; line-height: 1.5; color: var(--ink2)">At 80 you earn 25 extra points a week. Tonight’s workout and the check-in take you past it.</p>
</div>
</div>
</div>`)}

${SEC('Your commitment', 'Keep it and you earn the points on it. Miss it and you lose them.', '', `<div class="p tk" style="display: flex; flex-wrap: wrap; overflow: hidden">
<div style="${HALF}">
<div style="padding: 24px 24px 16px">
<div class="l" style="color: var(--teal)">This week · closes Sunday</div>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 10px"><span class="big" style="font-size: 32px">20 pts</span><span style="color: var(--ink2)">on it</span></div>
</div>
<div class="row" style="padding: 12px 24px"><span style="flex: 1">Workouts</span>${DOTS('cWork', 3, '2 of 3 workouts done')}<span class="n" style="width: 48px; text-align: right; font-size: 13px">2 of 3</span></div>
<div class="row" style="padding: 12px 24px"><span style="flex: 1">Habit check-offs</span>${DOTS('cHabit', 5, '2 of 5 habit check-offs done')}<span class="n" style="width: 48px; text-align: right; font-size: 13px">2 of 5</span></div>
<div class="row" style="padding: 12px 24px"><span style="flex: 1">Weekly check-in</span><a href="MyProgress.dc.html" style="color: var(--amber)">Due →</a></div>
</div>
<div style="${HALF}; align-self: stretch; box-sizing: border-box; padding: 24px; background: var(--panel2)">
<div class="l">Next week · proposed by Maya</div>
<div style="margin-top: 10px; font-size: 18px; font-weight: 600; line-height: 1.3">4 workouts, 5 habit check-offs and the check-in</div>
<div style="margin-top: 4px; color: var(--ink2)">You choose how many points to put on it, from 5 to 50.</div>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 16px">
<span style="flex: 1">{{stake.line}}</span>
<button class="c sq" onClick="{{stake.down}}" aria-label="Fewer points">−</button>
<span class="n" style="flex: none; width: 56px; text-align: center; font-weight: 600">{{stake.v}}</span>
<button class="c sq" onClick="{{stake.up}}" aria-label="More points">＋</button>
</div>
<button class="cta" onClick="{{accept}}" aria-pressed="{{acceptOn}}" style="margin-top: 16px; border: 1px solid var(--teal); background: {{acceptBg}}; color: {{acceptInk}}">{{acceptLabel}}</button>
</div>
</div>`)}

<div style="${COLS}; gap: 44px 32px">

<div style="${HALF}">
${SEC('This week', '+31 so far', '<button class="c" style="min-height: 40px">Every entry</button>', `<div class="p" style="overflow: hidden">
<sc-for list="{{week}}" as="e" hint-placeholder-count="4">
<div style="display: flex; align-items: center; gap: 14px; min-height: 60px; padding: 0 20px; border-top: 1px solid {{e.rule}}">
<span style="flex: 1 1 0; min-width: 0"><span style="display: block; font-weight: 600">{{e.k}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{e.sub}}</span></span>
<span style="flex: 1 1 0; min-width: 0">${BAR('{{e.w}}')}</span>
<span class="n" style="flex: none; width: 40px; text-align: right; font-size: 13px; color: var(--teal)">{{e.v}}</span>
</div>
</sc-for>
</div>`)}
</div>

<div style="${HALF}">
${SEC('Where you stand', 'Last 7 days', CHIPS('scopes', 3, 'Whose board'), `<div class="p" style="overflow: hidden">
<sc-for list="{{standing}}" as="p" hint-placeholder-count="5">
<div class="gt" style="grid-template-columns: ${G_LB}; min-height: 48px; border-top-color: {{p.rule}}; background: {{p.bg}}"><span class="n" style="font-size: 13px; color: var(--ink3)">{{p.rank}}</span><span style="font-weight: {{p.wt}}">{{p.name}}</span><span class="n" style="font-size: 12px; color: {{p.mvTone}}">{{p.mv}}</span><span class="n" style="font-size: 13px; text-align: right">{{p.v}}</span></div>
</sc-for>
</div>`)}
</div>

</div>

</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const WINS = { m1: ['1M', SCORE12.slice(7), 'Four weeks ago', 'in four weeks'], m3: ['3M', SCORE12, 'Twelve weeks ago', 'in twelve weeks'], all: ['ALL', [0, 180, 420, 690, 960, 1210, 1480, 1730, 1985, 2130, 2262, 2340], 'March', 'since March'] };
    const win = st.win || 'm3', w = WINS[win], pts = w[1];
    const lh = span(pts);
    const line = plot(pts, lh[0], lh[1], 600, 170, 14);
    // This week's entries, added up by kind. kind in the ledger, its name here, what one entry is.
    const KINDS = [['Workout', 'Workouts', 'sessions'], ['Meals', 'Meals', 'days logged'], ['Habit', 'Habits', 'check-offs'], ['PR', 'A personal record', '']];
    // rank, name, points this week, places moved since last week
    const BOARDS = {
      team: [[['1', 'Jo R. · you', 31, 2], ['2', 'Priya S.', 26, -1], ['3', 'Mia V.', 19, -1], ['4', 'Chris B.', 18, 3], ['5', 'Tess W.', 15, 0]], 'Maya’s team'],
      follow: [[['1', 'Jo R. · you', 31, 1], ['2', 'Kai D.', 11, -1], ['3', 'Alex M.', 6, 0], ['4', 'Theo N.', 4, 0]], 'Following'],
      all: [[['1', 'Ari N.', 64, 0], ['2', 'Lu T.', 58, 1], ['3', 'Dev S.', 55, -1], ['…', '', '', 0], ['212', 'Jo R. · you', 31, 140]], 'Everyone'],
    };
    const scope = st.scope || 'team';
    const pointsOn = st.stake == null ? 25 : st.stake;
    const accepted = !!st.accepted;
    const steps = pts.map((v, i) => (i ? v - pts[i - 1] : pts[1] - v));
    return {
      wins: Object.keys(WINS).map((id) => Object.assign(chip(id === win), { label: WINS[id][0], pick: () => this.setState({ win: id }) })),
      chartGain: '▲ ' + fmt(pts[pts.length - 1] - pts[0]) + ' ' + w[3], fromLabel: w[2],
      chartLabel: 'Your Shape Score ' + w[3] + ': from ' + fmt(pts[0]) + ' to ' + fmt(pts[pts.length - 1]),
      line, area: fill(line, 170), vol: vbars(steps),
      week: KINDS.map(([kind, label, unit]) => {
        const rows = LEDGER.filter((e) => e[2] === kind), sum = rows.reduce((x, e) => x + e[3], 0);
        return { k: label, sub: unit ? rows.length + ' ' + unit : rows[0][1].replace('PR · ', ''), v: '+' + sum, w: Math.round((sum / 16) * 100) + '%', rule: kind === KINDS[0][0] ? 'transparent' : R };
      }),
      cWork: dots(3, 2, 2), cHabit: dots(5, 2, -1),
      stake: { v: pointsOn + ' pts', line: 'Keep it and earn ' + pointsOn + ' · miss it and lose ' + pointsOn, down: () => this.setState({ stake: Math.max(5, pointsOn - 5), accepted: false }), up: () => this.setState({ stake: Math.min(50, pointsOn + 5), accepted: false }) },
      accept: () => this.setState({ accepted: !accepted }), acceptOn: accepted ? 'true' : 'false',
      acceptLabel: accepted ? '✓ Accepted with ' + pointsOn + ' pts on it' : 'Accept with ' + pointsOn + ' pts on it', acceptInk: accepted ? T : 'var(--on)', acceptBg: accepted ? 'transparent' : T,
      scopes: Object.keys(BOARDS).map((id) => Object.assign(chip(id === scope), { label: BOARDS[id][1], pick: () => this.setState({ scope: id }) })),
      standing: BOARDS[scope][0].map(([rank, name, v, moved], i) => { const pm = mv(moved, 0, '', 1); return { rule: i ? R : 'transparent', rank, name, v: v === '' ? '' : '+' + v, mv: v === '' ? '' : pm.text, mvTone: pm.tone, wt: /you$/.test(name) ? '600' : '400', bg: /you$/.test(name) ? 'var(--wash)' : 'transparent' }; }),
    };`,
});
