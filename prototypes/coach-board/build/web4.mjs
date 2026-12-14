// The member's own pages, made simple (owner, 2026-12-14: the phone became "a Strava for the
// gym", then "simplify website so data matches"). They are the phone's own tabs set out for a
// wide screen: Home is one thing up next and a feed of workouts, Train is tonight's workout and
// Jo's lifts, Eat is a checklist, Me is the week and the people. No ticker, no chart wall, at
// most three numbers together. Every figure is the phone's (app3.mjs): change one there and
// change it here.
// Two things hold whatever the look: body weight gets no colour and no verdict, and food is
// only "done" and "left". The example member is Jo Rivera, "Jo R." on Maya's Clients page.
import { page, WEB_CSS, CALM_CSS, LIB, C_ROOT as ROOT, C_COLS as COLS, C_COL as COL, C_SIDE as SIDE, C_TEAL as TEAL, C_GO as GO, pTitle as TITLE, cIf as IF, cFor as FOR, cStat as STAT, cStats as STATS, cFace as FACE, cList as LIST, cTwo as TWO } from './lib.mjs';

const CSS = WEB_CSS + CALM_CSS;
const WRAP = 'width: 100%; max-width: 1040px; box-sizing: border-box; margin: 0 auto; padding-left: 24px; padding-right: 24px';
const MAIN = `flex: 1; ${WRAP}; padding-top: 32px; padding-bottom: 48px; display: flex; flex-direction: column; gap: 24px`;
const LOGO = '<svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true"><path d="M2 1l9 5-9 5z" style="fill: currentColor"></path><path d="M20 8l-8 4.5 8 4.5z" style="fill: var(--teal)"></path></svg>SHAPE';
const ON = ' style="color: var(--ink); box-shadow: inset 0 -2px 0 var(--teal)"';

// The member's header: the phone's tabs, in the phone's order. Chat stays the panel it is today.
export const memberHeader = (active) => {
  const item = (id, label, href) => `<a class="k" href="${href}"${id === active ? ON : ''}>${label}</a>`;
  return `<header style="border-bottom: 1px solid var(--rule)">
<div style="${WRAP}; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 24px; padding-top: 6px; padding-bottom: 6px">
<a href="MyToday.dc.html" style="display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 600; font-size: 15px; letter-spacing: .34em">
${LOGO}</a>
<nav aria-label="Member" style="display: flex; flex-wrap: wrap">
${item('home', 'Home', 'MyToday.dc.html')}
${item('train', 'Train', 'MyWorkouts.dc.html')}
${item('eat', 'Eat', 'MyNutrition.dc.html')}
${item('coaches', 'Coaches', 'Main.dc.html')}
<span class="k" title="Chat stays the panel it is today. Not drawn in this preview" style="color: var(--ink3); opacity: .6">Chat</span>
${item('me', 'Me', 'Me.dc.html')}
</nav>
</div>
</header>`;
};

const FOOT = `<footer style="border-top: 1px solid var(--rule)">
<div style="${WRAP}; padding-top: 12px; padding-bottom: 12px"><span class="l">Example data · Jo, the plan and the numbers are made up for the mockup</span></div>
</footer>`;

const KICK = (text) => `<div style="font-size: 13px; color: var(--ink2)">${text}</div>`;
const H2 = (text) => `<h2 style="margin: 4px 0 0; font-size: 24px; font-weight: 600; line-height: 1.2">${text}</h2>`;
const PLAIN = (list, n) => FOR(list, 'x', n, `<div class="rw">${TWO('{{x.a}}', '{{x.b}}')}<span style="flex: none; font-weight: 600">{{x.c}}</span></div>`);

// What every member page knows about Jo: the phone's own figures.
const MLIB = `
    const set = (o) => this.setState(o);
    const chip = (label, on, pick) => ({ label, pick, on: on ? 'true' : 'false', bd: on ? T : R, ink: on ? T : I, bg: on ? 'var(--wash)' : 'transparent' });
`;

const page4 = (title, h, active, main, logic) => page({
  title,
  css: CSS,
  props: { $preview: { width: 1440, height: h } },
  root: `<div id="top" ${ROOT(h)}>

${memberHeader(active)}

<main style="${MAIN}">
${main}
</main>

${FOOT}

</div>`,
  logic: LIB + MLIB + logic,
});

// ───────────────────────── Home ─────────────────────────
// One thing up next, then workouts: Jo's own and the people Jo follows. Three numbers a workout.
const ACT = `<article class="p" style="padding: 20px">
<div style="display: flex; align-items: center; gap: 12px">
<span aria-hidden="true" style="flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: {{x.avBg}}; color: {{x.avInk}}; font-weight: 600; font-size: 14px">{{x.ini}}</span>
${TWO('{{x.who}}', '{{x.when}}')}
</div>
<h3 style="margin: 14px 0 0; font-size: 20px; font-weight: 600; line-height: 1.25">{{x.title}}</h3>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 160px)); gap: 12px; margin-top: 12px">
${STAT('{{x.k1}}', '{{x.v1}}', 18)}
${STAT('{{x.k2}}', '{{x.v2}}', 18)}
${STAT('{{x.k3}}', '{{x.v3}}', 18)}
</div>
${IF('x.hasPr', `<div style="display: flex; align-items: center; gap: 10px; margin-top: 14px; padding: 10px 14px; border-radius: 8px; background: var(--wash)"><span aria-hidden="true" style="color: var(--teal)">★</span><span style="font-weight: 600">{{x.pr}}</span><span style="margin-left: auto; font-size: 12.5px; color: var(--teal)">New best</span></div>`)}
<div style="display: flex; align-items: center; gap: 12px; margin-top: 14px">
<button class="c" onClick="{{x.boost}}" aria-pressed="{{x.on}}" style="border-color: {{x.bd}}; color: {{x.tone}}">{{x.heart}} {{x.boosts}}</button>
<span style="color: var(--ink2)">{{x.comments}}</span>
</div>
</article>`;

export const myToday = page4('Member: Home', 1605, 'home', `${TITLE('Home', 'Friday, December 4')}

<div style="${COLS}">
<div style="${COL}">
<section class="p ring" style="padding: 20px">
${KICK('Up next · 6:00 pm · from Maya')}
${H2('Lower body: squat day')}
<div style="margin-top: 2px; color: var(--ink2)">5 moves · 55 minutes</div>
<a class="cta" href="MyWorkouts.dc.html" style="max-width: 280px; margin-top: 16px">See tonight’s workout</a>
</section>

<div role="group" aria-label="Whose workouts" style="display: flex; gap: 6px; margin-top: 8px">
${FOR('lenses', 's', 2, `<button class="c" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="border-color: {{s.bd}}; color: {{s.ink}}; background: {{s.bg}}">{{s.label}}</button>`)}
</div>
${FOR('items', 'x', 4, ACT)}
</div>

<aside style="${SIDE}">
<section class="p" style="padding: 20px">
<h2 style="margin: 0; font-size: 16px; font-weight: 600">This week</h2>
<div role="img" aria-label="Trained on Monday and Wednesday. Today and Saturday are planned." style="display: flex; gap: 6px; margin-top: 14px">
${FOR('days', 'd', 7, `<span style="display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; border: 1px solid {{d.bd}}; background: {{d.bg}}; font-size: 11.5px; color: {{d.ink}}">{{d.dow}}</span>`)}
</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 16px">
${STAT('Workouts', '2 of 4')}
${STAT('Streak', '23 days')}
</div>
</section>
</aside>
</div>`, `
    const boosted = st.boosts || {};
    const lens = st.flens || 'following';
    const FEED = [
      ['f1', 'Jo Rivera', 'Monday · with Maya', 'Lower body: heavy squat', [['Time', '58 min'], ['Volume', '5,840 kg'], ['Sets', '18']], 'Squat · 100 kg × 3', 14, 3, true],
      ['f2', 'Kai D.', '3 hours ago · with Maya', 'Lower body', [['Time', '55 min'], ['Volume', '6,120 kg'], ['Sets', '20']], '', 6, 1, false],
      ['f3', 'Noor A.', '5 hours ago', 'First session with a coach', [['Time', '40 min'], ['Volume', '2,300 kg'], ['Sets', '12']], '', 22, 5, false],
      ['f4', 'Tess W.', 'Yesterday', 'Easy 5 km before work', [['Time', '28:40'], ['Distance', '5.0 km'], ['Pace', '5:44 /km']], '', 9, 0, false],
    ];
    return {
      lenses: [['following', 'Following'], ['you', 'You']].map(([id, label]) => chip(label, id === lens, () => set({ flens: id }))),
      items: FEED.filter((f) => lens === 'following' || f[8]).map(([id, who, when, title, s, pr, boosts, comments, mine]) => ({
        ini: inits(who), who, when, title, k1: s[0][0], v1: s[0][1], k2: s[1][0], v2: s[1][1], k3: s[2][0], v3: s[2][1], hasPr: !!pr, pr,
        comments: comments === 1 ? '1 comment' : comments + ' comments',
        avBg: mine ? 'var(--wash)' : 'var(--panel2)', avInk: mine ? T : I,
        on: boosted[id] ? 'true' : 'false', heart: boosted[id] ? '♥' : '♡', boosts: boosts + (boosted[id] ? 1 : 0) + ' boosts', tone: boosted[id] ? T : I2, bd: boosted[id] ? T : R,
        boost: () => set({ boosts: Object.assign({}, boosted, { [id]: !boosted[id] }) }),
      })),
      days: [['M', 'done'], ['T', 'rest'], ['W', 'done'], ['T', 'rest'], ['F', 'today'], ['S', 'next'], ['S', 'rest']].map(([dow, s]) => ({ dow, bd: s === 'rest' ? R : T, bg: s === 'done' ? T : 'transparent', ink: s === 'done' ? 'var(--on)' : s === 'rest' ? G : T })),
    };`);

// ───────────────────────── Train ─────────────────────────
// Tonight's workout, then Jo's four lifts and what is coming. The workout itself runs in the app.
export const myWorkouts = page4('Member: Train', 800, 'train', `${TITLE('Train', 'Lower-body strength · week 5 of 8')}

<div style="${COLS}">
<div style="${COL}">
<section class="p ring" style="padding: 20px 20px 6px">
${KICK('Today · 6:00 pm · from Maya')}
${H2('Lower body: squat day')}
<div style="margin-top: 14px">
${FOR('moves', 'x', 5, `<div style="display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid var(--rule)"><span style="flex: 1; min-width: 0">{{x.name}}</span><span style="flex: none; color: var(--ink2)">{{x.sets}}</span></div>`)}
</div>
<p style="margin: 0; padding: 12px 0; border-top: 1px solid var(--rule); font-size: 14px; line-height: 1.5; color: var(--ink2)"><b style="font-weight: 600; color: var(--ink)">Maya:</b> squats come down to 85 kg tonight for the knee. Stop two reps short.</p>
<p style="margin: 0; padding: 12px 0; border-top: 1px solid var(--rule); font-size: 13px; color: var(--ink3)">55 minutes. Start it in the app, and it lands in your feed when you finish.</p>
</section>
</div>

<aside style="${SIDE}">
${LIST('Your lifts', 'Estimated max', PLAIN('lifts', 4))}
${LIST('Coming up', '', PLAIN('deck', 2))}
</aside>
</div>`, `
    return {
      moves: [['Back squat', '4 × 5 · 85 kg'], ['Romanian deadlift', '3 × 8 · 70 kg'], ['Split squat', '3 × 10 · 2 × 14 kg'], ['Leg curl', '3 × 12 · 35 kg'], ['Plank', '3 × 45 s']].map(([name, sets]) => ({ name, sets })),
      lifts: [['Squat', 'Best 100 kg × 3 · Monday', '110 kg'], ['Deadlift', 'Best 122.5 kg × 3', '135 kg'], ['Bench', 'Best 60 kg × 3', '66 kg'], ['Overhead press', 'Best 37.5 kg × 3', '41 kg']].map(([a, b, c]) => ({ a, b, c })),
      deck: [['Conditioning: easy bike', 'Saturday', '30 min'], ['Check-in call with Maya', 'Tuesday · 7:30 am', '']].map(([a, b, c]) => ({ a, b, c })),
    };`);

// ───────────────────────── Eat ─────────────────────────
// Rae's four meals as a checklist. Food is "done" and "left": no colour, no verdict.
export const myNutrition = page4('Member: Eat', 720, 'eat', `${TITLE('Eat', 'Friday, December 4 · from Rae')}

<div style="${COLS}">
<div style="${COL}">
<section class="p" style="padding: 20px">
<div style="display: flex; align-items: baseline; gap: 12px"><span style="font-size: 24px; font-weight: 600">{{big}}</span><span style="margin-left: auto; color: var(--ink2)">{{left}} kcal left</span></div>
<span aria-hidden="true" style="display: block; height: 6px; margin-top: 14px; border-radius: 3px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: {{w}}; background: var(--teal)"></span></span>
</section>
${LIST('Today', '', FOR('menu', 'm', 4, `<div class="rw">
<span aria-hidden="true" style="flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; border: 1px solid {{m.bd}}; color: var(--teal); font-size: 12px">{{m.mark}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{m.slot}} <span style="font-weight: 400; color: var(--ink3)">· {{m.time}}</span></span><span class="t2">{{m.what}}</span></span>
${IF('m.next', `<button class="c" onClick="{{m.log}}" style="flex: none; color: var(--teal); border-color: var(--teal)">Log</button>`)}
</div>`))}
</div>

<aside style="${SIDE}">
<section class="p" style="padding: 20px">
${KICK('Rae · Thursday')}
<p style="margin: 6px 0 0; line-height: 1.55">“Next week’s meals land on Sunday. Tuesday is your travel day, so both meals that day pack cold and need no kitchen.”</p>
</section>
</aside>
</div>`, `
    const snack = !!st.snack;
    const ate = snack ? 1510 : 1200;
    const log = () => set({ snack: !snack });
    return {
      big: (snack ? '3' : '2') + ' of 4 meals', left: fmt(2150 - ate), w: (snack ? 75 : 50) + '%',
      menu: [['7:30 am', 'Breakfast', 'Greek yogurt, oats and berries', 'done'], ['12:30 pm', 'Lunch', 'Chicken, rice and greens bowl', 'done'], ['4:30 pm', 'Snack', 'Banana and peanut butter toast', snack ? 'done' : 'next'], ['8:00 pm', 'Dinner', 'Salmon, potatoes and broccoli · prepped', 'later']].map(([time, slot, what, s]) => ({ time, slot, what, mark: s === 'done' ? '✓' : '', bd: s === 'later' ? R : T, next: s === 'next', log })),
    };`);

// ───────────────────────── Me ─────────────────────────
// The week, twelve weeks of showing up, the score on one line, and the two coaches.
export const me = page4('Member: Me', 770, 'me', `<div style="display: flex; align-items: center; gap: 16px">
${FACE('JR', 64, TEAL)}
<div style="flex: 1; min-width: 0">
<h1 style="margin: 0; font-size: 32px; font-weight: 600; line-height: 1.15">Jo Rivera</h1>
<p style="margin: 4px 0 0; color: var(--ink2)">Brooklyn, NY · 142 workouts</p>
</div>
</div>

<div style="${COLS}">
<div style="${COL}">
<section class="p" style="padding: 20px">
<h2 style="margin: 0 0 14px; font-size: 16px; font-weight: 600">This week</h2>
${STATS('week', 3, 22)}
<div role="img" aria-label="Workouts a week over the last twelve weeks, three or four most weeks" style="display: flex; align-items: flex-end; gap: 8px; height: 96px; margin-top: 24px">
${FOR('bars', 'b', 12, '<span style="flex: 1; height: {{b.h}}; border-radius: 3px; background: {{b.bg}}"></span>')}
</div>
<div style="display: flex; justify-content: space-between; margin-top: 8px; font-size: 12.5px; color: var(--ink3)"><span>12 weeks ago</span><span>Workouts a week</span><span>Now</span></div>
</section>
${LIST('Recent', '', PLAIN('recent', 2))}
</div>

<aside style="${SIDE}">
<section class="p" style="display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 0 20px"><span style="flex: 1; min-width: 0; font-weight: 600">Shape Score</span><span style="flex: none; color: var(--ink2)">2,340 · Form</span><span style="flex: none; font-size: 12.5px; color: var(--teal)">▲ 31</span></section>
${LIST('Your coaches', '', `<a class="rw" href="Profile.dc.html">${FACE('MO', 36, TEAL)}${TWO('Maya Okafor', 'Trainer · since March')}${GO}</a>
<div class="rw" title="Rae’s page is not drawn in this preview">${FACE('RL', 36, TEAL)}${TWO('Rae Lindqvist', 'Nutritionist · since June')}</div>`)}
<a class="p" href="Apply.dc.html" style="display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 0 20px">${TWO('Coach on Shape', 'Apply as a trainer or nutritionist')}${GO}</a>
</aside>
</div>`, `
    const WK = [3, 3, 4, 3, 4, 3, 4, 4, 3, 4, 4, 2];
    return {
      week: [['Workouts', '2 of 4'], ['Time', '1 h 56'], ['Volume', '11,300 kg']].map(([k, v]) => ({ k, v })),
      bars: WK.map((n, i) => ({ h: n * 25 + '%', bg: i === 11 ? T : 'var(--seat)' })),
      recent: [['Upper body: push and pull', 'Wednesday · 58 min', '5,460 kg'], ['Lower body: heavy squat', 'Monday · 58 min · new best', '5,840 kg']].map(([a, b, c]) => ({ a, b, c })),
    };`);
