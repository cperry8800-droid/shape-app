// The member's own tabs, Home, Train, Eat, Chat and Me, as a Strava for the gym (owner,
// 2026-12-14): Home is a feed of workouts with one thing up next, each tab does one job, and
// nothing carries a ticker or tables. Jo's facts are the website's.

export const SCREENS3 = ['home', 'train', 'eat', 'me', 'chat', 'thread'];

export const more3 = ({ IF, FOR, CHIPS, NOTE, EXAMPLE, KV, AVATAR, mTabs, backBar }) => {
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

  // A Strava for the gym (owner, 2026-12-14): Home is a feed of workouts with one thing up
  // next, every other tab does one job, and no screen carries a ticker, a chart wall or tabs
  // of tables. Three numbers a workout, at most.
  const ACT = (p) => `<article style="padding: 14px 16px 6px; border-top: 8px solid var(--panel)">
<div style="display: flex; align-items: center; gap: 10px">
<span aria-hidden="true" style="${AVATAR(36, 13)}; border-radius: 50%; background: {{${p}.avBg}}; color: {{${p}.avInk}}">{{${p}.ini}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{${p}.who}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{${p}.when}}</span></span>
</div>
<h2 class="h2" style="margin-top: 10px; font-size: 18px; line-height: 1.25">{{${p}.title}}</h2>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 10px">
${FOR(p + '.stats', 's', 3, `<div><div style="font-size: 12px; color: var(--ink3)">{{s.k}}</div><div style="margin-top: 2px; font-size: 17px; font-weight: 600">{{s.v}}</div></div>`)}
</div>
${IF(p + '.hasPr', `<div style="display: flex; align-items: center; gap: 8px; margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: var(--wash)"><span aria-hidden="true" style="color: var(--teal)">★</span><span style="font-weight: 600">{{${p}.pr}}</span><span style="margin-left: auto; font-size: 12px; color: var(--teal)">New best</span></div>`)}
<div style="display: flex; align-items: center; gap: 4px; margin-top: 8px">
<button class="c" onClick="{{${p}.boost}}" aria-pressed="{{${p}.on}}" style="border: 0; padding: 0 10px 0 0; color: {{${p}.tone}}">{{${p}.heart}} {{${p}.boosts}}</button>
<span class="c" style="border: 0; padding: 0 10px; color: var(--ink2)">Comment · {{${p}.comments}}</span>
</div>
</article>`;
  const DOTS = `<div aria-hidden="true" style="display: flex; gap: 6px">
${FOR('mw.days', 'd', 7, `<span style="display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; border: 1px solid {{d.bd}}; background: {{d.bg}}; font-size: 11px; color: {{d.ink}}">{{d.dow}}</span>`)}
</div>`;
  const PLAIN = (list, n) => FOR(list, 'x', n, `<div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{x.a}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{x.b}}</span></span>
<span style="flex: none; text-align: right; color: var(--ink2)">{{x.c}}</span>
</div>`);
  const HEAD = (t) => `<div style="padding: 20px 16px 8px; font-weight: 600; font-size: 16px">${t}</div>`;

  const home = `${MAST('Fri 4 Dec', 'Home')}
<div class="sc">
<section class="p" style="${CARD}; margin-top: 6px">
<div style="font-size: 12.5px; color: var(--ink2)">Up next · 6:00 pm · from Maya</div>
<h2 class="h2" style="margin-top: 4px; font-size: 22px; line-height: 1.2">Lower body: squat day</h2>
<div style="margin-top: 2px; color: var(--ink2)">5 moves · 55 minutes</div>
<button class="cta" onClick="{{nav.train}}" style="margin-top: 14px; background: var(--teal)">Start workout</button>
</section>
<div style="display: flex; align-items: center; gap: 12px; padding: 16px 16px 4px">
${DOTS}
<span style="margin-left: auto; font-size: 12.5px; color: var(--ink2); text-align: right">2 of 4 this week<br>23-day streak</span>
</div>
<div style="display: flex; gap: 6px; padding: 14px 16px 12px">
${CHIPS('fd.lenses', 2)}
</div>
${FOR('fd.items', 'x', 4, ACT('x'))}
${EXAMPLE}
</div>
${mTabs('home')}`;

  const train = `${MAST('Lower-body strength · week 5 of 8', 'Train')}
<div class="sc">
<section class="p" style="${CARD}; margin-top: 6px">
<div style="font-size: 12.5px; color: var(--ink2)">Today · 6:00 pm · from Maya</div>
<h2 class="h2" style="margin-top: 4px; font-size: 22px; line-height: 1.2">Lower body: squat day</h2>
<div style="margin-top: 12px">
${FOR('mt.moves', 'x', 5, `<div style="display: flex; gap: 12px; padding: 9px 0; border-top: 1px solid var(--rule)"><span style="flex: 1; min-width: 0">{{x.name}}</span><span style="flex: none; color: var(--ink2)">{{x.sets}}</span></div>`)}
</div>
<button class="rw" onClick="{{mh.toThread}}" style="margin-top: 4px; padding: 10px 0; border-top: 1px solid var(--rule)"><span style="flex: 1; min-width: 0; font-size: 13px; line-height: 1.45; color: var(--ink2)"><b style="font-weight: 600; color: var(--ink)">Maya:</b> squats come down to 85 kg tonight for the knee. Stop two reps short.</span><span aria-hidden="true" style="color: var(--teal)">›</span></button>
<button class="cta" onClick="{{mt.start}}" style="margin-top: 10px; border: 1px solid var(--teal); background: {{mt.startBg}}; color: {{mt.startInk}}">{{mt.startLabel}}</button>
</section>
${HEAD('Your lifts')}
${PLAIN('mt.lifts', 4)}
${HEAD('Coming up')}
${PLAIN('mt.deck', 2)}
${EXAMPLE}
</div>
${mTabs('train')}`;

  const eat = `${MAST('Fri 4 Dec · from Rae', 'Eat')}
<div class="sc">
<section class="p" style="${CARD}; margin-top: 6px">
<div style="display: flex; align-items: baseline; gap: 10px"><span style="font-size: 22px; font-weight: 600">{{me2.big}}</span><span style="margin-left: auto; color: var(--ink2)">{{me2.left}} kcal left</span></div>
<span aria-hidden="true" style="display: block; height: 6px; margin-top: 12px; border-radius: 3px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: {{me2.w}}; background: var(--teal)"></span></span>
</section>
${HEAD('Today')}
${FOR('me2.menu', 'm', 4, `<div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span aria-hidden="true" style="flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; border: 1px solid {{m.bd}}; color: var(--teal); font-size: 12px">{{m.mark}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{m.slot}} <span style="font-weight: 400; color: var(--ink3)">· {{m.time}}</span></span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{m.what}}</span></span>
${IF('m.next', `<button class="c" onClick="{{me2.log}}" style="color: var(--teal); border-color: var(--teal)">Log</button>`)}
</div>`)}
<section class="p" style="${CARD}">
<div style="font-size: 12.5px; color: var(--ink2)">Rae · Thursday</div>
<p style="margin: 4px 0 0; line-height: 1.5">“Next week’s meals land on Sunday. Tuesday is your travel day, so both meals that day pack cold and need no kitchen.”</p>
</section>
${EXAMPLE}
</div>
${mTabs('eat')}`;

  const me = `<div class="sc">
<div style="display: flex; align-items: center; gap: 12px; padding: 20px 16px 4px">
<span aria-hidden="true" style="${AVATAR(56, 18)}; border-radius: 50%; background: var(--wash); color: var(--teal)">JR</span>
<div style="flex: 1; min-width: 0"><h1 style="margin: 0; font-size: 22px; font-weight: 600; line-height: 1.15">Jo Rivera</h1><div style="margin-top: 2px; font-size: 13px; color: var(--ink2)">Brooklyn, NY · 142 workouts</div></div>
<span class="l" aria-hidden="true" style="font-size: 16px; letter-spacing: 0">⚙</span>
</div>
${HEAD('This week')}
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding: 0 16px">
${FOR('mm.week', 's', 3, `<div><div style="font-size: 12px; color: var(--ink3)">{{s.k}}</div><div style="margin-top: 2px; font-size: 20px; font-weight: 600">{{s.v}}</div></div>`)}
</div>
<div role="img" aria-label="Workouts a week over the last twelve weeks, three or four most weeks" style="display: flex; align-items: flex-end; gap: 6px; height: 72px; margin: 16px 16px 0">
${FOR('mm.bars', 'b', 12, '<span style="flex: 1; height: {{b.h}}; border-radius: 3px; background: {{b.bg}}"></span>')}
</div>
<div style="display: flex; justify-content: space-between; padding: 6px 16px 0; font-size: 12px; color: var(--ink3)"><span>12 weeks ago</span><span>Workouts a week</span><span>Now</span></div>
<div class="rw" style="margin-top: 16px; min-height: 56px"><span style="flex: 1; min-width: 0; font-weight: 600">Shape Score</span><span style="flex: none; color: var(--ink2)">2,340 · Form</span><span style="flex: none; font-size: 12.5px; color: var(--teal)">▲ 31</span></div>
${HEAD('Your coaches')}
${FOR('mm.coaches', 'p', 2, `<button class="rw" onClick="{{p.open}}" style="min-height: 60px">
<span aria-hidden="true" style="${AVATAR(36, 13)}; border-radius: 50%; background: var(--wash); color: var(--teal)">{{p.ini}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{p.name}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{p.sub}}</span></span>
<span aria-hidden="true" style="flex: none; color: var(--teal)">›</span>
</button>`)}
${HEAD('Recent')}
${PLAIN('mm.recent', 2)}
<div style="margin-top: 12px">
${LINK('Coach on Shape', 'Apply as a trainer or nutritionist', 'ob.toCoachDoor')}
</div>
${EXAMPLE}
</div>
${mTabs('me')}`;

  // ───────────────────────── Chat ─────────────────────────
  const chat = `<div style="flex: none; display: flex; align-items: center; gap: 8px; min-height: 52px; padding: 4px 16px 0">
<button onClick="{{ch.flipSheet}}" aria-label="{{ch.placeAria}}" aria-expanded="{{ch.sheetOn}}" style="flex: 1; min-width: 0; min-height: 44px; padding: 0; background: none; border: 0; text-align: left"><span class="l" style="display: block">Chat · {{ch.elsewhere}}</span><span style="display: block; margin-top: 2px; font-size: 24px; font-weight: 600; line-height: 1.15">{{ch.place}}<span aria-hidden="true" style="color: var(--teal)">.</span> <span aria-hidden="true" style="font-size: 14px; color: var(--ink3)">{{ch.caret}}</span></span></button>
<span class="l" aria-hidden="true" style="font-size: 16px; letter-spacing: 0; color: var(--teal)">✦</span>
<span class="l" aria-hidden="true" style="font-size: 16px; letter-spacing: 0">⚙</span>
</div>
<div class="sc">
${IF('ch.sheet', `<section class="p" style="margin: 6px 16px 12px; overflow: hidden">
<div class="l" style="padding: 12px 14px 8px">Go to</div>
${FOR('ch.places', 'p', 2, `<button class="rw" onClick="{{p.pick}}" style="min-height: 56px; background: {{p.bg}}">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; color: {{p.ink}}">{{p.label}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{p.sub}}</span></span>
<span class="l" style="flex: none; color: {{p.tone}}">{{p.tag}}</span>
</button>`)}
</section>`)}
${IF('ch.is.wall', `<div>
<div class="hs" style="padding-top: 6px; padding-bottom: 10px">
${CHIPS('ch.lenses', 2)}
<span class="c" style="margin-left: auto; color: var(--teal)">＋ Post a PR</span>
</div>
<section class="p" style="margin: 0 16px; padding: 14px">
<div class="l" style="display: flex; align-items: center; gap: 6px; color: var(--teal)">Live now<span aria-hidden="true" style="width: 6px; height: 6px; border-radius: 50%; background: var(--teal)"></span></div>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 8px">
<span aria-hidden="true" style="${AVATAR(36, 13)}">KD</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">Kai D. is on set 3 of 5</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">24 min in · resting</span></span>
<button class="c" onClick="{{ch.boost}}" style="color: {{ch.boostTone}}; border-color: {{ch.boostBd}}">{{ch.boostLabel}}</button>
</div>
<div style="margin-top: 10px; font-size: 12.5px; color: var(--ink2)">Also training: Mia V., Noor A.</div>
</section>
<div class="hs" role="group" aria-label="Filter by activity type" style="padding-top: 12px; padding-bottom: 4px">
${CHIPS('ch.types', 6)}
</div>
${FOR('ch.posts', 'x', 6, `<div style="display: flex; gap: 10px; padding: 12px 8px 12px 16px; border-top: 1px solid var(--rule)">
<span aria-hidden="true" style="${AVATAR(36, 13)}; background: {{x.avBg}}; color: {{x.avInk}}">{{x.ini}}</span>
<span style="flex: 1; min-width: 0">
<span style="display: flex; align-items: baseline; gap: 8px"><span style="font-weight: 600">{{x.who}}</span><span class="l">{{x.role}}</span><span class="l" style="margin-left: auto">{{x.when}}</span></span>
<span style="display: block; margin-top: 3px; line-height: 1.4">{{x.what}}</span>
<span class="l" style="display: block; margin-top: 6px; color: {{x.tone}}">{{x.tag}}</span>
</span>
<button class="bk" onClick="{{x.like}}" aria-label="{{x.likeAria}}" style="width: 48px; height: 48px; font-size: 13px; color: {{x.likeTone}}"><span class="n">{{x.heart}} {{x.likes}}</span></button>
</div>`)}
${IF('ch.noPosts', NOTE('Nothing of that kind from the people you follow yet.'))}
</div>`, true)}
${IF('ch.is.team', `<div>
<div style="display: flex; align-items: center; gap: 6px; padding: 6px 16px 10px">
${CHIPS('ch.who', 3)}
<span class="c" style="margin-left: auto; color: var(--teal)">＋ New</span>
</div>
<div class="l" style="padding: 0 16px 8px">{{ch.threadCount}}</div>
${FOR('ch.threads', 't', 3, `<button class="rw" onClick="{{t.open}}" style="align-items: flex-start; padding-top: 12px; padding-bottom: 12px">
<span aria-hidden="true" style="${AVATAR(40, 14)}; background: var(--wash); color: var(--teal)">{{t.ini}}</span>
<span style="flex: 1; min-width: 0">
<span style="display: flex; align-items: baseline; gap: 8px"><span style="font-weight: 600">{{t.name}}</span><span class="l">{{t.kind}}</span><span class="l" style="margin-left: auto">{{t.when}}</span></span>
<span style="display: block; margin-top: 3px; font-size: 13px; line-height: 1.4; color: {{t.ink}}">{{t.last}}</span>
</span>
<span class="l" style="flex: none; align-self: center; color: var(--teal)">{{t.badge}}</span>
</button>`)}
<div style="padding: 14px 16px 0"><span class="c" style="width: 100%; color: var(--ink2)">Start a conversation</span></div>
</div>`)}
${IF('ch.is.channels', `<div>
<div style="padding: 6px 16px 12px"><input class="in" type="search" placeholder="Search channels…" aria-label="Search channels" style="margin-top: 0; min-height: 44px; font-size: 14px"></div>
<div class="l" style="display: flex; padding: 0 16px 8px"><span>The channels</span><span style="margin-left: auto">3 channels</span></div>
${FOR('ch.channels', 'k', 3, `<div style="display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600"># {{k.name}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">{{k.sub}}</span></span>
<span class="l" style="flex: none; color: var(--teal)">{{k.badge}}</span>
${IF('k.canJoin', `<button class="c" onClick="{{k.join}}" style="color: {{k.joinTone}}; border-color: {{k.joinBd}}">{{k.joinLabel}}</button>`)}
</div>`)}
<div style="padding: 14px 16px 0"><span class="c" style="width: 100%; color: var(--ink2)">Create channel</span></div>
</div>`)}
${IF('ch.is.other', NOTE('{{ch.otherNote}}'))}
${EXAMPLE}
</div>
${mTabs('chat')}`;

  const thread = `${backBar('Maya Okafor', '<span class="l" style="color: var(--teal)">Your coach · active now</span>')}
<div class="sc" style="box-sizing: border-box; padding: 4px 16px 0">
${FOR('th.msgs', 'm', 6, `<div>
${IF('m.hasDay', `<div class="l" style="padding: 14px 0 6px; text-align: center">{{m.day}}</div>`, true)}
<div style="display: flex; justify-content: {{m.side}}; margin-top: 6px">
<div style="max-width: 82%; padding: 10px 12px; border: 1px solid {{m.bd}}; border-radius: 12px; background: {{m.bg}}; line-height: 1.45">{{m.text}}<div class="l" style="margin-top: 6px; text-align: right">{{m.meta}}</div></div>
</div>
</div>`)}
${EXAMPLE}
</div>
<div style="flex: none; display: flex; align-items: center; gap: 8px; padding: 10px 16px 14px; border-top: 1px solid var(--rule); background: var(--panel)">
<input class="in" type="text" placeholder="Message…" aria-label="Message Maya" style="flex: 1; min-width: 0; margin-top: 0">
<button class="cta" onClick="{{th.send}}" style="flex: none; width: auto; padding: 0 16px; font-size: 15px">{{th.sendLabel}}</button>
</div>`;

  return { home, train, eat, me, chat, thread };
};

export const LOGIC3 = `
    // ── The member's own tabs: Jo Rivera, coached by Maya ──
    const boosted = st.boosts || {};
    const lensF = st.flens || 'following';
    const FEED = [
      ['f1', 'Jo Rivera', 'Monday · with Maya', 'Lower body: heavy squat', [['Time', '58 min'], ['Volume', '5,840 kg'], ['Sets', '18']], 'Squat · 100 kg × 3', 14, 3, true],
      ['f2', 'Kai D.', '3 hours ago · with Maya', 'Lower body', [['Time', '55 min'], ['Volume', '6,120 kg'], ['Sets', '20']], '', 6, 1, false],
      ['f3', 'Noor A.', '5 hours ago', 'First session with a coach', [['Time', '40 min'], ['Volume', '2,300 kg'], ['Sets', '12']], '', 22, 5, false],
      ['f4', 'Tess W.', 'Yesterday', 'Easy 5 km before work', [['Time', '28:40'], ['Distance', '5.0 km'], ['Pace', '5:44 /km']], '', 9, 0, false],
    ];
    const fd = {
      lenses: [['following', 'Following'], ['you', 'You']].map(([id, label]) => chip(label, id === lensF, () => set({ flens: id }))),
      items: FEED.filter((f) => lensF === 'following' || f[8]).map(([id, who, when, title, stats, pr, boosts, comments, mine]) => ({
        ini: inits(who), who, when, title, stats: stats.map(([k, v]) => ({ k, v })), hasPr: !!pr, pr, comments: String(comments),
        avBg: mine ? 'var(--wash)' : 'var(--panel2)', avInk: mine ? T : I,
        on: boosted[id] ? 'true' : 'false', heart: boosted[id] ? '♥' : '♡', boosts: boosts + (boosted[id] ? 1 : 0) + ' boosts', tone: boosted[id] ? T : I2,
        boost: () => set({ boosts: Object.assign({}, boosted, { [id]: !boosted[id] }) }),
      })),
    };
    const snack = !!st.snack;
    const mh = { toThread: go('thread', { readMaya: true }), toMaya: go('coach', { coach: 'maya' }), toRae: go('coach', { coach: 'rae' }) };
    const mw = { days: [['M', 'done'], ['T', 'rest'], ['W', 'done'], ['T', 'rest'], ['F', 'today'], ['S', 'next'], ['S', 'rest']].map(([dow, s]) => ({ dow, bd: s === 'rest' ? R : T, bg: s === 'done' ? T : 'transparent', ink: s === 'done' ? '#04211e' : s === 'rest' ? G : T })) };
    const mt = {
      start: () => set({ started: !st.started }), startLabel: st.started ? '✓ Recording' : 'Start workout', startBg: st.started ? 'var(--wash)' : T, startInk: st.started ? T : '#04211e',
      moves: [['Back squat', '4 × 5 · 85 kg'], ['Romanian deadlift', '3 × 8 · 70 kg'], ['Split squat', '3 × 10 · 2 × 14 kg'], ['Leg curl', '3 × 12 · 35 kg'], ['Plank', '3 × 45 s']].map(([name, sets]) => ({ name, sets })),
      lifts: [['Squat', 'Best 100 kg × 3 · Monday', '110 kg'], ['Deadlift', 'Best 122.5 kg × 3', '135 kg'], ['Bench', 'Best 60 kg × 3', '66 kg'], ['Overhead press', 'Best 37.5 kg × 3', '41 kg']].map(([a, b, c]) => ({ a, b, c })),
      deck: [['Conditioning: easy bike', 'Saturday', '30 min'], ['Check-in call with Maya', 'Tuesday · 7:30 am', '']].map(([a, b, c]) => ({ a, b, c })),
    };
    const ate = snack ? 1510 : 1200;
    const me2 = {
      big: (snack ? '3' : '2') + ' of 4 meals', left: fmt(2150 - ate), w: (snack ? 75 : 50) + '%',
      log: () => set({ snack: !snack }),
      menu: [['7:30 am', 'Breakfast', 'Greek yogurt, oats and berries', 'done'], ['12:30 pm', 'Lunch', 'Chicken, rice and greens bowl', 'done'], ['4:30 pm', 'Snack', 'Banana and peanut butter toast', snack ? 'done' : 'next'], ['8:00 pm', 'Dinner', 'Salmon, potatoes and broccoli · prepped', 'later']].map(([time, slot, what, s]) => ({ time, slot, what, mark: s === 'done' ? '✓' : '', bd: s === 'later' ? R : T, next: s === 'next' })),
    };
    const WK = [3, 3, 4, 3, 4, 3, 4, 4, 3, 4, 4, 2];
    const mm = {
      week: [['Workouts', '2 of 4'], ['Time', '1 h 56'], ['Volume', '11,300 kg']].map(([k, v]) => ({ k, v })),
      bars: WK.map((n, i) => ({ h: n * 25 + '%', bg: i === 11 ? T : 'var(--seat)' })),
      coaches: [['maya', 'Maya Okafor', 'Trainer · since March'], ['rae', 'Rae Lindqvist', 'Nutritionist · since June']].map(([id, name, sub]) => ({ ini: inits(name), name, sub, open: go('coach', { coach: id }) })),
      recent: [['Upper body: push and pull', 'Wednesday · 58 min', '5,460 kg'], ['Lower body: heavy squat', 'Monday · 58 min · new best', '5,840 kg']].map(([a, b, c]) => ({ a, b, c })),
    };

    // ── Chat: the places, the Wall, Team threads, and the thread with Maya ──
    const cplace = st.cplace || 'team';
    const PLACES = [['team', 'Messages', 'Coaches and friends, one to one'], ['channels', 'Channels', 'Group threads by topic']];
    const replied = !!st.replied;
    const teamNew = st.readMaya ? 0 : 1;
    const liked = st.liked || {};
    const POSTS = [
      ['p1', 'Jo Rivera', 'You', 'Back squat · 100 kg × 3', 'New best · ↑ +5 kg over last best', 'prs', 'Mon', 14, true],
      ['p2', 'Maya Okafor', 'Trainer', 'Squat clinic, live tomorrow at 9:00 am. Free to watch.', 'From your coach', 'workouts', '2 h', 31, true],
      ['p3', 'Kai D.', 'Client', 'Lower body · 55 minutes · every set done', 'Workout', 'workouts', '3 h', 6, true],
      ['p4', 'Noor A.', 'Client', 'First session with a coach, done.', 'Milestone', 'milestones', '5 h', 22, false],
      ['p5', 'Tess W.', 'Client', 'Easy 5 km before work', 'Run · 28:40', 'runs', 'Yesterday', 9, true],
      ['p6', 'Priya S.', 'Client', 'Hit the protein target 7 days running', 'Nutrition', 'nutrition', 'Yesterday', 11, false],
    ];
    const lens = st.lens || 'universal', ctype = st.ctype || 'all';
    const postsShown = POSTS.filter((p) => (lens === 'universal' || p[8]) && (ctype === 'all' || p[5] === ctype));
    const cwho = st.cwho || 'all';
    const THREADS = [
      ['maya', 'Maya Okafor', 'Your coach', 'coach', replied ? 'You: Will do. I’ll tell you how it feels after.' : 'Squats come down from 90 kg to 85 kg tonight, and stop two reps short.', replied ? 'Now' : '20 min'],
      ['rae', 'Rae Lindqvist', 'Your nutritionist', 'coach', 'Next week’s meals land on Sunday. Tuesday is your travel day.', 'Thu'],
      ['kai', 'Kai D.', 'Friend', 'friend', '100 for three! Told you it was there.', 'Mon'],
    ];
    const threadsShown = THREADS.filter((t) => cwho === 'all' || (cwho === 'coaches') === (t[3] === 'coach'));
    const joinedCh = st.joinedCh || {};
    const ch = {
      place: PLACES.find((p) => p[0] === cplace)[1], placeAria: PLACES.find((p) => p[0] === cplace)[1] + '. Choose another place in Chat',
      elsewhere: teamNew && cplace !== 'team' ? '1 unread elsewhere' : 'you are here',
      sheet: !!st.csheet, sheetOn: st.csheet ? 'true' : 'false', caret: st.csheet ? '▴' : '▾', flipSheet: () => set({ csheet: !st.csheet }),
      places: PLACES.map(([id, label, sub]) => ({ label, sub, ink: id === cplace ? T : I, bg: id === cplace ? 'var(--wash)' : 'transparent', tag: id === cplace ? 'You are here' : id === 'team' && teamNew ? '1 new' : '', tone: id === cplace ? G : T, pick: () => set({ cplace: id, csheet: false }) })),
      is: { wall: cplace === 'wall', team: cplace === 'team', channels: cplace === 'channels', other: cplace === 'community' || cplace === 'client' },
      otherNote: cplace === 'community' ? 'Community, where members post and ask questions, takes the same look as the Wall. It is not drawn separately here.' : 'Posts between clients take the same look as the Wall. It is not drawn separately here.',
      lenses: [['universal', 'Universal'], ['following', 'Following']].map(([id, label]) => chip(label, id === lens, () => set({ lens: id }))),
      boost: () => set({ boosted: !st.boosted }), boostLabel: st.boosted ? '✓ Boost sent' : 'Send a boost →', boostTone: st.boosted ? T : I, boostBd: st.boosted ? T : R,
      types: [['all', 'All'], ['workouts', 'Workouts'], ['prs', 'PRs'], ['runs', 'Runs'], ['nutrition', 'Nutrition'], ['milestones', 'Milestones']].map(([id, label]) => chip(label, id === ctype, () => set({ ctype: id }))),
      posts: postsShown.map(([id, who, role, what, tag, type, when, likes]) => ({
        ini: inits(who), who, role, what, tag, when, tone: type === 'prs' ? T : G, avBg: role === 'You' ? 'var(--wash)' : 'var(--panel2)', avInk: role === 'You' ? T : I,
        heart: liked[id] ? '♥' : '♡', likes: String(likes + (liked[id] ? 1 : 0)), likeTone: liked[id] ? T : I2, likeAria: (liked[id] ? 'Unlike ' : 'Like ') + who + '’s post',
        like: () => set({ liked: Object.assign({}, liked, { [id]: !liked[id] }) }),
      })),
      noPosts: postsShown.length === 0,
      who: [['all', 'All'], ['coaches', 'Coaches'], ['friends', 'Friends']].map(([id, label]) => chip(label, id === cwho, () => set({ cwho: id }))),
      threadCount: threadsShown.length + (threadsShown.length === 1 ? ' thread' : ' threads'),
      threads: threadsShown.map(([id, name, kind, group, last, when]) => ({
        ini: inits(name), name, kind, last, when, ink: id === 'maya' && teamNew ? I : I2, badge: id === 'maya' && teamNew ? '1 new' : '',
        open: id === 'maya' ? go('thread', { readMaya: true }) : () => {},
      })),
      channels: [['maya-lifters', 'Private · Maya’s clients · 9 online', '3 new', false], ['sunday-run-club', 'Public · anyone can join · 12 online', '', true], ['shape-news', 'Only Shape posts here', '', false]].map(([name, sub, badge, canJoin]) => ({
        name, sub, badge, canJoin, joinLabel: joinedCh[name] ? '✓ Joined' : 'Join', joinTone: joinedCh[name] ? T : I, joinBd: joinedCh[name] ? T : R, join: () => set({ joinedCh: Object.assign({}, joinedCh, { [name]: !joinedCh[name] }) }),
      })),
    };
    const MSGS = [
      ['Mon', false, '100 kg for three. That is a first, Jo. Well done.', '7:42 pm'],
      ['Mon', true, 'Felt strong the whole way. Thank you!', '7:50 pm · seen'],
      ['Today', true, 'My left knee was a bit sore on the stairs this morning. Should I still squat tonight?', '3 h ago · seen'],
      ['Today', false, 'Thanks for telling me about the knee. Squats come down from 90 kg to 85 kg tonight, and stop two reps short. Tell me how it feels after.', '20 min ago'],
    ].concat(replied ? [['Today', true, 'Will do. I’ll tell you how it feels after.', 'Now · sent']] : []);
    let lastDay3 = '';
    const th = {
      msgs: MSGS.map(([day, mine, text, meta]) => { const hasDay = day !== lastDay3; lastDay3 = day; return { hasDay, day, text, meta, side: mine ? 'flex-end' : 'flex-start', bg: mine ? 'var(--wash)' : 'var(--panel)', bd: mine ? T : R }; }),
      send: () => set({ replied: !replied }), sendLabel: replied ? 'Undo' : 'Send',
    };
`;

export const RETURN3 = 'fd, mh, mw, mt, me2, mm, ch, th';
