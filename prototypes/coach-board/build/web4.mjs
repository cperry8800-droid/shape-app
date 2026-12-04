// The member's own pages in the new look: Today, Workouts, Nutrition, Progress, Team, Score.
// The Board's skin, but calm: the one thing to do comes first, nothing ticks, a member's own
// numbers are never red, and nothing grades food or body weight. Each page mirrors what
// today's page shows. The example member is Jo Rivera, "Jo R." on Maya's Clients page.
import { page, WEB_CSS, LIB } from './lib.mjs';

const ROOT = (h) => `min-height: ${h}px; box-sizing: border-box; background: var(--bg); color: var(--ink); font-family: 'Saira', system-ui, sans-serif; font-size: 14px; display: flex; flex-direction: column`;
const MAIN = 'flex: 1; display: flex; flex-wrap: wrap; align-items: flex-start; align-content: flex-start; gap: 12px; padding: 16px 20px';
const COL = 'flex: 999 1 620px; min-width: 0; display: flex; flex-direction: column; gap: 12px';
const RAIL = 'flex: 1 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 12px';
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
<a class="c" href="MyScore.dc.html" style="min-height: 40px"><span class="l">Score</span><span class="n" style="font-weight: 600">2,340</span></a>
<a class="c" href="Main.dc.html" style="min-height: 40px">Find coaches</a>
</div>
</header>`;
};

const HEAD = (eyebrow, h, sub, right = '') => `<div style="flex: 1 1 100%; min-width: 0; display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px">
<div style="flex: 1 1 420px; min-width: 0">
<div class="l">${eyebrow}</div>
<h1 style="margin: 4px 0 0; font-size: 28px; font-weight: 600; line-height: 1.15">${h}</h1>
${sub ? `<p style="margin: 4px 0 0; color: var(--ink2)">${sub}</p>` : ''}
</div>
${right ? `<div style="display: flex; flex-wrap: wrap; gap: 8px">${right}</div>` : ''}
</div>`;
const FOOT = `<footer style="display: flex; flex-wrap: wrap; align-items: center; padding: 10px 20px; border-top: 1px solid var(--rule)">
<span class="l" style="margin-left: auto">Example data · Jo, the plan and the numbers are made up for the mockup</span>
</footer>`;
const TOP = (title, right = '') => `<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; padding: 14px 16px">
<h2 class="h">${title}</h2>
${right ? `<span style="margin-left: auto">${right}</span>` : ''}
</div>`;
const GO = (label, href) => `<a href="${href}" style="color: var(--teal)">${label}</a>`;
const BAR = (w, tone = 'var(--teal)') => `<span aria-hidden="true" style="display: block; height: 6px; border-radius: 3px; background: var(--rule); overflow: hidden"><span style="display: block; height: 100%; width: ${w}; background: ${tone}"></span></span>`;
const DOTS = (list, n, label) => `<span role="img" aria-label="${label}" style="display: inline-flex; gap: 4px">
<sc-for list="{{${list}}}" as="q" hint-placeholder-count="${n}">
<span style="width: 14px; height: 14px; box-sizing: border-box; border-radius: 3px; background: {{q.bg}}; border: 1px solid {{q.bd}}"></span>
</sc-for>
</span>`;
const FACE = (text, size = 32) => `<span aria-hidden="true" class="n" style="flex: none; width: ${size}px; height: ${size}px; border-radius: 50%; display: grid; place-items: center; background: var(--panel2); border: 1px solid var(--rule); font-size: ${Math.round(size * 0.36)}px; color: var(--ink2)">${text}</span>`;
const STAT = (k, v, sub = '') => `<div style="flex: 1 1 150px; padding: 12px 16px; margin-left: -1px; border-left: 1px solid var(--rule)">
<div class="l">${k}</div>
<div class="n" style="margin-top: 6px; font-size: 20px; font-weight: 600">${v}</div>
${sub ? `<div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">${sub}</div>` : ''}
</div>`;
const CHIPS = (list, n, label) => `<div role="group" aria-label="${label}" style="display: flex; flex-wrap: wrap; gap: 6px">
<sc-for list="{{${list}}}" as="s" hint-placeholder-count="${n}">
<button class="c" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="min-height: 40px; border-color: {{s.bd}}; color: {{s.ink}}; background: {{s.bg}}">{{s.label}}</button>
</sc-for>
</div>`;

// What every member page knows about Jo. Pasted after LIB.
const MLIB = `
    const SCORE12 = [1985, 2010, 2046, 2071, 2098, 2130, 2161, 2187, 2226, 2262, 2309, 2340];
    const chip = (on) => ({ on: on ? 'true' : 'false', bd: on ? T : R, ink: on ? T : I, bg: on ? 'var(--wash)' : 'transparent' });
    // n squares: the first \`done\` are filled, the one at \`now\` is ringed.
    const dots = (n, done, now) => { const out = []; for (let i = 0; i < n; i++) out.push({ bg: i < done ? T : 'transparent', bd: i < done || i === now ? T : 'var(--seat)' }); return out; };
    // slot, time, three options: the first is the plan, the other two are swaps Rae approved. [title, kcal, protein, carbs, fat]
    const SLOTS = [
      ['Breakfast', '7:30 am', [['Greek yogurt, oats and berries', 520, 34, 62, 14], ['Eggs on sourdough with spinach', 510, 32, 48, 20], ['Protein oats with banana', 530, 36, 70, 11]]],
      ['Lunch', '12:30 pm', [['Chicken, rice and greens bowl', 680, 48, 78, 20], ['Turkey and avocado wrap', 660, 44, 64, 24], ['Lentil and feta salad with pita', 670, 38, 82, 20]]],
      ['Snack', '4:30 pm', [['Banana and peanut butter toast', 310, 12, 38, 12], ['Cottage cheese and pineapple', 290, 24, 30, 8], ['Trail mix and an apple', 320, 9, 40, 14]]],
      ['Dinner', '8:00 pm', [['Salmon, potatoes and broccoli', 640, 46, 62, 24], ['Beef stir-fry with noodles', 650, 44, 70, 20], ['Tofu curry with rice', 630, 34, 80, 18]]],
    ];
    const METERS = [['Calories', 1, ''], ['Protein', 2, ' g'], ['Carbs', 3, ' g'], ['Fat', 4, ' g']];
`;

// ───────────────────────── Today ─────────────────────────
export const myToday = page({
  title: 'Member: Today',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 1130 } },
  root: `<div id="top" class="bd" style="${ROOT(1130)}">

${memberHeader('today')}

<main style="${MAIN}">

${HEAD('Fri · Dec 4', 'Welcome back, Jo.', '', `<a class="c" href="MyWorkouts.dc.html" style="min-height: 44px">Log workout</a><a class="c" href="MyTeam.dc.html" style="min-height: 44px">Book session</a>`)}

<div style="${COL}">

<section class="p" style="display: flex; flex-wrap: wrap; gap: 20px 28px; padding: 22px; border-color: var(--teal)">
<div style="flex: 1 1 340px; min-width: 0">
<div class="l" style="color: var(--teal)">Up next · in 2 hours</div>
<h2 style="margin: 8px 0 0; font-size: 32px; font-weight: 600; line-height: 1.1">Lower body: squat day</h2>
<div style="margin-top: 6px; color: var(--ink2)">6:00 pm · 55 minutes · 5 moves · written by Maya</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px">
<a class="cta" href="MyWorkouts.dc.html" style="flex: 0 1 220px; width: auto">Start workout</a>
</div>
</div>
<div style="flex: 1 1 300px; min-width: 0; padding: 14px 16px; border-radius: 8px; background: var(--panel2)">
<div style="display: flex; align-items: center; gap: 10px">
${FACE('MO')}
<span style="font-weight: 600">Maya changed tonight</span>
<span class="l" style="margin-left: auto">20 min ago</span>
</div>
<p style="margin: 10px 0 0; line-height: 1.55">“Thanks for telling me about the knee. Squats come down from 90 kg to 85 kg tonight, and stop two reps short. Tell me how it feels after.”</p>
<button class="c" style="margin-top: 12px; min-height: 40px">Reply to Maya</button>
</div>
</section>

<section class="p" style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; padding: 10px 16px">
<span class="l" style="color: var(--amber)">Weekly check-in · due</span>
<span style="color: var(--ink2)">Two minutes, six ratings. Maya and Rae read it, and Maya writes week 6 from it.</span>
<a class="c" href="MyProgress.dc.html" style="margin-left: auto; min-height: 40px">Check in →</a>
</section>

<section class="p">
${TOP('Today', `<span style="color: var(--ink2)">{{mealsLine}}</span>`)}
<sc-for list="{{rows}}" as="m" hint-placeholder-count="6">
<div>
<sc-if value="{{m.isMeal}}" hint-placeholder-val="{{ true }}">
<div class="row">
<span class="n" style="flex: none; width: 70px; font-size: 12.5px; color: var(--ink3)">{{m.time}}</span>
<span aria-hidden="true" style="flex: none; width: 9px; height: 9px; border-radius: 50%; background: {{m.dot}}"></span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{m.title}}</span><span style="display: block; margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{m.sub}}</span></span>
<button class="c" onClick="{{m.log}}" aria-pressed="{{m.on}}" style="flex: none; min-height: 40px; min-width: 96px; justify-content: center; color: {{m.ink}}; border-color: {{m.bd}}">{{m.label}}</button>
</div>
</sc-if>
<sc-if value="{{m.isNow}}" hint-placeholder-val="{{ false }}">
<div style="display: flex; align-items: center; gap: 12px; padding: 4px 16px">
<span class="n" style="flex: none; width: 70px; font-size: 12.5px; color: var(--teal)">4:05 pm</span>
<span class="l" style="color: var(--teal)">Now</span>
<span aria-hidden="true" style="flex: 1; height: 1px; background: var(--teal)"></span>
</div>
</sc-if>
<sc-if value="{{m.isWork}}" hint-placeholder-val="{{ false }}">
<div class="row">
<span class="n" style="flex: none; width: 70px; font-size: 12.5px; color: var(--ink3)">6:00 pm</span>
<span aria-hidden="true" style="flex: none; width: 9px; height: 9px; box-sizing: border-box; border-radius: 50%; border: 2px solid var(--teal)"></span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">Workout · Lower body: squat day</span><span style="display: block; margin-top: 2px; font-size: 12.5px; color: var(--ink3)">55 minutes · 5 moves · with Maya’s note for your knee</span></span>
<a class="c" href="MyWorkouts.dc.html" style="flex: none; min-height: 40px; min-width: 96px; justify-content: center">See it →</a>
</div>
</sc-if>
</div>
</sc-for>
<div style="padding: 14px 16px; border-top: 1px solid var(--rule)">
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px">
<span style="font-weight: 600">{{kcalLine}}</span>
<a href="MyNutrition.dc.html" style="margin-left: auto; color: var(--teal)">Full meal plan, week and swaps →</a>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px 20px; margin-top: 12px">
<sc-for list="{{meters}}" as="x" hint-placeholder-count="4">
<div style="flex: 1 1 150px; min-width: 0">
<div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 6px"><span class="l">{{x.k}}</span><span class="n" style="margin-left: auto; font-size: 12.5px; color: var(--ink2)">{{x.v}}</span></div>
${BAR('{{x.w}}')}
</div>
</sc-for>
</div>
</div>
</section>

</div>

<aside style="${RAIL}">

<section class="p" style="padding: 14px 16px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">Shape Score</h2><span style="margin-left: auto">${GO('Score →', 'MyScore.dc.html')}</span></div>
<div style="display: flex; align-items: baseline; gap: 12px; margin-top: 10px">
<span class="n" style="font-size: 34px; font-weight: 600; line-height: 1">2,340</span>
<span class="n" style="font-size: 13px; color: var(--teal)">▲ 31 this week</span>
</div>
<div style="margin-top: 4px; color: var(--ink2)">Form · 2,660 to Peak</div>
<svg viewBox="0 0 300 56" preserveAspectRatio="none" role="img" aria-label="Your Shape Score over twelve weeks, rising from 1,985 to 2,340" style="display: block; width: 100%; height: 56px; margin-top: 10px">
<polyline points="{{spark}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<p style="margin: 10px 0 0; font-size: 13px; line-height: 1.5; color: var(--ink2)">Why it moved: two workouts logged, and a squat PR on Monday.</p>
</section>

<section class="p" style="padding: 14px 16px">
<h2 class="h">This week</h2>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 12px"><span style="flex: 1">Workouts</span>${DOTS('wkWork', 4, '2 of 4 workouts done this week')}<span class="n" style="width: 52px; text-align: right; font-size: 13px">2 of 4</span></div>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 10px"><span style="flex: 1">Meal days</span>${DOTS('wkMeals', 7, 'Meals logged on {{mealDays}} of 7 days this week')}<span class="n" style="width: 52px; text-align: right; font-size: 13px">{{mealDays}} of 7</span></div>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 10px"><span style="flex: 1">Streak</span><span class="n" style="font-size: 13px">23 days</span></div>
<p style="margin: 12px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">Maya and Rae see these same numbers.</p>
</section>

<section class="p" style="padding: 14px 16px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">Water</h2><span class="n" style="margin-left: auto; font-size: 13px">{{waterText}}</span></div>
<div style="margin-top: 10px">${DOTS('waterDots', 10, '{{waterText}}')}</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
<button class="c" onClick="{{add250}}" style="flex: 1 1 90px; justify-content: center; min-height: 44px">＋ 250 ml</button>
<button class="c" onClick="{{add500}}" style="flex: 1 1 90px; justify-content: center; min-height: 44px">＋ 500 ml</button>
<button class="c" onClick="{{undo}}" style="flex: none; min-height: 44px">Undo</button>
</div>
<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--rule); color: var(--ink2)">Morning check-in ✓ 6:40 am, in the app</div>
</section>

<section class="p">
${TOP('Your team', GO('Team →', 'MyTeam.dc.html'))}
<div class="row">${FACE('MO')}<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">Maya Okafor</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">Trainer · replied 20 min ago</span></span><button class="c" style="flex: none; min-height: 40px">Message</button></div>
<div class="row">${FACE('RL')}<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">Rae Lindqvist</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">Nutritionist · next week’s meals land Sunday</span></span><button class="c" style="flex: none; min-height: 40px">Message</button></div>
<div class="row"><span style="flex: 1; color: var(--ink2)">Next session</span><span style="font-size: 13px">Tue 7:30 am · call with Maya</span></div>
<div class="row"><span style="flex: 1; color: var(--ink2)">Membership</span><span style="font-size: 13px">Included while you are coached</span></div>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const logged = Object.assign({ 0: true, 1: true }, st.logged || {});
    const meal = (i) => {
      const m = SLOTS[i][2][0], done = !!logged[i];
      return { isMeal: true, isNow: false, isWork: false, time: SLOTS[i][1], title: SLOTS[i][0] + ' · ' + m[0], sub: fmt(m[1]) + ' kcal · ' + m[2] + ' g protein' + (i === 3 ? ' · Prepped ✓ just plate it' : ''),
        dot: done ? T : 'var(--seat)', label: done ? '✓ Logged' : 'Log it', on: done ? 'true' : 'false', ink: done ? T : I, bd: done ? 'transparent' : R,
        log: () => this.setState({ logged: Object.assign({}, logged, { [i]: !done }) }) };
    };
    const blank = { isMeal: false, isNow: false, isWork: false };
    const rows = [meal(0), meal(1), Object.assign({}, blank, { isNow: true }), meal(2), Object.assign({}, blank, { isWork: true }), meal(3)];
    const eaten = (j) => SLOTS.reduce((s, x, i) => s + (logged[i] ? x[2][0][j] : 0), 0);
    const TARGET = [0, 2150, 140, 240, 70];
    const count = [0, 1, 2, 3].filter((i) => logged[i]).length;
    const toGo = TARGET[1] - eaten(1);
    const ml = st.ml == null ? 1500 : st.ml;
    const litres = (ml / 1000).toFixed(ml % 500 ? 2 : 1);
    return {
      rows,
      mealsLine: count + ' of 4 meals logged',
      kcalLine: toGo > 0 ? fmt(toGo) + ' kcal left today' : 'Today’s meals are all logged',
      meters: METERS.map(([k, j, u]) => ({ k, v: fmt(eaten(j)) + ' of ' + fmt(TARGET[j]) + u, w: Math.min(100, Math.round((eaten(j) / TARGET[j]) * 100)) + '%' })),
      spark: plot(SCORE12, SCORE12[0], SCORE12[11], 300, 56, 4),
      wkWork: dots(4, 2, 2),
      wkMeals: dots(7, 4 + (count === 4 ? 1 : 0), 4),
      mealDays: String(4 + (count === 4 ? 1 : 0)),
      waterText: litres + ' of 2.5 L',
      waterDots: dots(10, Math.min(10, Math.floor(ml / 250)), -1),
      add250: () => this.setState({ ml: Math.min(4000, ml + 250) }),
      add500: () => this.setState({ ml: Math.min(4000, ml + 500) }),
      undo: () => this.setState({ ml: Math.max(0, ml - 250) }),
    };`,
});

// ───────────────────────── Workouts ─────────────────────────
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
const HIST = (move, plan, did, pr = '') => `<div class="row"><span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">${move}</span><span class="n" style="display: block; margin-top: 2px; font-size: 12.5px; color: var(--ink3)">Planned ${plan}</span></span><span style="text-align: right"><span class="n" style="display: block; font-size: 13px">${did}</span>${pr ? `<span class="l" style="display: block; margin-top: 2px; color: var(--teal)">▲ ${pr}</span>` : ''}</span></div>`;

export const myWorkouts = page({
  title: 'Member: Workouts',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 1260 } },
  root: `<div id="top" class="bd" style="${ROOT(1260)}">

${memberHeader('workouts')}

<main style="${MAIN}">

${HEAD('Lower-body strength · week 5 of 8', 'Workouts', 'Maya writes it a week at a time. Log sessions in the app, and your sets show up here.')}

<div style="${COL}">

<section class="p">
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; padding: 14px 16px 0">
<span class="l" style="color: var(--teal)">Tonight’s session</span>
<span style="margin-left: auto; color: var(--ink2)">6:00 pm · 55 minutes · 5 moves</span>
</div>
<h2 style="margin: 6px 16px 0; font-size: 24px; font-weight: 600; line-height: 1.2">Lower body: squat day</h2>
<div style="display: flex; align-items: center; gap: 10px; margin: 12px 16px 14px; padding: 10px 12px; border-left: 2px solid var(--teal); background: var(--panel2); border-radius: 0 6px 6px 0">
${FACE('MO', 28)}
<span style="line-height: 1.45">Maya changed this 20 minutes ago: squats come down from 90 kg to 85 kg, for your knee.</span>
</div>
<sc-for list="{{moves}}" as="x" hint-placeholder-count="5">
<div class="row">
<span class="n" style="flex: none; width: 26px; font-size: 12.5px; color: var(--ink3)">{{x.b}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{x.name}}</span><span style="display: block; font-size: 12.5px; color: var(--ink2)">{{x.cue}}</span></span>
<span class="n" style="flex: none; width: 96px; font-size: 13px">{{x.scheme}}</span>
<span class="n" style="flex: none; width: 96px; font-size: 13px; color: {{x.loadTone}}">{{x.load}}</span>
<button class="c" style="flex: none; min-height: 40px">▶ How-to</button>
</div>
</sc-for>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span style="color: var(--ink2)">Start it in the app. Each set lands here as you log it.</span>
<span class="c" style="margin-left: auto; min-height: 36px; color: var(--ink2)">♪ Maya’s lifting playlist</span>
</div>
</section>

<section class="p" style="overflow: hidden">
${TOP('The program, by week', `<span style="color: var(--ink2)">18 of 32 sessions done</span>`)}
<div style="display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 16px; border-top: 1px solid var(--rule); color: var(--ink2)"><span style="font-weight: 600">Weeks 1 to 3</span><span class="l" style="color: var(--teal)">Done</span><span class="n" style="margin-left: auto; font-size: 12.5px">12 of 12</span><span style="width: 16px"></span></div>
${WEEK('w4', 4)}
${WEEK('w5', 4)}
<div style="padding: 12px 16px; border-top: 1px solid var(--rule)">
<div style="display: flex; align-items: center; gap: 12px"><span style="font-weight: 600; color: var(--ink2)">Week 6</span><span class="l">Locked</span><span style="font-size: 12.5px; color: var(--ink3)">Dec 7 to 13</span></div>
<p style="margin: 6px 0 0; font-size: 13px; line-height: 1.5; color: var(--ink3)">Unlocks Monday. Maya fine-tunes it after your weekly check-in.</p>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span style="font-weight: 600; color: var(--ink2)">Weeks 7 and 8</span><span class="l">Not written yet</span>
<span style="font-size: 13px; color: var(--ink3)">Maya writes them from how weeks 5 and 6 go.</span>
<a class="c" href="MyProgress.dc.html" style="margin-left: auto; min-height: 40px">Weekly check-in →</a>
</div>
</section>

</div>

<aside style="${RAIL}">

<section class="p" style="padding: 14px 16px">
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
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>12 weeks ago</span><span>This week, so far</span></div>
<div style="display: flex; margin: 14px -16px -14px; border-top: 1px solid var(--rule)">
<div style="flex: 1; padding: 10px 16px"><div class="l">This week</div><div class="n" style="margin-top: 5px; font-size: 16px; font-weight: 600">2 of 4</div></div>
<div style="flex: 1; padding: 10px 16px; border-left: 1px solid var(--rule)"><div class="l">All time</div><div class="n" style="margin-top: 5px; font-size: 16px; font-weight: 600">142</div></div>
<div style="flex: 1; padding: 10px 16px; border-left: 1px solid var(--rule)"><div class="l">Streak</div><div class="n" style="margin-top: 5px; font-size: 16px; font-weight: 600">23 d</div></div>
</div>
</section>

<section class="p">
${TOP('Last sessions', GO('PR history →', 'MyProgress.dc.html'))}
${HIST('Back squat', '5 × 3 at 97.5 kg', '100 kg × 3', 'PR · Mon')}
${HIST('Romanian deadlift', '3 × 8 at 70 kg', '70 kg × 8')}
${HIST('Barbell row', '4 × 8 at 50 kg', '52.5 kg × 8', 'PR · Wed')}
${HIST('Bench press', '4 × 6 at 55 kg', '55 kg × 6')}
</section>

<section class="p" style="padding: 14px 16px">
<h2 class="h">Add your own</h2>
<p style="margin: 6px 0 12px; font-size: 13px; line-height: 1.5; color: var(--ink2)">Anything you add sits beside Maya’s program. She sees it.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
<button class="c" style="flex: 1 1 130px; justify-content: center; min-height: 44px">Starter sessions</button>
<button class="c" style="flex: 1 1 130px; justify-content: center; min-height: 44px">Custom session</button>
<button class="c" style="flex: 1 1 100%; justify-content: center; min-height: 44px">Ask Nora to draft a week</button>
</div>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const moves = [
      ['A', 'Back squat', '4 × 5', '85 kg', 'Down from 90 kg tonight. Stop two reps short.', true],
      ['B1', 'Romanian deadlift', '3 × 8', '70 kg', 'Slow on the way down.', false],
      ['B2', 'Split squat', '3 × 10 each', '2 × 14 kg', 'Shorten the stride if the knee talks.', false],
      ['C', 'Leg curl', '3 × 12', '35 kg', '', false],
      ['D', 'Plank', '3 × 45 s', 'Bodyweight', '', false],
    ].map(([b, name, scheme, load, cue, changed]) => ({ b, name, scheme, load, cue: cue ? '“' + cue + '”' : '', loadTone: changed ? T : I }));
    const openId = st.week === undefined ? 'w5' : st.week;
    const week = (id, title, state, range, tally, days) => ({
      title, state, range, tally, tone: state === 'Done' ? T : I, open: openId === id, on: openId === id ? 'true' : 'false', mark: openId === id ? '−' : '＋',
      toggle: () => this.setState({ week: openId === id ? null : id }),
      days: days.map(([day, name, meta, status]) => ({ day, name, meta, status, mark: status.charAt(0) === 'D' ? '✓' : '○', tone: status.charAt(0) === 'D' ? T : status === 'Tonight' ? I : G })),
    });
    const KEPT = [4, 3, 4, 4, 4, 4, 4, 4, 4, 3, 4, 2];
    return {
      moves,
      w4: week('w4', 'Week 4', 'Done', 'Nov 23 to 29', '4 of 4', [
        ['Mon Nov 23', 'Lower body: heavy squat', '5 moves · 60 min', 'Done'], ['Wed Nov 25', 'Upper body: push and pull', '6 moves · 50 min', 'Done'],
        ['Fri Nov 27', 'Lower body: squat day', '5 moves · 55 min', 'Done'], ['Sat Nov 28', 'Conditioning: easy bike', '30 min', 'Done'],
      ]),
      w5: week('w5', 'Week 5', 'This week', 'Nov 30 to Dec 6', '2 of 4', [
        ['Mon Nov 30', 'Lower body: heavy squat', '5 moves · 60 min · squat PR, 100 kg × 3', 'Done'], ['Wed Dec 2', 'Upper body: push and pull', '6 moves · 50 min', 'Done'],
        ['Fri Dec 4', 'Lower body: squat day', '5 moves · 55 min', 'Tonight'], ['Sat Dec 5', 'Conditioning: easy bike', '30 min', 'Scheduled'],
      ]),
      bars: KEPT.map((n, i) => ({ h: n * 25 + '%', bg: i === 11 ? T : 'var(--seat)' })),
    };`,
});

// ───────────────────────── Nutrition ─────────────────────────
const GROCERY = [['Greek yogurt', 'Breakfast', 5], ['Oats', 'Breakfast', 5], ['Bananas', 'Breakfast, snack', 4], ['Rice', 'Lunch, dinner', 4], ['Chicken breast', 'Lunch', 3], ['Broccoli', 'Dinner', 3], ['Eggs', 'Breakfast', 3], ['Salmon', 'Dinner', 2]];

export const myNutrition = page({
  title: 'Member: Nutrition',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 1080 } },
  root: `<div id="top" class="bd" style="${ROOT(1080)}">

${memberHeader('nutrition')}

<main style="${MAIN}">

${HEAD('Performance plate · Rae Lindqvist', 'Nutrition', 'Rae writes the week. Swap a meal for one she has approved, and log it on the day.')}

<div style="${COL}">

<section class="p" style="padding: 14px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px">
<h2 class="h">This week</h2>
<span style="color: var(--ink2)">{{dayLine}}</span>
<sc-if value="{{notToday}}" hint-placeholder-val="{{ false }}">
<button class="c" onClick="{{toToday}}" style="margin-left: auto; min-height: 40px">Back to today</button>
</sc-if>
</div>
<div role="group" aria-label="Day of the week" style="display: flex; gap: 8px; margin-top: 12px">
<sc-for list="{{days}}" as="d" hint-placeholder-count="7">
<button onClick="{{d.pick}}" aria-pressed="{{d.on}}" style="flex: 1 1 0; min-width: 0; min-height: 72px; padding: 8px 4px; border: 1px solid {{d.bd}}; border-radius: 6px; background: {{d.bg}}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px">
<span class="l" style="color: {{d.ink}}">{{d.dow}}</span>
<span class="n" style="font-size: 16px; font-weight: 600">{{d.date}}</span>
<span class="n" style="font-size: 11.5px; color: var(--ink3)">{{d.kcal}}</span>
<span aria-hidden="true" style="width: 7px; height: 7px; box-sizing: border-box; border-radius: 50%; background: {{d.dot}}; border: 1px solid {{d.ring}}"></span>
</button>
</sc-for>
</div>
</section>

<section class="p">
<div style="padding: 14px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px">
<span style="font-size: 20px; font-weight: 600">{{kcalLine}}</span>
<span style="margin-left: auto; color: var(--ink2)">{{mealsLine}}</span>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px 20px; margin-top: 14px">
<sc-for list="{{meters}}" as="x" hint-placeholder-count="4">
<div style="flex: 1 1 150px; min-width: 0">
<div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 6px"><span class="l">{{x.k}}</span><span class="n" style="margin-left: auto; font-size: 12.5px; color: var(--ink2)">{{x.v}}</span></div>
${BAR('{{x.w}}')}
</div>
</sc-for>
</div>
</div>
<sc-for list="{{meals}}" as="m" hint-placeholder-count="4">
<div class="row" style="min-height: 86px; box-sizing: border-box">
<span style="flex: none; width: 92px"><span class="l" style="display: block">{{m.slot}}</span><span class="n" style="display: block; margin-top: 3px; font-size: 12.5px; color: var(--ink3)">{{m.time}}</span></span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; font-size: 15px">{{m.title}}</span><span class="n" style="display: block; margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{m.macros}}</span><span style="display: block; font-size: 12.5px; color: var(--teal)">{{m.note}}</span></span>
<sc-if value="{{m.canLog}}" hint-placeholder-val="{{ true }}">
<span style="flex: none; display: flex; gap: 8px">
<button class="c" onClick="{{m.swap}}" style="min-height: 44px">⇄ Swap</button>
<button class="c" onClick="{{m.log}}" aria-pressed="{{m.on}}" style="min-height: 44px; min-width: 104px; justify-content: center; color: {{m.ink}}; border-color: {{m.bd}}">{{m.label}}</button>
</span>
</sc-if>
<sc-if value="{{m.fixed}}" hint-placeholder-val="{{ false }}">
<span class="l" style="flex: none; color: {{m.ink}}">{{m.label}}</span>
</sc-if>
</div>
</sc-for>
</section>

<section class="p" style="overflow: hidden">
${TOP('Grocery list', `<span style="color: var(--ink2)">Built from your plan · 31 items</span>`)}
<div style="display: flex; flex-wrap: wrap; border-top: 1px solid var(--rule)">
${GROCERY.map(([item, used, n]) => `<div style="flex: 1 1 300px; min-width: 0; display: flex; align-items: center; gap: 12px; padding: 9px 16px; margin: 0 0 -1px -1px; border-left: 1px solid var(--rule); border-bottom: 1px solid var(--rule)"><span style="flex: 1; min-width: 0">${item}<span style="margin-left: 8px; font-size: 12.5px; color: var(--ink3)">${used}</span></span><span class="n" style="font-size: 12.5px; color: var(--ink2)">${n}× this week</span></div>`).join('\n')}
</div>
<div style="padding: 10px 16px; border-top: 1px solid var(--rule)"><button class="c" style="min-height: 44px">See the full list</button></div>
</section>

</div>

<aside style="${RAIL}">

<section class="p" style="padding: 14px 16px">
<div style="display: flex; align-items: center; gap: 10px">
${FACE('RL')}
<span style="font-weight: 600">From Rae</span>
<span class="l" style="margin-left: auto">Thursday</span>
</div>
<p style="margin: 10px 0 0; line-height: 1.55">“Next week’s meals land on Sunday. Tuesday is your travel day, so both meals that day pack cold and need no kitchen.”</p>
<button class="c" style="margin-top: 12px; min-height: 40px">Reply to Rae</button>
</section>

<section class="p" style="padding: 14px 16px">
<h2 class="h">Logging</h2>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 12px"><span style="flex: 1">Days this week</span>${DOTS('wkMeals', 7, 'Meals logged on 4 of 7 days this week')}<span class="n" style="width: 52px; text-align: right; font-size: 13px">4 of 7</span></div>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 10px"><span style="flex: 1">Logging streak</span><span class="n" style="font-size: 13px">23 days · best 31</span></div>
</section>

<section class="p">
${TOP('Saved recipes', `<span style="color: var(--ink2)">3</span>`)}
<div class="row"><span aria-hidden="true" style="color: var(--teal)">♡</span><span style="flex: 1; min-width: 0">Chicken, rice and greens bowl</span><span class="n" style="font-size: 12.5px; color: var(--ink3)">680 kcal · 48 g</span></div>
<div class="row"><span aria-hidden="true" style="color: var(--teal)">♡</span><span style="flex: 1; min-width: 0">Protein oats with banana</span><span class="n" style="font-size: 12.5px; color: var(--ink3)">530 kcal · 36 g</span></div>
<div class="row"><span aria-hidden="true" style="color: var(--teal)">♡</span><span style="flex: 1; min-width: 0">Tofu curry with rice</span><span class="n" style="font-size: 12.5px; color: var(--ink3)">630 kcal · 34 g</span></div>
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
    const eaten = (j) => (day < NOW ? total(day, j) : day > NOW ? 0 : SLOTS.reduce((sum, x, s) => sum + (logged[s] ? dish(day, s)[j] : 0), 0));
    const count = day < NOW ? 4 : day > NOW ? 0 : [0, 1, 2, 3].filter((s) => logged[s]).length;
    const toGo = total(day, 1) - eaten(1);
    const name = DAYS[day][0];
    return {
      days: DAYS.map(([dow, date], d) => Object.assign(chip(d === day), { dow: d === NOW ? 'Today' : dow, date: String(date), kcal: fmt(total(d, 1)), dot: d < NOW ? T : 'transparent', ring: d <= NOW ? T : 'transparent', pick: () => this.setState({ day: d }) })),
      notToday: day !== NOW, toToday: () => this.setState({ day: NOW }),
      dayLine: day === NOW ? 'Friday, Dec 4' : 'Viewing ' + name + '. Logging happens on the day.',
      kcalLine: day < NOW ? name + ' was logged in full' : day > NOW ? name + '’s plan: ' + fmt(total(day, 1)) + ' kcal' : toGo > 0 ? fmt(toGo) + ' kcal left today' : 'Today’s meals are all logged',
      mealsLine: count + ' of 4 meals logged',
      meters: METERS.map(([k, j, u]) => ({ k, v: fmt(eaten(j)) + ' of ' + fmt(total(day, j)) + u, w: Math.min(100, Math.round((eaten(j) / total(day, j)) * 100)) + '%' })),
      meals: SLOTS.map((x, s) => {
        const m = dish(day, s), done = day < NOW || (day === NOW && !!logged[s]);
        return {
          slot: x[0], time: x[1], title: m[0], macros: fmt(m[1]) + ' kcal · P ' + m[2] + ' · C ' + m[3] + ' · F ' + m[4],
          note: day === NOW && swaps[s] ? 'Swapped. Rae approved this one.' : day === NOW && s === 3 ? 'Prepped ✓ just plate it' : '',
          canLog: day === NOW, fixed: day !== NOW,
          label: done ? '✓ Logged' : day > NOW ? 'Planned' : 'Log meal', on: done ? 'true' : 'false', ink: done ? T : day > NOW ? G : I, bd: done ? 'transparent' : R,
          swap: () => this.setState({ swaps: Object.assign({}, swaps, { [s]: ((swaps[s] || 0) + 1) % 3 }) }),
          log: () => this.setState({ logged: Object.assign({}, logged, { [s]: !logged[s] }) }),
        };
      }),
      wkMeals: dots(7, 4, 4),
    };`,
});

// ───────────────────────── Progress ─────────────────────────
const ROW2 = (a, b, c, tone = 'var(--ink2)') => `<div class="row"><span style="flex: 1; min-width: 0; font-weight: 600">${a}</span><span class="n" style="font-size: 13px">${b}</span><span class="l" style="flex: none; width: 96px; text-align: right; color: ${tone}">${c}</span></div>`;

export const myProgress = page({
  title: 'Member: Progress',
  css: WEB_CSS + `
input{font:inherit;color:inherit}
input:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.in{display:block;width:100%;box-sizing:border-box;min-height:44px;margin-top:6px;padding:0 12px;border:1px solid var(--rule);border-radius:6px;background:var(--panel2)}
.in::placeholder{color:var(--ink3)}
.sq{flex:none;width:40px;min-height:40px;padding:0;justify-content:center;font-size:17px}`,
  props: { $preview: { width: 1440, height: 1280 } },
  root: `<div id="top" class="bd" style="${ROOT(1280)}">

${memberHeader('progress')}

<main style="${MAIN}">

${HEAD('Earned, not promised', 'Progress', 'Nine months with Maya, six with Rae.')}

<div class="p" style="flex: 1 1 100%; display: flex; flex-wrap: wrap; overflow: hidden">
${STAT('Current streak', '23 days', 'best 31')}
${STAT('Workouts this week', '2 of 4', 'tonight makes 3')}
${STAT('PRs this quarter', '5', 'two this week')}
${STAT('Workouts, all time', '142', 'since March')}
</div>

<div style="${COL}">

<section class="p" style="padding: 14px 16px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">The read · this week</h2><span class="l" style="margin-left: auto">From Nora</span></div>
<p style="margin: 8px 0 0; font-size: 15px; line-height: 1.6">Two sessions kept and a squat PR on Monday. Sleep was under seven hours twice. The knee is the thing to watch, and Maya has already taken tonight’s squats down for it.</p>
</section>

<section class="p" style="padding: 14px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px">
${CHIPS('tabs', 5, 'What to chart')}
<span style="margin-left: auto">${CHIPS('wins', 3, 'How far back')}</span>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px; margin-top: 16px">
<span class="n" style="font-size: 30px; font-weight: 600; line-height: 1">{{big}}</span>
<span style="color: var(--ink2)">{{what}}</span>
</div>
<p style="margin: 6px 0 0; color: var(--ink2)">{{note}}</p>
<svg viewBox="0 0 600 170" preserveAspectRatio="none" role="img" aria-label="{{chartLabel}}" style="display: block; width: 100%; height: 200px; margin-top: 12px">
<line x1="0" y1="14" x2="600" y2="14" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="85" x2="600" y2="85" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="156" x2="600" y2="156" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<polygon points="{{area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>{{fromLabel}}</span><span>Today</span></div>
</section>

<div style="display: flex; flex-wrap: wrap; gap: 12px">
<section class="p" style="flex: 1 1 320px; min-width: 0">
${TOP('Strength · estimated 1RM')}
${ROW2('Back squat', '110 kg', 'Progressing', 'var(--teal)')}
${ROW2('Deadlift', '135 kg', 'Progressing', 'var(--teal)')}
${ROW2('Bench press', '66 kg', 'Holding')}
${ROW2('Overhead press', '41 kg', 'Building')}
</section>
<section class="p" style="flex: 1 1 320px; min-width: 0">
${TOP('PR history · from your logged sets')}
${ROW2('Back squat', '100 kg × 3', 'Monday', 'var(--teal)')}
${ROW2('Barbell row', '52.5 kg × 8', 'Wednesday', 'var(--teal)')}
${ROW2('Deadlift', '125 kg × 2', '3 weeks ago')}
${ROW2('Bench press', '60 kg × 3', '5 weeks ago')}
</section>
</div>

<section class="p" style="padding: 14px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px"><h2 class="h">Photos and measurements · then and today</h2><span class="l" style="margin-left: auto">Private · you and your coaches</span></div>
<div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px">
<div style="flex: 1 1 140px; height: 120px; border: 1px dashed var(--rule); border-radius: 6px; display: grid; place-items: center; color: var(--ink3)">March</div>
<div style="flex: 1 1 140px; height: 120px; border: 1px dashed var(--rule); border-radius: 6px; display: grid; place-items: center; color: var(--ink3)">December</div>
<p style="flex: 2 1 280px; margin: 0; align-self: center; line-height: 1.55; color: var(--ink2)">Front, side and back, with six tape sites. Shape shows them side by side and leaves the reading to you, Maya and Rae. Nothing here is scored.</p>
</div>
</section>

</div>

<aside style="${RAIL}">

<section class="p" style="padding: 14px 16px">
<sc-if value="{{open}}" hint-placeholder-val="{{ true }}">
<div>
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">Weekly check-in</h2><span class="l" style="margin-left: auto; color: var(--amber)">Due</span></div>
<p style="margin: 6px 0 12px; font-size: 13px; line-height: 1.5; color: var(--ink2)">Two minutes. Maya and Rae read it, and week 6 unlocks from it.</p>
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
<button class="cta" onClick="{{send}}" style="margin-top: 16px">Send check-in</button>
</div>
</sc-if>
<sc-if value="{{sent}}" hint-placeholder-val="{{ false }}">
<div>
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">Weekly check-in</h2><span class="l" style="margin-left: auto; color: var(--teal)">✓ Sent</span></div>
<p style="margin: 10px 0 0; line-height: 1.55">Sent to Maya and Rae. Week 6 unlocks on Monday, once Maya has read it.</p>
<button class="c" onClick="{{send}}" style="margin-top: 12px; min-height: 44px">Change my answers</button>
</div>
</sc-if>
</section>

<section class="p">
${TOP('Milestones')}
<div class="row"><span aria-hidden="true" style="color: var(--teal)">✓</span><span style="flex: 1; min-width: 0">100 kg squat</span><span class="l">Monday</span></div>
<div class="row"><span aria-hidden="true" style="color: var(--teal)">✓</span><span style="flex: 1; min-width: 0">100 workouts</span><span class="l">6 weeks ago</span></div>
<div style="padding: 12px 16px; border-top: 1px solid var(--rule)">
<div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 8px"><span class="l">Next up</span><span style="flex: 1">150 workouts</span><span class="n" style="font-size: 12.5px; color: var(--ink2)">142 of 150</span></div>
${BAR('95%')}
</div>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    // label, what it is, unit, nine months ago, today, wobble, decimals
    const TABS = {
      strength: ['Strength', 'back squat, estimated 1RM', ' kg', 92, 110, 2.4, 0],
      sleep: ['Sleep', 'hours a night, weekly average', ' h', 6.6, 7.1, 0.5, 1],
      hr: ['Resting HR', 'beats a minute', ' bpm', 64, 58, 2, 0],
      protein: ['Protein', 'grams a day, weekly average', ' g', 108, 134, 9, 0],
      weight: ['Weight', 'weekly average', ' kg', 68.9, 68.2, 0.5, 1],
    };
    const WINS = { d30: ['30D', 0.82, '30 days ago'], d90: ['90D', 0.5, '90 days ago'], all: ['ALL', 0, 'Nine months ago'] };
    const tab = st.tab || 'strength', win = st.win || 'd90';
    const t = TABS[tab], w = WINS[win];
    const from = t[3] + (t[4] - t[3]) * w[1];
    const r = rng(seed(tab + win));
    const pts = [];
    for (let i = 0; i < 12; i++) pts.push(i === 11 ? t[4] : i === 0 ? from : from + ((t[4] - from) * i) / 11 + (r() - 0.5) * t[5]);
    const lohi = span(pts);
    const line = plot(pts, lohi[0], lohi[1], 600, 170, 14);
    const show = (v) => v.toFixed(t[6]) + t[2];
    const rate = st.rate || {};
    const sent = !!st.sent;
    return {
      tabs: Object.keys(TABS).map((id) => Object.assign(chip(id === tab), { label: TABS[id][0], pick: () => this.setState({ tab: id }) })),
      wins: Object.keys(WINS).map((id) => Object.assign(chip(id === win), { label: WINS[id][0], pick: () => this.setState({ win: id }) })),
      big: show(t[4]), what: t[1],
      note: tab === 'weight' ? 'No verdict on this one. What it should do depends on the goal you set with Maya and Rae.' : 'It was ' + show(from) + ' ' + w[2].toLowerCase() + '.',
      line, area: fill(line, 170), fromLabel: w[2],
      chartLabel: t[0] + ', ' + t[1] + ': ' + show(from) + ' ' + w[2].toLowerCase() + ', ' + show(t[4]) + ' today',
      ratings: [['Training adherence', 8], ['Nutrition adherence', 7], ['Sleep quality', 6], ['Energy', 7], ['Stress · 10 is calm', 6], ['Hunger control', 8]].map(([k, d], i) => {
        const v = rate[i] == null ? d : rate[i];
        return { k, v: String(v), w: v * 10 + '%', down: () => this.setState({ rate: Object.assign({}, rate, { [i]: Math.max(1, v - 1) }) }), up: () => this.setState({ rate: Object.assign({}, rate, { [i]: Math.min(10, v + 1) }) }) };
      }),
      open: !sent, sent, send: () => this.setState({ sent: !sent }),
    };`,
});

// ───────────────────────── Team ─────────────────────────
const COACH = (id, face) => `<section class="p" style="flex: 1 1 440px; min-width: 0">
<div style="display: flex; align-items: center; gap: 14px; padding: 16px">
${face}
<div style="flex: 1; min-width: 0">
<div class="l">{{${id}.role}}</div>
<div style="margin-top: 3px; font-size: 22px; font-weight: 600; line-height: 1.2">{{${id}.name}}</div>
<div style="margin-top: 2px; color: var(--ink2)">{{${id}.spec}}</div>
</div>
</div>
<div style="display: flex; flex-wrap: wrap; border-top: 1px solid var(--rule); overflow: hidden">
<sc-for list="{{${id}.stats}}" as="s" hint-placeholder-count="3">
<div style="flex: 1 1 120px; padding: 10px 16px; margin-left: -1px; border-left: 1px solid var(--rule)"><div class="l">{{s.k}}</div><div class="n" style="margin-top: 5px; font-size: 16px; font-weight: 600">{{s.v}}</div></div>
</sc-for>
</div>
<div class="row"><span class="l" style="flex: none; width: 64px">Plan</span><span style="flex: 1; min-width: 0">{{${id}.plan}}</span><span style="font-size: 12.5px; color: var(--ink3)">{{${id}.renew}}</span></div>
<div class="row"><span class="l" style="flex: none; width: 64px">Next</span><span style="flex: 1; min-width: 0">{{${id}.next}}</span></div>
<div class="row" style="align-items: flex-start"><span class="l" style="flex: none; width: 64px; padding-top: 3px">Latest</span><span style="flex: 1; min-width: 0; line-height: 1.5; color: var(--ink2)">{{${id}.latest}}</span></div>
<sc-if value="{{${id}.picking}}" hint-placeholder-val="{{ false }}">
<div style="padding: 12px 16px; border-top: 1px solid var(--rule); background: var(--panel2)">
<div class="l">Open times in the next two weeks</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px">
<sc-for list="{{${id}.slots}}" as="s" hint-placeholder-count="5">
<button class="c" onClick="{{s.pick}}" style="min-height: 44px">{{s.t}}</button>
</sc-for>
</div>
</div>
</sc-if>
<sc-if value="{{${id}.hasReq}}" hint-placeholder-val="{{ false }}">
<div style="padding: 12px 16px; border-top: 1px solid var(--rule); color: var(--teal)">{{${id}.reqText}}</div>
</sc-if>
<div style="display: flex; flex-wrap: wrap; gap: 8px; padding: 14px 16px; border-top: 1px solid var(--rule)">
<button class="cta" style="flex: 1 1 130px; width: auto; min-height: 44px">Message</button>
<button class="c" onClick="{{${id}.book}}" aria-expanded="{{${id}.on}}" style="flex: 1 1 130px; justify-content: center; min-height: 44px">{{${id}.bookLabel}}</button>
${id === 'maya' ? '<a class="c" href="Profile.dc.html" style="flex: 1 1 130px; justify-content: center; min-height: 44px">Her page →</a>' : ''}
</div>
</section>`;

export const myTeam = page({
  title: 'Member: Team',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 1000 } },
  root: `<div id="top" class="bd" style="${ROOT(1000)}">

${memberHeader('team')}

<main style="${MAIN}">

${HEAD('Your care team · 2 active', 'Your team.', 'You pay each coach directly, at their rates. Membership is included while you are coached on Shape.', `<a class="c" href="Main.dc.html" style="min-height: 44px">Browse coaches</a><a class="c" href="Coaches.dc.html" style="min-height: 44px">＋ Add a specialist</a>`)}

<div style="${COL}">

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 12px">
${COACH('maya', '<img src="/_blob/cb080c4294d7003fe30d4b82c959c7cf" alt="" style="flex: none; width: 64px; height: 64px; border-radius: 50%; object-fit: cover; background: var(--panel2)">')}
${COACH('rae', FACE('RL', 64))}
</div>

<section class="p">
${TOP('Coming up')}
<div class="row"><span class="n" style="flex: none; width: 132px; font-size: 12.5px; color: var(--teal)">Tonight 6:00 pm</span><span style="flex: 1; min-width: 0">Lower body: squat day</span><span style="font-size: 12.5px; color: var(--ink3)">Maya’s program</span></div>
<div class="row"><span class="n" style="flex: none; width: 132px; font-size: 12.5px; color: var(--ink3)">Sun Dec 6</span><span style="flex: 1; min-width: 0">Next week’s meals land</span><span style="font-size: 12.5px; color: var(--ink3)">From Rae</span></div>
<div class="row"><span class="n" style="flex: none; width: 132px; font-size: 12.5px; color: var(--ink3)">Tue 7:30 am</span><span style="flex: 1; min-width: 0">Check-in call · 20 minutes</span><span style="font-size: 12.5px; color: var(--ink3)">With Maya</span></div>
<div class="row"><span class="n" style="flex: none; width: 132px; font-size: 12.5px; color: var(--ink3)">Fri Dec 18</span><span style="flex: 1; min-width: 0">Monthly coaching renews · $180</span><span style="font-size: 12.5px; color: var(--ink3)">Maya</span></div>
</section>

</div>

<aside style="${RAIL}">

<section class="p" style="padding: 14px 16px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">A challenge you joined</h2><span style="margin-left: auto">${GO('Challenges →', 'Challenges.dc.html')}</span></div>
<div style="margin-top: 10px; font-weight: 600">{{ch.title}}</div>
<div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">Run by Maya · {{ch.joined}} people · ends in {{ch.time}}</div>
<div style="margin: 12px 0 6px; display: flex; align-items: baseline; gap: 8px"><span class="n" style="font-size: 13px">{{ch.live}} of {{ch.target}} sessions</span><span class="n" style="margin-left: auto; font-size: 12.5px; color: var(--ink2)">{{ch.w}}</span></div>
${BAR('{{ch.w}}')}
<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">Nine of those sessions are yours. Tonight’s squats count.</p>
</section>

<section class="p">
${TOP('Coaches you watch', GO('Watchlist →', 'Watchlist.dc.html'))}
<sc-for list="{{watch}}" as="c" hint-placeholder-count="2">
<div class="row"><span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{c.name}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{c.role}}</span></span><span class="n" style="font-size: 12.5px; color: var(--ink2)">{{c.spots}}</span></div>
</sc-for>
</section>

<section class="p" style="padding: 14px 16px">
<h2 class="h">Thinking about a change?</h2>
<p style="margin: 6px 0 12px; font-size: 13px; line-height: 1.5; color: var(--ink2)">Put your coach beside another one, or see who has a spot open this week.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
<a class="c" href="Compare.dc.html" style="flex: 1 1 120px; justify-content: center; min-height: 44px">Compare</a>
<a class="c" href="Leaderboard.dc.html" style="flex: 1 1 120px; justify-content: center; min-height: 44px">Leaderboard</a>
</div>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const ranks = board('week', 'score', 'all');
    const req = st.req || {};
    const card = (id, since, mineK, mine, plan, renew, next, latest) => {
      const c = byId(id), picking = st.pick === id;
      return {
        name: c.name, role: c.kind + ' · with you since ' + since, spec: c.role,
        stats: [['Replies in', c.reply], ['Rank this week', String(ranks.find((x) => x.c.id === id).rank)], [mineK, mine]].map(([k, v]) => ({ k, v })),
        plan, renew, next, latest,
        picking, on: picking ? 'true' : 'false',
        slots: slotsOf(c).map((t) => ({ t, pick: () => this.setState({ req: Object.assign({}, req, { [id]: t }), pick: null }) })),
        book: () => this.setState({ pick: picking ? null : id }),
        bookLabel: picking ? 'Close' : req[id] ? 'Pick another time' : 'Book a session',
        hasReq: !!req[id] && !picking,
        reqText: req[id] ? '✓ You asked for ' + req[id] + '. ' + c.first + ' confirms it, usually within ' + c.reply.replace('~', '') + '.' : '',
      };
    };
    const ch = CHALLENGES.find((x) => x.id === 'c1');
    return {
      maya: card('maya', 'March', 'Sessions you kept', '96%', 'Monthly coaching · $180 a month', 'Renews Dec 18', 'Tue 7:30 am · check-in call, 20 minutes', '“Squats come down to 85 kg tonight, and stop two reps short.” · 20 min ago'),
      rae: card('rae', 'June', 'Meal days logged', '4 of 7', 'Performance plate · $140 a month', 'Renews Dec 9', 'Sunday · next week’s meals land', '“Tuesday is your travel day, so both meals pack cold.” · Thursday'),
      ch: { title: ch.title, joined: String(ch.joined), time: ch.time, live: fmt(ch.live), target: fmt(ch.target), w: pct(ch) + '%' },
      watch: ['leo', 'cal'].map((id) => { const c = byId(id); return { name: c.name, role: c.role + ' · ' + c.city, spots: left(c) + ' spots left' }; }),
    };`,
});

// ───────────────────────── Score ─────────────────────────
export const myScore = page({
  title: 'Member: Score',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 1180 } },
  root: `<div id="top" class="bd" style="${ROOT(1180)}">

${memberHeader('score')}

<main style="${MAIN}">

${HEAD('Shape Score · updated nightly', '<span class="n">2,340</span>', 'You are in Form. 2,660 points to Peak. A tier, once reached, is yours to keep.', `<button class="c" style="min-height: 44px">How it works</button>`)}

<div style="${COL}">

<section class="p" style="padding: 14px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px">
<h2 class="h">{{chartTitle}}</h2>
<span class="n" style="font-size: 13px; color: var(--teal)">{{chartGain}}</span>
<span style="margin-left: auto">${CHIPS('wins', 3, 'How far back')}</span>
</div>
<svg viewBox="0 0 600 170" preserveAspectRatio="none" role="img" aria-label="{{chartLabel}}" style="display: block; width: 100%; height: 200px; margin-top: 12px">
<line x1="0" y1="14" x2="600" y2="14" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="85" x2="600" y2="85" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="156" x2="600" y2="156" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<polygon points="{{area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>{{fromLabel}}</span><span>Today</span></div>
</section>

<section class="p" style="overflow: hidden">
${TOP('Reward tiers', `<span style="color: var(--ink2)">11% of the way from Form to Peak</span>`)}
<div style="display: flex; flex-wrap: wrap; border-top: 1px solid var(--rule)">
<sc-for list="{{ladder}}" as="t" hint-placeholder-count="5">
<div style="flex: 1 1 170px; min-width: 0; padding: 12px 16px; margin-left: -1px; border-left: 1px solid var(--rule); background: {{t.bg}}">
<div class="l" style="color: {{t.tone}}">{{t.state}}</div>
<div style="margin-top: 6px; font-size: 18px; font-weight: 600; color: {{t.ink}}">{{t.name}}</div>
<div class="n" style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{t.at}}</div>
<div style="margin-top: 8px; font-size: 12.5px; line-height: 1.45; color: var(--ink2)">{{t.reward}}</div>
</div>
</sc-for>
</div>
</section>

<div style="display: flex; flex-wrap: wrap; gap: 12px">

<section class="p" style="flex: 1 1 340px; min-width: 0">
${TOP('Where the points came from', `<span class="n" style="font-size: 12.5px; color: var(--ink2)">2,340</span>`)}
<sc-for list="{{parts}}" as="b" hint-placeholder-count="10">
<div style="display: flex; align-items: center; gap: 12px; padding: 8px 16px; border-top: 1px solid var(--rule)">
<span style="flex: none; width: 150px">{{b.k}}</span>
<span style="flex: 1; min-width: 0">${BAR('{{b.w}}')}</span>
<span class="n" style="flex: none; width: 48px; text-align: right; font-size: 13px">{{b.v}}</span>
</div>
</sc-for>
</section>

<section class="p" style="flex: 1 1 340px; min-width: 0">
${TOP('This week', `<span class="n" style="font-size: 13px; color: var(--teal)">+31</span>`)}
<sc-for list="{{ledger}}" as="e" hint-placeholder-count="8">
<div class="row" style="padding-top: 8px; padding-bottom: 8px"><span class="l" style="flex: none; width: 36px">{{e.day}}</span><span style="flex: 1; min-width: 0">{{e.what}}</span><span class="n" style="font-size: 13px; color: var(--teal)">{{e.v}}</span></div>
</sc-for>
<div style="padding: 10px 16px; border-top: 1px solid var(--rule)"><button class="c" style="width: 100%; justify-content: center; min-height: 44px">Every entry, since March</button></div>
</section>

</div>

</div>

<aside style="${RAIL}">

<section class="p" style="padding: 14px 16px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">Momentum</h2><span class="n" style="margin-left: auto; font-size: 13px">72 of 100</span></div>
<div style="position: relative; margin-top: 12px">
${BAR('72%')}
<span aria-hidden="true" style="position: absolute; left: 80%; top: -4px; width: 1px; height: 14px; background: var(--ink2)"></span>
</div>
<div class="l" style="margin-top: 8px; text-align: right; padding-right: 12%">Bonus at 80</div>
<p style="margin: 8px 0 0; font-size: 13px; line-height: 1.5; color: var(--ink2)">At 80 you earn 25 extra points a week, growing to 100. Tonight’s workout and the weekly check-in take you past it.</p>
</section>

<section class="p">
<div style="padding: 14px 16px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">This week’s commitment</h2><span class="n" style="margin-left: auto; font-size: 12.5px; color: var(--ink2)">20 points on it</span></div>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 12px"><span style="flex: 1">Workouts</span>${DOTS('cWork', 3, '2 of 3 workouts done')}<span class="n" style="width: 52px; text-align: right; font-size: 13px">2 of 3</span></div>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 10px"><span style="flex: 1">Habit check-offs</span>${DOTS('cHabit', 5, '2 of 5 habit check-offs done')}<span class="n" style="width: 52px; text-align: right; font-size: 13px">2 of 5</span></div>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 10px"><span style="flex: 1">Weekly check-in</span><a href="MyProgress.dc.html" style="color: var(--amber)">Due →</a></div>
</div>
<div style="padding: 14px 16px; border-top: 1px solid var(--rule); background: var(--panel2); border-radius: 0 0 8px 8px">
<div class="l">Maya proposed next week</div>
<div style="margin-top: 6px; line-height: 1.5">4 workouts, 5 habit check-offs and the check-in, with 25 points on it.</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
<button class="c" onClick="{{accept}}" aria-pressed="{{acceptOn}}" style="flex: 1 1 120px; justify-content: center; min-height: 44px; color: {{acceptInk}}; border-color: {{acceptBd}}">{{acceptLabel}}</button>
<button class="c" style="flex: 1 1 120px; justify-content: center; min-height: 44px">Change it</button>
</div>
</div>
</section>

<section class="p">
<div style="padding: 14px 16px 12px">
<div style="display: flex; align-items: baseline; gap: 8px"><h2 class="h">Leaderboard</h2><span class="l" style="margin-left: auto">Last 7 days</span></div>
<div style="margin-top: 10px">${CHIPS('scopes', 3, 'Whose board')}</div>
</div>
<sc-for list="{{standing}}" as="p" hint-placeholder-count="5">
<div class="row" style="background: {{p.bg}}"><span class="n" style="flex: none; width: 34px; font-size: 13px; color: var(--ink3)">{{p.rank}}</span><span style="flex: 1; min-width: 0; font-weight: {{p.wt}}">{{p.name}}</span><span class="l" style="flex: none">{{p.tier}}</span><span class="n" style="flex: none; width: 44px; text-align: right; font-size: 13px">{{p.v}}</span></div>
</sc-for>
<p style="margin: 0; padding: 10px 16px; border-top: 1px solid var(--rule); font-size: 12.5px; line-height: 1.5; color: var(--ink3)">{{standingNote}}</p>
</section>

</aside>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${MLIB}
    const WINS = { m1: ['1M', SCORE12.slice(7), 'Four weeks ago', 'Four weeks'], m3: ['3M', SCORE12, 'Twelve weeks ago', 'Twelve weeks'], all: ['ALL', [0, 180, 420, 690, 960, 1210, 1480, 1730, 1985, 2130, 2262, 2340], 'March', 'Since March'] };
    const win = st.win || 'm3', w = WINS[win], pts = w[1];
    const lohi = span(pts);
    const line = plot(pts, lohi[0], lohi[1], 600, 170, 14);
    const TIERS = [['Raw', 0, 'Starting level'], ['Tempo', 750, 'A free Shape cap'], ['Form', 2000, 'A free workout or plan from a coach'], ['Peak', 5000, 'A free month with a coach'], ['Legend', 15000, 'A free year of Shape, and a cap']];
    const PARTS = [['Workouts logged', 1136], ['Meals logged', 520], ['Plan adherence', 260], ['Habits', 189], ['PRs hit', 95], ['Career milestones', 60], ['Community', 40], ['Coach endorsements', 25], ['Radio', 10], ['Referrals', 5]];
    const LEDGER = [['Thu', 'Meals logged', 2], ['Wed', 'Workout · Upper body: push and pull', 8], ['Wed', 'Habit · eight glasses of water', 3], ['Tue', 'Meals logged', 2], ['Tue', 'Habit · in bed by eleven', 3], ['Mon', 'Workout · Lower body: heavy squat', 8], ['Mon', 'PR · back squat, 100 kg × 3', 3], ['Mon', 'Meals logged', 2]];
    const BOARDS = {
      team: [[['1', 'Jo R. · you', 'Form', 31], ['2', 'Priya S.', 'Tempo', 26], ['3', 'Mia V.', 'Form', 19], ['4', 'Chris B.', 'Raw', 18], ['5', 'Tess W.', 'Tempo', 15]], 'Maya’s team', 'You are first of 38 on Maya’s team this week. Only first names and an initial show.'],
      follow: [[['1', 'Jo R. · you', 'Form', 31], ['2', 'Kai D.', 'Peak', 11], ['3', 'Alex M.', 'Peak', 6], ['4', 'Theo N.', 'Form', 4]], 'Following', 'The three people you follow, and you.'],
      all: [[['1', 'Ari N.', 'Legend', 64], ['2', 'Lu T.', 'Peak', 58], ['3', 'Dev S.', 'Peak', 55], ['…', '', '', ''], ['212', 'Jo R. · you', 'Form', 31]], 'Everyone', 'You are 212th of 4,870 this week. You choose in Settings whether you show here at all.'],
    };
    const scope = st.scope || 'team';
    const accepted = !!st.accepted;
    return {
      wins: Object.keys(WINS).map((id) => Object.assign(chip(id === win), { label: WINS[id][0], pick: () => this.setState({ win: id }) })),
      chartTitle: w[3], chartGain: '+' + fmt(pts[pts.length - 1] - pts[0]) + ' points', fromLabel: w[2],
      chartLabel: 'Your Shape Score, ' + w[3].toLowerCase() + ': from ' + fmt(pts[0]) + ' to ' + fmt(pts[pts.length - 1]),
      line, area: fill(line, 170),
      ladder: TIERS.map(([name, at, reward], i) => {
        const here = name === 'Form', got = at <= 2340;
        return { name, at: fmt(at) + (i === 4 ? ' and up' : ' to ' + fmt(TIERS[i + 1][1] - 1)), reward, state: here ? 'You are here' : got ? '✓ Reached' : fmt(at - 2340) + ' to go', tone: here ? T : got ? I2 : G, ink: got ? I : I2, bg: here ? 'var(--wash)' : 'transparent' };
      }),
      parts: PARTS.map(([k, n]) => ({ k, v: fmt(n), w: Math.max(2, Math.round((Math.sqrt(n) / Math.sqrt(1136)) * 100)) + '%' })),
      ledger: LEDGER.map(([day, what, n]) => ({ day, what, v: '+' + n })),
      cWork: dots(3, 2, 2), cHabit: dots(5, 2, -1),
      accept: () => this.setState({ accepted: !accepted }), acceptOn: accepted ? 'true' : 'false',
      acceptLabel: accepted ? '✓ Accepted' : 'Accept', acceptInk: accepted ? T : I, acceptBd: accepted ? T : R,
      scopes: Object.keys(BOARDS).map((id) => Object.assign(chip(id === scope), { label: BOARDS[id][1], pick: () => this.setState({ scope: id }) })),
      standing: BOARDS[scope][0].map(([rank, name, tier, v]) => ({ rank, name, tier, v: v === '' ? '' : '+' + v, wt: /you$/.test(name) ? '600' : '400', bg: /you$/.test(name) ? 'var(--wash)' : 'transparent' })),
      standingNote: BOARDS[scope][2],
    };`,
});
