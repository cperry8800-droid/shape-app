// The member's own tabs, Home, Train, Eat, Chat and Me, with the Board's full trading treatment
// (owner, relayed by the website session): a ticker of Jo's own numbers, a price header, a
// chart, tabs and a bottom ticket. Body weight gets no colour, and food only reads filled or left. Sections mirror the live app's (BSClientHome, BSClientTrain,
// BSClientEat, BSClientMe). The member is Jo Rivera, "Jo R." in Maya Okafor's client list.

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

  // The terminal pieces every member tab shares: Jo's own ticker, an instrument header with
  // one big number and its move, a stat strip, a chart with bars under it, tabs, a ticket.
  const TICKER = `<div class="hs" aria-label="Your numbers" style="flex: none; gap: 14px; padding-top: 6px; padding-bottom: 8px; border-bottom: 1px solid var(--rule)">
${FOR('jt', 'k', 7, `<span style="flex: none; display: inline-flex; align-items: baseline; gap: 5px; white-space: nowrap"><span class="l">{{k.k}}</span><span class="n" style="font-size: 12px">{{k.v}}</span><span class="n" style="font-size: 11px; color: {{k.tone}}">{{k.mv}}</span></span>`)}
</div>`;
  const INSTR = (sym, big, mv, tone, sub) => `<div style="padding: 12px 16px 0">
<div class="l">${sym}</div>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 4px"><span class="n" style="font-size: 34px; font-weight: 600; line-height: 1">${big}</span><span class="n" style="font-size: 13px; color: ${tone}">${mv}</span></div>
<div style="margin-top: 4px; font-size: 12.5px; color: var(--ink2)">${sub}</div>
</div>`;
  const STATS = (list) => `<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin: 12px 16px 0; padding: 10px 0; border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule)">
${FOR(list, 's', 4, `<div><div class="l">{{s.k}}</div><div class="n" style="margin-top: 4px; font-size: 13px; font-weight: 600; color: {{s.tone}}">{{s.v}}</div></div>`)}
</div>`;
  const CHART = (p, label) => `<div style="padding: 10px 16px 0">
<div style="display: flex; gap: 6px">
${FOR(p + '.frames', 'm', 3, `<button class="c" onClick="{{m.pick}}" style="min-height: 36px; padding: 0 10px; font-size: 12px; border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>`)}
<span class="n" style="margin-left: auto; align-self: center; font-size: 12px; color: var(--teal)">{{${p}.span}}</span>
</div>
<svg viewBox="0 0 358 110" preserveAspectRatio="none" role="img" aria-label="${label}" style="display: block; width: 100%; height: 110px; margin-top: 8px">
<line x1="0" y1="20" x2="358" y2="20" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="90" x2="358" y2="90" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<polygon points="{{${p}.area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{${p}.line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<div aria-hidden="true" style="display: flex; align-items: flex-end; gap: 3px; height: 26px; margin-top: 4px">
${FOR(p + '.bars', 'b', 11, '<span style="flex: 1; height: {{b.h}}; border-radius: 1px; background: var(--seat)"></span>')}
</div>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 6px"><span>{{${p}.from}}</span><span>{{${p}.barsNote}}</span><span>Now</span></div>
</div>`;
  const TABS = (list, n) => `<div role="tablist" style="display: flex; gap: 6px; padding: 14px 16px 8px">
${FOR(list, 'm', n, `<button class="c" role="tab" onClick="{{m.pick}}" style="flex: 1; min-height: 40px; padding: 0 6px; font-size: 13px; font-weight: 600; border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>`)}
</div>`;
  const TICKET = (kicker, name, cta, handler, bg, ink) => `<div style="flex: none; display: flex; align-items: center; gap: 12px; padding: 10px 16px 12px; border-top: 1px solid var(--teal); background: var(--panel)">
<div style="flex: 1; min-width: 0"><div class="l" style="color: var(--teal)">${kicker}</div><div style="margin-top: 2px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${name}</div></div>
<button class="cta" onClick="{{${handler}}}" style="flex: none; width: auto; min-height: 46px; padding: 0 16px; font-size: 14px; border: 1px solid var(--teal); background: {{${bg}}}; color: {{${ink}}}">${cta}</button>
</div>`;
  const ROWHEAD = (cols) => `<div class="l" style="display: flex; gap: 10px; padding: 0 16px 6px">${cols}</div>`;
  const POSITIONS = FOR('jp', 'p', 2, `<button class="rw" onClick="{{p.open}}" style="align-items: flex-start; padding-top: 12px; padding-bottom: 12px">
<span aria-hidden="true" style="${AVATAR(36, 13)}; background: var(--wash); color: var(--teal)">{{p.ini}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{p.name}}</span><span style="display: block; font-size: 12.5px; color: var(--ink2)">{{p.plan}}</span><span class="l" style="display: block; margin-top: 5px">{{p.meta}}</span></span>
<span style="flex: none; text-align: right"><span class="n" style="display: block; font-size: 13px; font-weight: 600">{{p.score}}</span><span class="n" style="display: block; font-size: 11.5px; color: {{p.tone}}">{{p.mv}}</span></span>
</button>`);
  const FILLS = FOR('jf', 'x', 9, `<div style="display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-top: 1px solid var(--rule)">
<span class="l" style="flex: none; width: 34px; color: var(--ink)">{{x.day}}</span>
<span style="flex: 1; min-width: 0">{{x.what}}</span>
<span class="l" style="flex: none">Filled</span>
<span class="n" style="flex: none; width: 34px; text-align: right; font-size: 13px; color: var(--teal)">{{x.pts}}</span>
</div>`);

  const home = `${MAST('Fri 4 Dec · good afternoon, Jo', 'Home')}
${TICKER}
<div class="sc">
${INSTR('JO · Shape Score', '2,340', '▲ 31 · +1.3% this week', 'var(--teal)', 'Form · 2,660 to Peak')}
${STATS('mh.stats')}
${CHART('jc', 'Jo’s Shape Score, rising to 2,340')}
${TABS('mh.tabs', 3)}
${IF('mh.is.orders', `<div>
${ROWHEAD('<span style="flex: 1">Today · open</span><span>On offer</span>')}
${FOR('mh.orders', 'o', 5, `<div style="display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-top: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{o.k}}</span><span style="display: block; font-size: 12.5px; color: var(--ink2)">{{o.sub}}</span>
<span aria-hidden="true" style="display: block; height: 3px; margin-top: 6px; border-radius: 2px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: {{o.w}}; background: var(--teal)"></span></span></span>
${IF('o.hasAct', `<button class="c" onClick="{{o.go}}" style="min-height: 40px; padding: 0 10px; font-size: 12.5px; color: var(--teal)">{{o.act}}</button>`, true)}
<span class="n" style="flex: none; width: 34px; text-align: right; font-size: 13px; color: {{o.tone}}">{{o.pts}}</span>
</div>`)}
<div class="l" style="display: flex; padding: 10px 16px; border-top: 1px solid var(--rule)"><span style="flex: 1">On offer today</span><span class="n" style="font-size: 13px; letter-spacing: 0; color: var(--teal)">+16</span></div>
</div>`, true)}
${IF('mh.is.fills', `<div>
${ROWHEAD('<span style="flex: 1">This week · filled</span><span>Points</span>')}
${FILLS}
<div class="l" style="display: flex; padding: 10px 16px; border-top: 1px solid var(--rule)"><span style="flex: 1">This week so far</span><span class="n" style="font-size: 13px; letter-spacing: 0; color: var(--teal)">+31</span></div>
</div>`)}
${IF('mh.is.pos', `<div>
${ROWHEAD('<span style="flex: 1">Your coaches</span><span>Their score</span>')}
${POSITIONS}
</div>`)}
<section class="p" style="${CARD}">
<div class="l">Maya’s note · 20 min ago</div>
<p style="margin: 4px 0 0; line-height: 1.5">“Thanks for telling me about the knee. Squats come down from 90 kg to 85 kg tonight, and stop two reps short. Tell me how it feels after.”</p>
<button class="c" onClick="{{mh.toThread}}" style="width: 100%; margin-top: 10px; color: var(--teal)">Message Maya</button>
</section>
<div style="margin-top: 12px">
${LINK('Morning check-in', '{{mh.ciSub}}', '')}
${LINK('Next session', 'Tue 7:30 am · check-in call with Maya', '')}
</div>
${EXAMPLE}
</div>
${TICKET('Tonight · 6:00 pm · +8 pts', 'Lower body: squat day', '{{mh.pledgeLabel}}', 'mh.pledge', 'mh.pledgeBg', 'mh.pledgeInk')}
${mTabs('home')}`;

  const train = `${MAST('Lower-body strength · week 5 of 8', 'Your training')}
<div class="hs" role="group" aria-label="Your lifts" style="flex: none; padding-top: 6px; padding-bottom: 8px; border-bottom: 1px solid var(--rule)">
${FOR('mt.lifts', 'c', 4, `<button class="c" onClick="{{c.pick}}" style="min-height: 40px; border-color: {{c.bd}}"><span style="font-weight: 600; letter-spacing: .06em">{{c.sym}}</span><span class="n" style="font-size: 12px">{{c.v}}</span><span class="n" style="font-size: 11px; color: {{c.tone}}">{{c.mv}}</span></button>`)}
</div>
<div class="sc">
${INSTR('{{mt.sym}} · estimated 1RM', '{{mt.big}}', '{{mt.mv}}', '{{mt.mvTone}}', '{{mt.sub}}')}
${STATS('mt.stats')}
${CHART('lc', 'Estimated one-rep max over twelve weeks')}
<section class="p" style="margin: 14px 16px 0; border-color: var(--teal)">
<div style="display: flex; align-items: baseline; gap: 8px; padding: 12px 14px"><span class="l" style="color: var(--teal)">Tonight’s ticket · 6:00 pm</span><span class="l" style="margin-left: auto">5 legs · 55 min</span></div>
<div style="padding: 0 14px 10px"><div style="font-weight: 600; font-size: 17px">Lower body: squat day</div><div style="margin-top: 2px; font-size: 12.5px; color: var(--ink2)">From Maya · knee: stop two reps short</div></div>
${FOR('mt.moves', 'x', 5, `<div style="display: flex; align-items: center; gap: 10px; padding: 9px 14px; border-top: 1px solid var(--rule)">
<span class="n" style="flex: none; width: 22px; color: var(--ink3)">{{x.n}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{x.name}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{x.note}}</span></span>
<span class="n" style="flex: none; font-size: 13px">{{x.sets}}</span>
<span class="n" style="flex: none; width: 70px; text-align: right; font-size: 13px; color: var(--ink2)">{{x.load}}</span>
</div>`)}
</section>
<div style="padding: 14px 16px 0">
${WEEK}
<div class="l" style="margin-top: 8px">2 of 4 workouts filled · ✓ done · ● today · ○ to come</div>
</div>
<div class="l" style="padding: 16px 16px 8px">Fills · records this week</div>
${FOR('mt.prs', 'd', 2, `<div style="display: flex; align-items: center; gap: 12px; padding: 10px 16px; border-top: 1px solid var(--rule)">
<span class="l" style="flex: none; width: 34px; color: var(--ink)">{{d.when}}</span>
<span style="flex: 1; min-width: 0; font-weight: 600">{{d.title}}</span>
<span class="l" style="flex: none; color: var(--teal)">PR · +3</span>
</div>`)}
<div class="l" style="padding: 16px 16px 8px">On deck</div>
${FOR('mt.deck', 'd', 2, `<div style="display: flex; align-items: center; gap: 12px; padding: 10px 16px; border-top: 1px solid var(--rule)">
<span class="l" style="flex: none; width: 52px; color: var(--ink)">{{d.when}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{d.title}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{d.sub}}</span></span>
</div>`)}
${EXAMPLE}
</div>
${TICKET('Squat day · 5 legs · +8 pts', 'Back squat 4 × 5 at 85 kg first', '{{mt.startLabel}}', 'mt.start', 'mt.startBg', 'mt.startInk')}
${mTabs('train')}`;

  const BOOK = FOR('me2.book', 'b', 4, `<div style="display: flex; align-items: center; gap: 8px; padding: 7px 14px; border-top: 1px solid var(--rule)">
<span class="n" style="flex: none; width: 52px; text-align: right; font-size: 12.5px; color: var(--teal)">{{b.filled}}</span>
<span aria-hidden="true" style="flex: 1; display: flex; justify-content: flex-end; height: 14px"><span style="width: {{b.fw}}; background: var(--wash); border-right: 2px solid var(--teal)"></span></span>
<span class="l" style="flex: none; width: 58px; text-align: center; color: var(--ink)">{{b.k}}</span>
<span aria-hidden="true" style="flex: 1; display: flex; height: 14px"><span style="width: {{b.lw}}; background: var(--panel2); border-left: 2px solid var(--ink3)"></span></span>
<span class="n" style="flex: none; width: 52px; font-size: 12.5px; color: var(--ink2)">{{b.left}}</span>
</div>`);
  const eat = `${MAST('Fri 4 Dec · Performance plate · from Rae', 'Eat')}
${TICKER}
<div class="sc">
${INSTR('Meals · today', '{{me2.big}}', '{{me2.mv}}', 'var(--teal)', '{{me2.left}} kcal left of 2,150')}
${STATS('me2.stats')}
<section class="p" style="margin: 14px 16px 0">
<div class="l" style="display: flex; padding: 10px 14px"><span style="flex: 1; color: var(--teal)">Filled</span><span>The book · macros</span><span style="flex: 1; text-align: right">Left</span></div>
${BOOK}
</section>
<div class="l" style="display: flex; gap: 10px; padding: 16px 16px 6px"><span style="flex: 1">The blotter · today’s meals</span><span>kcal</span></div>
${FOR('me2.menu', 'm', 4, `<div style="display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-top: 1px solid var(--rule)">
<span class="n" style="flex: none; width: 56px; font-size: 12px; color: var(--ink3)">{{m.time}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{m.slot}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{m.what}}</span></span>
<span class="l" style="flex: none; color: {{m.tone}}">{{m.tag}}</span>
<span class="n" style="flex: none; width: 34px; text-align: right; font-size: 13px">{{m.kcal}}</span>
</div>`)}
<section class="p" style="${CARD}">
<div class="l">Rae’s note · Thursday</div>
<p style="margin: 4px 0 0; line-height: 1.5">“Next week’s meals land on Sunday. Tuesday is your travel day, so both meals that day pack cold and need no kitchen.”</p>
<div style="margin-top: 10px; font-size: 12.5px; color: var(--ink3)">Rae Lindqvist · Nutritionist · swaps are ones Rae approved</div>
</section>
${NOTE('A full day of meals is worth +2. Food only ever reads filled or left.')}
${EXAMPLE}
</div>
${TICKET('{{me2.kicker}}', '{{me2.sub}}', '{{me2.logLabel}}', 'me2.log', 'me2.logBg', 'me2.logInk')}
${mTabs('eat')}`;

  const me = `<div style="flex: none; display: flex; align-items: center; gap: 10px; min-height: 56px; padding: 6px 16px 0">
<span aria-hidden="true" style="${AVATAR(40, 14)}; background: var(--wash); color: var(--teal)">JR</span>
<div style="flex: 1; min-width: 0"><h1 style="margin: 0; font-size: 20px; font-weight: 600; line-height: 1.15">Jo Rivera<span aria-hidden="true" style="color: var(--teal)">.</span></h1><div style="font-size: 12.5px; color: var(--ink2)">@jo.rivera · Brooklyn, NY · 142 workouts</div></div>
<span class="l" aria-hidden="true" style="font-size: 16px; letter-spacing: 0">✎ &nbsp; ⚙</span>
</div>
${TICKER}
<div class="sc">
${INSTR('Your portfolio · Shape Score', '2,340', '▲ 31 this week', 'var(--teal)', 'Form · +355 in 3 months · rank 1 of 38 on Maya’s team, ▲ 2')}
${CHART('jc', 'Jo’s Shape Score, rising to 2,340')}
<section class="p" style="margin: 14px 16px 0; padding: 12px 14px">
<div class="l">Where this week’s 31 points came from</div>
<div aria-hidden="true" style="display: flex; gap: 2px; height: 10px; margin-top: 10px; border-radius: 3px; overflow: hidden">
${FOR('mm.alloc', 'a', 4, '<span style="width: {{a.w}}; background: {{a.bg}}"></span>')}
</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 12px; margin-top: 10px">
${FOR('mm.alloc', 'a', 4, `<div style="display: flex; align-items: center; gap: 8px"><span aria-hidden="true" style="flex: none; width: 8px; height: 8px; border-radius: 2px; background: {{a.bg}}"></span><span style="flex: 1; min-width: 0; font-size: 12.5px">{{a.k}}</span><span class="n" style="font-size: 12.5px">{{a.v}}</span></div>`)}
</div>
</section>
${TABS('mm.tabs', 3)}
${IF('mm.is.pos', `<div>
${ROWHEAD('<span style="flex: 1">Your coaches</span><span>Their score</span>')}
${POSITIONS}
</div>`, true)}
${IF('mm.is.ledger', `<div>
${ROWHEAD('<span style="flex: 1">This week · filled</span><span>Points</span>')}
${FILLS}
<div class="l" style="display: flex; padding: 10px 16px; border-top: 1px solid var(--rule)"><span style="flex: 1">This week so far</span><span class="n" style="font-size: 13px; letter-spacing: 0; color: var(--teal)">+31</span></div>
</div>`)}
${IF('mm.is.stake', `<div style="padding: 0 16px">
<section class="p" style="padding: 14px">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">This week’s commitment</span><span class="n" style="margin-left: auto; font-size: 13px">20 pts</span></div>
<div style="margin-top: 4px">
${KV('mm.stake')}
</div>
</section>
<section class="p" style="margin-top: 10px; padding: 14px">
<div class="l" style="color: var(--amber)">Maya’s proposal · next week</div>
<div style="margin-top: 6px; font-weight: 600; line-height: 1.35">4 workouts, 5 habits and the check-in, for 25 points.</div>
<button class="c" onClick="{{mm.accept}}" style="width: 100%; margin-top: 10px; color: {{mm.acceptTone}}; border-color: {{mm.acceptBd}}">{{mm.acceptLabel}}</button>
</section>
</div>`)}
<div class="l" style="padding: 18px 16px 8px">Also</div>
${LINK('Settings', 'Account, notifications, privacy, health integrations', '')}
${LINK('Coach on Shape', 'Apply as a trainer or nutritionist', 'ob.toCoachDoor')}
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
${FOR('ch.places', 'p', 5, `<button class="rw" onClick="{{p.pick}}" style="min-height: 56px; background: {{p.bg}}">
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
    const JO = [1985, 2010, 2046, 2071, 2098, 2130, 2161, 2187, 2226, 2262, 2309, 2340];
    const up = (n, unit) => ({ mv: n > 0 ? '▲' + n + (unit || '') : n < 0 ? '▼' + -n + (unit || '') : '—', tone: n > 0 ? T : n < 0 ? C : G });
    const jt = [['Score', '2,340', 31], ['Streak', '23 d', 0], ['Momentum', '72', 6], ['Squat', '110 kg', 2], ['Sleep', '7.1 h', -0.2], ['Protein', '134 g', 4], ['Rank', '1 of 38', 2]].map(([k, v, d]) => Object.assign({ k, v }, up(d)));
    jt[1].mv = '';
    // One chart builder: the series, its span label, and the change between points as bars.
    const chartOf = (vals, key, frames, unit) => {
      const cur = st[key] || frames[frames.length - 1][0];
      const pick = frames.find((f) => f[0] === cur) || frames[frames.length - 1];
      const v = pick[2](vals);
      const line = plot(v, Math.min.apply(null, v), Math.max.apply(null, v), 358, 110, 8);
      const steps = v.slice(1).map((x, i) => Math.abs(x - v[i]));
      const top = Math.max.apply(null, steps.concat([1]));
      const d = Math.round((v[v.length - 1] - v[0]) * 10) / 10;
      return {
        frames: frames.map(([id, label]) => chip(label, id === cur, () => set({ [key]: id }))),
        line, area: fill(line, 110), bars: steps.map((s) => ({ h: Math.max(8, Math.round((s / top) * 100)) + '%' })),
        span: (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + fmt(Math.abs(d)) + unit + ' · ' + pick[1], from: pick[3], barsNote: pick[4],
      };
    };
    const jc = chartOf(JO, 'jtf', [['1w', '1W', () => [2309, 2322, 2327, 2338, 2340], 'Mon', 'Points a day'], ['1m', '1M', (v) => v.slice(7), '4 weeks ago', 'Points a week'], ['3m', '3M', (v) => v, '12 weeks ago', 'Points a week']], ' pts');
    const litres = st.water === undefined ? 1.5 : st.water;
    const ciDone = st.mci !== false;
    const htab = st.htab || 'orders';
    const snack = !!st.snack;
    const mh = {
      pledge: () => set({ pledged: !st.pledged }), pledgeLabel: st.pledged ? '✓ Planned' : 'I’ll train today →', pledgeBg: st.pledged ? 'var(--wash)' : T, pledgeInk: st.pledged ? T : '#04211e',
      stats: [['Tier', 'Form', I], ['To Peak', '2,660', I], ['Streak', '23 d', I], ['On offer', '+16', T]].map(([k, v, tn]) => ({ k, v, tone: tn })),
      tabs: [['orders', 'Open orders'], ['fills', 'Fills'], ['pos', 'Positions']].map(([id, label]) => chip(label, id === htab, () => set({ htab: id }))),
      is: { orders: htab === 'orders', fills: htab === 'fills', pos: htab === 'pos' },
      orders: [
        ['Workout', 'Lower body: squat day · 6:00 pm · 5 moves', '+8', '0%', 'Open →', top('train')],
        ['Meals', (snack ? '3' : '2') + ' of 4 filled · ' + (snack ? 'dinner' : 'snack') + ' is next', '+2', snack ? '75%' : '50%', 'Log →', top('eat')],
        ['Habit · water 2.5 L', litres + ' of 2.5 L', '+3', Math.round((litres / 2.5) * 100) + '%', '＋ Glass', () => set({ water: Math.min(2.5, litres + 0.25) })],
        ['Habit · in bed by eleven', 'Tonight', '+3', '0%', '', null],
        ['Weekly check-in', 'Due · for your coaches · counts toward your 20', '—', '0%', '', null],
      ].map(([k, sub, pts, w, act, run]) => ({ k, sub, pts, w, act, hasAct: !!run, go: run || (() => {}), tone: pts === '—' ? G : T })),
      ciSub: ciDone ? 'Filled at 6:40 am · readiness: ready' : '2 checks · 15 seconds',
      water: litres + ' of 2.5 L',
      toThread: go('thread', { readMaya: true }), toMaya: go('coach', { coach: 'maya' }), toRae: go('coach', { coach: 'rae' }),
    };
    const jf = [['Mon', 'Workout · Lower body: heavy squat', 8], ['Mon', 'PR · squat 100 kg × 3', 3], ['Mon', 'Meals · a full day', 2], ['Tue', 'Meals · a full day', 2], ['Tue', 'Habit · water 2.5 L', 3], ['Wed', 'Workout · Upper body: push and pull', 8], ['Wed', 'Habit · in bed by eleven', 3], ['Thu', 'Meals · a full day', 2]].map(([day, what, pts]) => ({ day, what, pts: '+' + pts }));
    const jp = [
      ['maya', 'Maya Okafor', 'Monthly coaching · $180 a month', 'Since March · renews Dec 18 · kept 96% · replies ~2 h', '2,480', 50, 'rank 5'],
      ['rae', 'Rae Lindqvist', 'Performance plate · $140 a month', 'Since June · renews Dec 9 · meal days 4 of 7', '3,120', 0, 'rank 6'],
    ].map(([id, name, plan, meta, score, d, rank]) => ({ ini: inits(name), name, plan, meta, score, mv: (d ? '▲ ' + d + ' · ' : '') + rank, tone: d ? T : G, open: go('coach', { coach: id }) }));
    const mw = { days: [['Mon', 30, 'done'], ['Tue', 1, 'rest'], ['Wed', 2, 'done'], ['Thu', 3, 'rest'], ['Fri', 4, 'today'], ['Sat', 5, 'next'], ['Sun', 6, 'rest']].map(([dow, day, s]) => ({ dow, day: String(day), mark: s === 'done' ? '✓' : s === 'today' ? '●' : s === 'next' ? '○' : '–', tone: s === 'rest' ? G : T, ink: s === 'today' ? T : G, bd: s === 'today' ? T : R, bg: s === 'today' ? 'var(--wash)' : 'transparent' })) };
    const LIFTS = [['squat', 'Squat', 110, 2, 'Progressing', 'New best on Monday, from 97.5 × 3', '100 × 3'], ['deadlift', 'Deadlift', 135, 1, 'Progressing', 'Best set three weeks ago', '122.5 × 3'], ['bench', 'Bench', 66, 0, 'Holding', 'Best set five weeks ago', '60 × 3'], ['press', 'Press', 41, 1, 'Building', 'Best set seven weeks ago', '37.5 × 3']];
    const liftId = LIFTS.some((l) => l[0] === st.lift) ? st.lift : 'squat';
    const L = LIFTS.find((l) => l[0] === liftId);
    const liftSeries = liftId === 'squat' ? [101, 102, 102, 103, 104, 104, 105, 106, 107, 107, 108, 110] : (() => { const r = rng(seed(L[0] + 'rm')); const out = new Array(12); let v = L[2]; out[11] = v; v -= L[3]; for (let i = 10; i >= 0; i--) { out[i] = Math.round(v * 2) / 2; v -= L[3] ? 0.3 + r() * 1.1 : r() * 0.5; } return out; })();
    const lc = chartOf(liftSeries, 'ltf', [['1m', '1M', (v) => v.slice(7), '4 weeks ago', 'Change a week'], ['3m', '3M', (v) => v, '12 weeks ago', 'Change a week']], ' kg');
    const mt = {
      lifts: LIFTS.map(([id, label, v, d]) => Object.assign({ sym: label.toUpperCase(), v: v + ' kg', bd: id === liftId ? T : R, pick: () => set({ lift: id }) }, up(d))),
      sym: L[1], big: L[2] + ' kg', mv: L[3] ? '▲ ' + L[3] + ' kg this week' : 'No change this week', mvTone: L[3] ? T : G, sub: L[4] + ' · ' + L[5],
      stats: [['Best set', L[6], I], ['12 weeks', '+' + (L[2] - liftSeries[0]) + ' kg', T], ['PRs · week', '2', T], ['Program', 'Wk 5 of 8', I]].map(([k, v, tn]) => ({ k, v, tone: tn })),
      start: () => set({ started: !st.started }), startLabel: st.started ? '✓ Session open' : 'Start session →', startBg: st.started ? 'var(--wash)' : T, startInk: st.started ? T : '#04211e',
      moves: [['A', 'Back squat', 'Down from 90 kg, for the knee', '4 × 5', '85 kg'], ['B1', 'Romanian deadlift', 'Slow on the way down', '3 × 8', '70 kg'], ['B2', 'Split squat', 'Each side', '3 × 10', '2 × 14 kg'], ['C', 'Leg curl', 'Steady', '3 × 12', '35 kg'], ['D', 'Plank', 'Hold', '3 × 45 s', '—']].map(([n, name, note, sets, load]) => ({ n, name, note, sets, load })),
      prs: [['Mon', 'Squat · 100 kg × 3'], ['Wed', 'Row · 52.5 kg × 8']].map(([when, title]) => ({ when, title })),
      deck: [['Sat 5', 'Conditioning: easy bike', '30 minutes · +8'], ['Tue 8', 'Check-in call with Maya', '7:30 am']].map(([when, title, sub]) => ({ when, title, sub })),
    };
    const ate = snack ? 1510 : 1200;
    const book = (k, filled, total, unit) => ({ k, filled: fmt(filled) + unit, left: fmt(total - filled) + unit, fw: Math.round((filled / total) * 100) + '%', lw: Math.round(((total - filled) / total) * 100) + '%' });
    const me2 = {
      big: (snack ? '3' : '2') + ' / 4', mv: snack ? 'filled · dinner is next' : 'filled · snack is next',
      left: fmt(2150 - ate), eaten: fmt(ate), protein: String(snack ? 92 : 82),
      stats: [['Target', '2,150', I], ['Filled', fmt(ate), T], ['Left', fmt(2150 - ate), I], ['Meal days', '4 of 7', I]].map(([k, v, tn]) => ({ k, v, tone: tn })),
      book: [book('kcal', ate, 2150, ''), book('Protein', snack ? 92 : 82, 140, ' g'), book('Carbs', snack ? 178 : 140, 240, ' g'), book('Fat', snack ? 46 : 34, 70, ' g')],
      kicker: snack ? 'Filled · 4:30 pm · next: dinner 8:00 pm' : 'Next order · snack · 4:30 pm · 310 kcal',
      sub: snack ? 'Salmon, potatoes and broccoli · prepped' : 'Banana and peanut butter toast',
      log: () => set({ snack: !snack }), logLabel: snack ? 'Undo' : 'Log it →', logBg: snack ? 'var(--wash)' : T, logInk: snack ? T : '#04211e',
      menu: [['7:30 am', 'Breakfast', 'Greek yogurt, oats and berries', 'Filled', T, 520], ['12:30 pm', 'Lunch', 'Chicken, rice and greens bowl', 'Filled', T, 680], ['4:30 pm', 'Snack', 'Banana and peanut butter toast', snack ? 'Filled' : 'Open', snack ? T : I, 310], ['8:00 pm', 'Dinner', 'Salmon, potatoes and broccoli · prepped, just plate it', 'Planned', G, 640]].map(([time, slot, what, tag, tn, kcal]) => ({ time, slot, what, tag, tone: tn, kcal: String(kcal) })),
    };
    const meTab = st.meTab || 'pos';
    const ALLOC = [['Workouts', 16, T], ['Meals', 6, 'var(--amber)'], ['Habits', 6, '#8fb8ff'], ['PR', 3, I]];
    const mm = {
      alloc: ALLOC.map(([k, v, bg]) => ({ k, v: '+' + v, w: (v / 31) * 100 + '%', bg })),
      tabs: [['pos', 'Positions'], ['ledger', 'Ledger'], ['stake', 'Stake']].map(([id, label]) => chip(label, id === meTab, () => set({ meTab: id }))),
      is: { pos: meTab === 'pos', ledger: meTab === 'ledger', stake: meTab === 'stake' },
      stake: [kv('Workouts', '2 of 3'), kv('Habits', '2 of 5'), kv('Weekly check-in', 'Due'), kv('If you make it', '+20 pts')],
      accept: () => set({ accepted: !st.accepted }), acceptLabel: st.accepted ? '✓ Accepted for next week' : 'Accept at 25 pts', acceptTone: st.accepted ? T : I, acceptBd: st.accepted ? T : R,
    };

    // ── Chat: the places, the Wall, Team threads, and the thread with Maya ──
    const cplace = st.cplace || 'wall';
    const PLACES = [['wall', 'The Wall', 'Workouts, PRs and who’s training now'], ['community', 'Community', 'Members’ posts and questions'], ['client', 'Clients', 'Posts between clients'], ['team', 'Team', 'Coaches and friends, one to one'], ['channels', 'Channels', 'Group threads by topic']];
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

export const RETURN3 = 'jt, jc, jf, jp, lc, mh, mw, mt, me2, mm, ch, th';
