// The member's own tabs, Home, Train, Eat and Me, in the Board's skin without its trading
// behaviour: each leads with the one thing to do now, few numbers, no tickers, nothing that
// grades food or body weight. Sections mirror the live app's (BSClientHome, BSClientTrain,
// BSClientEat, BSClientMe). The member is Jo Rivera, "Jo R." in Maya Okafor's client list.

export const SCREENS3 = ['home', 'train', 'eat', 'me'];

export const more3 = ({ IF, FOR, CHIPS, NOTE, EXAMPLE, KV, AVATAR, mTabs }) => {
  const MAST = (kicker, h) => `<div style="flex: none; display: flex; align-items: center; gap: 8px; min-height: 52px; padding: 4px 16px 0">
<div style="flex: 1; min-width: 0"><div class="l">${kicker}</div><h1 style="margin: 2px 0 0; font-size: 24px; font-weight: 600; line-height: 1.15">${h}<span aria-hidden="true" style="color: var(--teal)">.</span></h1></div>
<span class="l" aria-hidden="true" style="font-size: 16px; letter-spacing: 0; color: var(--teal)">✦</span>
<span class="l" aria-hidden="true" style="font-size: 16px; letter-spacing: 0">⚙</span>
</div>`;
  const CARD = 'margin: 12px 16px 0; padding: 14px';
  const LINK = (label, sub, handler) => `<${handler ? `button onClick="{{${handler}}}"` : 'div'} class="rw" style="min-height: 56px">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">${label}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">${sub}</span></span>
<span aria-hidden="true" style="flex: none; color: var(--${handler ? 'teal' : 'ink3'})">›</span>
</${handler ? 'button' : 'div'}>`;
  const WEEK = `<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px">
${FOR('mw.days', 'd', 7, `<div style="padding: 8px 0; border: 1px solid {{d.bd}}; border-radius: 8px; text-align: center; background: {{d.bg}}">
<div class="l" style="color: {{d.ink}}">{{d.dow}}</div>
<div class="n" style="margin-top: 3px; font-size: 13px; font-weight: 600">{{d.day}}</div>
<div class="n" aria-hidden="true" style="margin-top: 3px; font-size: 12px; color: {{d.tone}}">{{d.mark}}</div>
</div>`)}
</div>`;

  const home = `${MAST('Fri 4 Dec · good morning, Jo', 'Home')}
<div class="sc">
<section class="p" style="${CARD}; margin-top: 6px; border-color: var(--teal)">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">Today · 9:00 am</span><span class="l" style="margin-left: auto">From Maya</span></div>
<h2 class="h2" style="margin-top: 6px; font-size: 22px; line-height: 1.2">Lower body</h2>
<div style="margin-top: 2px; color: var(--ink2)">Three moves · about 55 minutes</div>
<button class="cta" onClick="{{mh.pledge}}" style="margin-top: 12px; border: 1px solid var(--teal); background: {{mh.pledgeBg}}; color: {{mh.pledgeInk}}">{{mh.pledgeLabel}}</button>
<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--rule)">
<div class="l">This week’s note</div>
<p style="margin: 4px 0 0; line-height: 1.5">“100 kg moved well on Monday. Hold it there today, and keep the knee warm-up in.”</p>
</div>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--rule)">
<span aria-hidden="true" style="${AVATAR(32, 12)}; background: var(--wash); color: var(--teal)">MO</span>
<span style="flex: 1; min-width: 0; font-size: 12.5px; line-height: 1.4; color: var(--ink2)">You asked Maya about your knee 3 hours ago. She usually replies in about 2 hours.</span>
<span class="c" style="color: var(--ink2)">Message</span>
</div>
</section>
<section class="p" style="${CARD}; border-style: dashed">
<div style="display: flex; align-items: center; gap: 10px">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">Your food log</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">On your own for now · lunch is next</span></span>
<button class="c" onClick="{{nav.eat}}" style="color: var(--teal)">＋ Log lunch</button>
</div>
</section>
<div style="margin-top: 12px">
${LINK('Weekly check-in due', 'For Maya · 2 minutes', '')}
</div>
<section class="p" style="${CARD}">
<div style="display: flex; align-items: baseline; gap: 10px"><span class="l">Shape Score</span><span class="n" style="margin-left: auto; font-size: 12px; color: var(--teal)">▲ 31 this week</span></div>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px"><span class="n" style="font-size: 26px; font-weight: 600; line-height: 1">1,240</span><span style="color: var(--ink2)">14-week streak</span></div>
<svg viewBox="0 0 330 64" preserveAspectRatio="none" role="img" aria-label="Jo’s Shape Score over the last 12 weeks, rising to 1,240" style="display: block; width: 100%; height: 64px; margin-top: 10px">
<polygon points="{{mh.area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{mh.line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
</section>
<section class="p" style="${CARD}">
<div style="display: flex; align-items: baseline; gap: 10px; margin-bottom: 10px"><h2 class="h2">This week.</h2><span class="l" style="margin-left: auto">2 of 3 sessions done</span></div>
${WEEK}
<div class="l" style="margin-top: 10px">✓ done · ● today · ○ to come · – rest day</div>
</section>
<section class="p" style="${CARD}">
<div class="l">Your goal, with Maya</div>
<div style="display: flex; align-items: baseline; gap: 8px; margin-top: 6px"><span class="n" style="font-size: 26px; font-weight: 600; line-height: 1">10 kg</span><span style="color: var(--ink2)">to go · squat 110 kg</span></div>
<span aria-hidden="true" style="display: block; height: 6px; margin-top: 12px; border-radius: 3px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: 75%; background: var(--teal)"></span></span>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>Start 70 kg</span><span style="color: var(--ink)">Now 100 kg</span><span>Goal 110 kg</span></div>
</section>
${IF('mh.invite', `<section class="p" style="${CARD}">
<div class="l" style="color: var(--teal)">The other half</div>
<div style="margin-top: 6px; font-weight: 600; font-size: 16px; line-height: 1.3">Maya has your training. Food is the other half.</div>
<p style="margin: 6px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink2)">Add a nutritionist and both coaches see your plan, your schedule and your progress, with a thread of their own to work from.</p>
<div style="display: flex; gap: 8px; margin-top: 12px">
<button class="c" onClick="{{nav.coaches}}" style="flex: 1; color: var(--teal); border-color: var(--teal)">Find a nutritionist</button>
<button class="c" onClick="{{mh.notNow}}" style="color: var(--ink2)">Not now</button>
</div>
<div style="margin-top: 8px; font-size: 12px; color: var(--ink3)">Nothing changes with Maya either way.</div>
</section>`, true)}
<section class="p" style="${CARD}">
<div style="display: flex; align-items: center; gap: 10px">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{mh.ciTitle}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{mh.ciSub}}</span></span>
<button class="c" onClick="{{mh.checkIn}}" style="color: {{mh.ciTone}}; border-color: {{mh.ciBd}}">{{mh.ciAct}}</button>
</div>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="font-weight: 600">Water</span> <span style="color: var(--ink2)">{{mh.water}}</span></span>
<button class="c" onClick="{{mh.glass}}">＋ Glass</button>
</div>
<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--rule)"><span style="font-weight: 600">Daily habits</span> <span style="color: var(--ink2)">2 of 4 done</span></div>
</section>
<div class="l" style="padding: 18px 16px 8px">Shortcuts</div>
${LINK('Your coach', 'Maya’s page', 'mh.toMaya')}
${LINK('Shape Score', 'Points and tier', '')}
${LINK('Progress', 'Your record so far', '')}
${LINK('Grocery list', 'This week’s shopping', '')}
${LINK('Watch & apps', 'Connect your steps and sleep', '')}
${EXAMPLE}
</div>
${mTabs('home')}`;

  const train = `${MAST('Build · week 6', 'Your training')}
<div class="sc">
<div style="padding: 6px 16px 0">
${WEEK}
</div>
<section class="p" style="${CARD}; border-color: var(--teal)">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">Today · 9:00 am · your move</span><span class="l" style="margin-left: auto">Week 6 · Day A</span></div>
<h2 class="h2" style="margin-top: 6px; font-size: 22px; line-height: 1.2">Lower body</h2>
<div style="margin-top: 2px; color: var(--ink2)">Three moves · about 55 minutes</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px">
<span class="l" style="padding: 5px 8px; border: 1px solid var(--rule); border-radius: 4px">Coach · moderate</span>
<span class="l" style="padding: 5px 8px; border: 1px solid var(--rule); border-radius: 4px">Knee warm-up first</span>
<span class="l" style="padding: 5px 8px; border: 1px solid var(--rule); border-radius: 4px">♪ Maya’s lifting mix</span>
</div>
<div style="margin-top: 10px; font-size: 12.5px; color: var(--ink3)">Maya Okafor · Coach · Trainer</div>
<div style="display: flex; gap: 8px; margin-top: 12px">
<button class="cta" onClick="{{mt.start}}" style="flex: 1; width: auto; border: 1px solid var(--teal); background: {{mt.startBg}}; color: {{mt.startInk}}">{{mt.startLabel}}</button>
<span class="c" style="min-height: 50px; color: var(--ink2)">Swap →</span>
</div>
</section>
<section class="p" style="margin: 12px 16px 0">
<div style="display: flex; align-items: baseline; gap: 10px; padding: 12px 14px"><h2 class="h2">The program</h2><span class="l" style="margin-left: auto">3 moves</span></div>
${FOR('mt.moves', 'x', 3, `<div style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-top: 1px solid var(--rule)">
<span class="n" style="flex: none; width: 14px; color: var(--ink3)">{{x.n}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{x.name}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{x.note}}</span></span>
<span class="n" style="flex: none; font-size: 13px; text-align: right">{{x.sets}}<span style="display: block; font-size: 12px; color: var(--ink2)">{{x.load}}</span></span>
</div>`)}
</section>
<div class="l" style="padding: 18px 16px 8px">This week · on deck</div>
${FOR('mt.deck', 'd', 2, `<div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span class="l" style="flex: none; width: 52px; color: var(--ink)">{{d.when}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{d.title}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{d.sub}}</span></span>
</div>`)}
${NOTE('Burned this week, the full plan, Build a workout and Maya’s playlists stay as they are today.')}
${EXAMPLE}
</div>
${mTabs('train')}`;

  const eat = `${MAST('Fri 4 Dec · on your own for now', 'Open day')}
<div class="hs" style="flex: none; padding-top: 6px; padding-bottom: 10px">
<span class="c" style="border-color: var(--teal); color: var(--teal); background: var(--wash)">Day</span>
<span class="c" style="color: var(--ink2)">Grocery</span>
<span class="c" style="color: var(--ink2)">Library</span>
<span class="c" style="color: var(--ink2)">Recipes</span>
</div>
<div class="sc">
<section class="p" style="${CARD}; margin-top: 0; border-color: var(--teal)">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">{{me2.kicker}}</span><span class="l" style="margin-left: auto">{{me2.when}}</span></div>
<h2 class="h2" style="margin-top: 6px; font-size: 22px; line-height: 1.2">Lunch</h2>
<div style="margin-top: 2px; color: var(--ink2)">{{me2.sub}}</div>
<div style="display: flex; gap: 8px; margin-top: 12px">
<button class="cta" onClick="{{me2.log}}" style="flex: 1; width: auto; border: 1px solid var(--teal); background: {{me2.logBg}}; color: {{me2.logInk}}">{{me2.logLabel}}</button>
<span class="c" style="min-height: 50px; color: var(--ink2)">Swap →</span>
</div>
</section>
<section class="p" style="${CARD}">
<div class="l">Fuel left today</div>
<div style="display: flex; align-items: baseline; gap: 8px; margin-top: 6px"><span class="n" style="font-size: 26px; font-weight: 600; line-height: 1">{{me2.left}}</span><span style="color: var(--ink2)">kcal left · {{me2.eaten}} eaten</span></div>
<span aria-hidden="true" style="display: block; height: 6px; margin-top: 12px; border-radius: 3px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: {{me2.w}}; background: var(--teal)"></span></span>
<div style="margin-top: 10px; font-size: 12.5px; color: var(--ink2)">Protein · {{me2.protein}} g left</div>
</section>
<div class="l" style="padding: 18px 16px 8px">The menu</div>
${FOR('me2.menu', 'm', 4, `<div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span class="n" style="flex: none; width: 52px; font-size: 12px; color: var(--ink3)">{{m.time}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{m.slot}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{m.what}}</span></span>
<span class="l" style="flex: none; color: {{m.tone}}">{{m.tag}}</span>
</div>`)}
<section class="p" style="${CARD}; border-style: dashed">
<div class="l" style="color: var(--teal)">Open seat · food</div>
<div style="margin-top: 6px; font-weight: 600; line-height: 1.3">A nutritionist writes this page for you.</div>
<button class="c" onClick="{{nav.coaches}}" style="width: 100%; margin-top: 10px; color: var(--teal); border-color: var(--teal)">Find a nutritionist</button>
</section>
${NOTE('The shop list, Prep the week and Plan a meal stay as they are today.')}
${EXAMPLE}
</div>
${mTabs('eat')}`;

  const me = `<div class="sc">
<div style="position: relative; padding: 56px 16px 14px; border-top: 3px solid var(--teal); border-bottom: 1px solid var(--rule); background: var(--panel)">
<span class="l" aria-hidden="true" style="position: absolute; top: 16px; right: 16px; font-size: 16px; letter-spacing: 0">✎ &nbsp; ⚙</span>
<div style="display: flex; align-items: flex-end; gap: 12px">
<span aria-hidden="true" style="${AVATAR(64, 20)}; background: var(--wash); color: var(--teal)">JR</span>
<div style="flex: 1; min-width: 0">
<h1 style="margin: 0; font-size: 24px; font-weight: 600; line-height: 1.15">Jo Rivera<span aria-hidden="true" style="color: var(--teal)">.</span></h1>
<div style="margin-top: 3px; font-size: 13px; color: var(--ink2)">@jo.rivera · Brooklyn, NY</div>
</div>
</div>
<div style="margin-top: 12px; color: var(--ink2)">Training for <b style="font-weight: 600; color: var(--ink)">a 110 kg squat</b></div>
</div>
<div class="rw" style="min-height: 60px; border-top: 0; border-bottom: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">Shape Score</span><span class="n" style="display: block; font-size: 12.5px; color: var(--ink2)">1,240 pts · 14-week streak</span></span>
<span class="n" style="flex: none; font-size: 12px; color: var(--teal)">▲ 31</span>
</div>
<section class="p" style="${CARD}">
<div class="l" style="color: var(--teal)">Coached by</div>
<button onClick="{{mh.toMaya}}" style="display: flex; align-items: center; gap: 10px; width: 100%; min-height: 48px; margin-top: 6px; padding: 0; background: none; border: 0; text-align: left">
<span aria-hidden="true" style="${AVATAR(40, 14)}; background: var(--wash); color: var(--teal)">MO</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; font-size: 16px">Maya Okafor</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">Trainer · with you 9 months</span></span>
<span aria-hidden="true" style="flex: none; color: var(--teal)">›</span>
</button>
<div style="margin-top: 8px; padding-top: 4px; border-top: 1px solid var(--rule)">
${KV('mm.plan')}
</div>
</section>
<div style="display: flex; gap: 6px; padding: 14px 16px 4px">
${CHIPS('mm.tabs', 2)}
<span class="c" style="color: var(--ink3)">Climb</span>
<span class="c" style="color: var(--ink3)">Music</span>
</div>
${IF('mm.activity', `<div>
${FOR('mm.feed', 'a', 3, `<div style="display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{a.t}}</span><span style="display: block; font-size: 12.5px; color: var(--ink2)">{{a.s}}</span></span>
<span class="l" style="flex: none">{{a.when}}</span>
</div>`)}
</div>`, true)}
${IF('mm.signals', `<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding: 8px 16px 0">
${FOR('mm.stats', 's', 3, `<div class="p" style="padding: 12px">
<div class="l">{{s.k}}</div>
<div class="n" style="margin-top: 6px; font-size: 20px; font-weight: 600">{{s.v}}</div>
<div style="margin-top: 2px; font-size: 12px; color: var(--ink3)">{{s.sub}}</div>
</div>`)}
</div>`)}
<div class="l" style="padding: 18px 16px 8px">Also</div>
${LINK('Settings', 'Account, notifications, privacy, health integrations', '')}
${LINK('Coach on Shape', 'Apply as a trainer or nutritionist', 'ob.toCoachDoor')}
${EXAMPLE}
</div>
${mTabs('me')}`;

  return { home, train, eat, me };
};

export const LOGIC3 = `
    // ── The member's own tabs: Jo Rivera, coached by Maya ──
    const JO = [742, 790, 826, 871, 915, 958, 1004, 1051, 1097, 1150, 1209, 1240];
    const joLine = plot(JO, 742, 1240, 330, 64, 5);
    const glasses = st.water === undefined ? 3 : st.water;
    const mh = {
      pledge: () => set({ pledged: !st.pledged }), pledgeLabel: st.pledged ? '✓ Planned for 9:00 am' : 'I’ll train today →', pledgeBg: st.pledged ? 'var(--wash)' : T, pledgeInk: st.pledged ? T : '#04211e',
      line: joLine, area: fill(joLine, 64),
      invite: !st.noInvite, notNow: () => set({ noInvite: true }),
      checkIn: () => set({ mci: !st.mci }),
      ciTitle: st.mci ? 'Checked in' : 'Morning check-in', ciSub: st.mci ? 'Readiness: ready · Maya sees your answers' : '2 checks · 15 seconds · sleep and energy',
      ciAct: st.mci ? 'Edit' : 'Start check-in →', ciTone: st.mci ? I2 : T, ciBd: st.mci ? R : T,
      water: Math.min(8, glasses) + ' of 8 glasses', glass: () => set({ water: Math.min(8, glasses + 1) }),
      toMaya: go('coach', { coach: 'maya' }),
    };
    const mw = { days: [['Mon', 30, 'done'], ['Tue', 1, 'rest'], ['Wed', 2, 'done'], ['Thu', 3, 'rest'], ['Fri', 4, 'today'], ['Sat', 5, 'rest'], ['Sun', 6, 'rest']].map(([dow, day, s]) => ({ dow, day: String(day), mark: s === 'done' ? '✓' : s === 'today' ? '●' : '–', tone: s === 'rest' ? G : T, ink: s === 'today' ? T : G, bd: s === 'today' ? T : R, bg: s === 'today' ? 'var(--wash)' : 'transparent' })) };
    const mt = {
      start: () => set({ started: !st.started }), startLabel: st.started ? '✓ Session open' : 'Start session →', startBg: st.started ? 'var(--wash)' : T, startInk: st.started ? T : '#04211e',
      moves: [['Back squat', 'Hold Monday’s weight', '5 × 5', '100 kg'], ['Romanian deadlift', 'Slow on the way down', '3 × 8', '80 kg'], ['Split squat', 'Each side', '3 × 10', '20 kg']].map(([name, note, sets, load], i) => ({ n: String(i + 1), name, note, sets, load })),
      deck: [['Mon 7', 'Upper body', 'Bench press · Seated cable row · Overhead press'], ['Wed 9', 'Lower body', 'Back squat · Romanian deadlift · Split squat']].map(([when, title, sub]) => ({ when, title, sub })),
    };
    const ate = st.lunch ? 1580 : 960;
    const me2 = {
      kicker: st.lunch ? 'Logged · 12:40 pm' : '12:40 pm · next stop', when: st.lunch ? 'Dinner is next' : 'In 1 h 20 min',
      sub: st.lunch ? 'Rice bowl with chicken' : 'Not logged yet',
      log: () => set({ lunch: !st.lunch }), logLabel: st.lunch ? '✓ Logged' : 'Log it →', logBg: st.lunch ? 'var(--wash)' : T, logInk: st.lunch ? T : '#04211e',
      left: fmt(2200 - ate), eaten: fmt(ate), w: Math.round((ate / 2200) * 100) + '%', protein: String(st.lunch ? 48 : 90),
      menu: [['7:30 am', 'Breakfast', 'Oats, yogurt, berries', 'Logged', T], ['12:40 pm', 'Lunch', st.lunch ? 'Rice bowl with chicken' : 'Not logged yet', st.lunch ? 'Logged' : 'Now', st.lunch ? T : I], ['4:00 pm', 'Snack', 'Open', 'To come', G], ['7:15 pm', 'Dinner', 'Open', 'To come', G]].map(([time, slot, what, tag, tn]) => ({ time, slot, what, tag, tone: tn })),
    };
    const meTab = st.meTab || 'activity';
    const mm = {
      plan: [kv('Plan', 'Monthly coaching · $180 a month'), kv('Shape membership', 'Included while Maya coaches you'), kv('Sessions kept', '96%')],
      tabs: [['activity', 'Activity'], ['signals', 'Signals']].map(([id, label]) => chip(label, id === meTab, () => set({ meTab: id }))),
      activity: meTab === 'activity', signals: meTab === 'signals',
      feed: [['Squatted 100 kg', 'A first. Lower body, with Maya', 'Mon'], ['Kept every session', 'Two of two, the week before', 'Last week'], ['14 weeks running', 'At least two sessions every week', 'Streak']].map(([t, s, when]) => ({ t, s, when })),
      stats: [['Week streak', '14', 'weeks'], ['Sessions kept', '96%', 'over 9 months'], ['Key lift', '100 kg', 'squat']].map(([k, v, sub]) => ({ k, v, sub })),
    };
`;

export const RETURN3 = 'mh, mw, mt, me2, mm';
