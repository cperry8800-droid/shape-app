// The member's own tabs, Home, Train, Eat, Chat and Me, in the Board's skin without its trading
// behaviour: each leads with the one thing to do now, few numbers, no tickers, nothing that
// grades food or body weight. Sections mirror the live app's (BSClientHome, BSClientTrain,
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

  const home = `${MAST('Fri 4 Dec · good afternoon, Jo', 'Home')}
<div class="sc">
<section class="p" style="${CARD}; margin-top: 6px; border-color: var(--teal)">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">Today · 6:00 pm</span><span class="l" style="margin-left: auto">From Maya</span></div>
<h2 class="h2" style="margin-top: 6px; font-size: 22px; line-height: 1.2">Lower body: squat day</h2>
<div style="margin-top: 2px; color: var(--ink2)">Five moves · 55 minutes</div>
<button class="cta" onClick="{{mh.pledge}}" style="margin-top: 12px; border: 1px solid var(--teal); background: {{mh.pledgeBg}}; color: {{mh.pledgeInk}}">{{mh.pledgeLabel}}</button>
<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--rule)">
<div class="l">Maya’s note · 20 min ago</div>
<p style="margin: 4px 0 0; line-height: 1.5">“Thanks for telling me about the knee. Squats come down from 90 kg to 85 kg tonight, and stop two reps short. Tell me how it feels after.”</p>
</div>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--rule)">
<span aria-hidden="true" style="${AVATAR(32, 12)}; background: var(--wash); color: var(--teal)">MO</span>
<span style="flex: 1; min-width: 0; font-size: 12.5px; line-height: 1.4; color: var(--ink2)">You asked Maya about your knee 3 hours ago. She answered 20 minutes ago.</span>
<button class="c" onClick="{{mh.toThread}}" style="color: var(--teal)">Message</button>
</div>
</section>
<section class="p" style="${CARD}">
<div style="display: flex; align-items: center; gap: 10px">
<span style="flex: 1; min-width: 0"><span class="l" style="display: block">From Rae · snack is next · 4:30 pm</span><span style="display: block; margin-top: 3px; font-weight: 600">Banana and peanut butter toast</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">2 of 4 meals logged today</span></span>
<button class="c" onClick="{{nav.eat}}" style="color: var(--teal)">＋ Log snack</button>
</div>
</section>
<div style="margin-top: 12px">
${LINK('Weekly check-in due', 'For your coaches · 2 minutes', '')}
${LINK('Next session', 'Tue 7:30 am · check-in call with Maya', '')}
</div>
<section class="p" style="${CARD}">
<div style="display: flex; align-items: baseline; gap: 10px"><span class="l">Shape Score</span><span class="n" style="margin-left: auto; font-size: 12px; color: var(--teal)">▲ 31 this week</span></div>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px"><span class="n" style="font-size: 26px; font-weight: 600; line-height: 1">2,340</span><span style="color: var(--ink2)">Form · 2,660 to Peak · 23-day streak</span></div>
<svg viewBox="0 0 330 64" preserveAspectRatio="none" role="img" aria-label="Jo’s Shape Score over the last 12 weeks, rising to 2,340" style="display: block; width: 100%; height: 64px; margin-top: 10px">
<polygon points="{{mh.area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{mh.line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
</section>
<section class="p" style="${CARD}">
<div style="display: flex; align-items: baseline; gap: 10px; margin-bottom: 10px"><h2 class="h2">This week.</h2><span class="l" style="margin-left: auto">2 of 4 workouts done</span></div>
${WEEK}
<div class="l" style="margin-top: 10px">✓ done · ● today · ○ to come · – rest day</div>
</section>
<section class="p" style="${CARD}">
<div class="l">Your team’s goal</div>
<div style="display: flex; align-items: baseline; gap: 8px; margin-top: 6px"><span class="n" style="font-size: 26px; font-weight: 600; line-height: 1">10 kg</span><span style="color: var(--ink2)">to go · squat 110 kg</span></div>
<span aria-hidden="true" style="display: block; height: 6px; margin-top: 12px; border-radius: 3px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: 75%; background: var(--teal)"></span></span>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>Start 70 kg</span><span style="color: var(--ink)">Now 100 kg</span><span>Goal 110 kg</span></div>
</section>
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
${LINK('Your team', 'Maya + Rae', 'mh.toMaya')}
${LINK('Shape Score', 'Points and tier', '')}
${LINK('Progress', 'Your record so far', '')}
${LINK('Grocery list', 'This week’s shopping', '')}
${LINK('Watch & apps', 'Connect your steps and sleep', '')}
${EXAMPLE}
</div>
${mTabs('home')}`;

  const train = `${MAST('Lower-body strength · week 5 of 8', 'Your training')}
<div class="sc">
<div style="padding: 6px 16px 0">
${WEEK}
</div>
<section class="p" style="${CARD}; border-color: var(--teal)">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">Today · 6:00 pm · your move</span><span class="l" style="margin-left: auto">Week 5 of 8</span></div>
<h2 class="h2" style="margin-top: 6px; font-size: 22px; line-height: 1.2">Lower body: squat day</h2>
<div style="margin-top: 2px; color: var(--ink2)">Five moves · 55 minutes</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px">
<span class="l" style="padding: 5px 8px; border: 1px solid var(--rule); border-radius: 4px">Coach · moderate</span>
<span class="l" style="padding: 5px 8px; border: 1px solid var(--rule); border-radius: 4px">Knee: stop two reps short</span>
<span class="l" style="padding: 5px 8px; border: 1px solid var(--rule); border-radius: 4px">♪ Maya’s lifting mix</span>
</div>
<div style="margin-top: 10px; font-size: 12.5px; color: var(--ink3)">Maya Okafor · Coach · Trainer</div>
<div style="display: flex; gap: 8px; margin-top: 12px">
<button class="cta" onClick="{{mt.start}}" style="flex: 1; width: auto; border: 1px solid var(--teal); background: {{mt.startBg}}; color: {{mt.startInk}}">{{mt.startLabel}}</button>
<span class="c" style="min-height: 50px; color: var(--ink2)">Swap →</span>
</div>
</section>
<section class="p" style="margin: 12px 16px 0">
<div style="display: flex; align-items: baseline; gap: 10px; padding: 12px 14px"><h2 class="h2">The program</h2><span class="l" style="margin-left: auto">5 moves</span></div>
${FOR('mt.moves', 'x', 5, `<div style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-top: 1px solid var(--rule)">
<span class="n" style="flex: none; width: 20px; color: var(--ink3)">{{x.n}}</span>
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

  const eat = `${MAST('Fri 4 Dec · from Rae', 'Performance plate')}
<div class="hs" style="flex: none; padding-top: 6px; padding-bottom: 10px">
<span class="c" style="border-color: var(--teal); color: var(--teal); background: var(--wash)">Day</span>
<span class="c" style="color: var(--ink2)">Grocery</span>
<span class="c" style="color: var(--ink2)">Library</span>
<span class="c" style="color: var(--ink2)">Recipes</span>
</div>
<div class="sc">
<section class="p" style="${CARD}; margin-top: 0; border-color: var(--teal)">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">{{me2.kicker}}</span><span class="l" style="margin-left: auto">{{me2.when}}</span></div>
<h2 class="h2" style="margin-top: 6px; font-size: 22px; line-height: 1.2">Snack</h2>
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
<div style="margin-top: 10px; font-size: 12.5px; color: var(--ink2)">Protein · {{me2.protein}} of 140 g</div>
</section>
<div class="l" style="padding: 18px 16px 8px">The menu</div>
${FOR('me2.menu', 'm', 4, `<div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span class="n" style="flex: none; width: 52px; font-size: 12px; color: var(--ink3)">{{m.time}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{m.slot}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{m.what}}</span></span>
<span class="l" style="flex: none; color: {{m.tone}}">{{m.tag}}</span>
</div>`)}
<section class="p" style="${CARD}">
<div class="l">Rae’s note · Thursday</div>
<p style="margin: 4px 0 0; line-height: 1.5">“Next week’s meals land on Sunday. Tuesday is your travel day, so both meals that day pack cold and need no kitchen.”</p>
<div style="margin-top: 10px; font-size: 12.5px; color: var(--ink3)">Rae Lindqvist · Nutritionist · swaps are ones Rae approved</div>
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
<div style="margin-top: 12px; color: var(--ink2)">Training for <b style="font-weight: 600; color: var(--ink)">a 110 kg squat</b> · 142 workouts so far</div>
</div>
<div class="rw" style="min-height: 60px; border-top: 0; border-bottom: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">Shape Score</span><span class="n" style="display: block; font-size: 12.5px; color: var(--ink2)">2,340 pts · Form tier · 23-day streak</span></span>
<span class="n" style="flex: none; font-size: 12px; color: var(--teal)">▲ 31</span>
</div>
<section class="p" style="${CARD}">
<div class="l" style="color: var(--teal)">Coached by</div>
<button onClick="{{mh.toMaya}}" style="display: flex; align-items: center; gap: 10px; width: 100%; min-height: 48px; margin-top: 6px; padding: 0; background: none; border: 0; text-align: left">
<span aria-hidden="true" style="${AVATAR(40, 14)}; background: var(--wash); color: var(--teal)">MO</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; font-size: 16px">Maya Okafor</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">Trainer · since March</span></span>
<span aria-hidden="true" style="flex: none; color: var(--teal)">›</span>
</button>
<button onClick="{{mh.toRae}}" style="display: flex; align-items: center; gap: 10px; width: 100%; min-height: 48px; margin-top: 6px; padding: 0; background: none; border: 0; text-align: left">
<span aria-hidden="true" style="${AVATAR(40, 14)}; background: var(--wash); color: var(--teal)">RL</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; font-size: 16px">Rae Lindqvist</span><span style="display: block; font-size: 12.5px; color: var(--ink3)">Nutritionist · since June</span></span>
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
    const joLine = plot(JO, 1985, 2340, 330, 64, 5);
    const litres = st.water === undefined ? 1.5 : st.water;
    const ciDone = st.mci !== false;
    const mh = {
      pledge: () => set({ pledged: !st.pledged }), pledgeLabel: st.pledged ? '✓ Planned for 6:00 pm' : 'I’ll train today →', pledgeBg: st.pledged ? 'var(--wash)' : T, pledgeInk: st.pledged ? T : '#04211e',
      line: joLine, area: fill(joLine, 64),
      checkIn: () => set({ mci: !ciDone }),
      ciTitle: ciDone ? 'Checked in · 6:40 am' : 'Morning check-in', ciSub: ciDone ? 'Readiness: ready · your coaches see your answers' : '2 checks · 15 seconds · sleep and energy',
      ciAct: ciDone ? 'Edit' : 'Start check-in →', ciTone: ciDone ? I2 : T, ciBd: ciDone ? R : T,
      water: litres + ' of 2.5 L', glass: () => set({ water: Math.min(2.5, litres + 0.25) }),
      toThread: go('thread', { readMaya: true }), toMaya: go('coach', { coach: 'maya' }), toRae: go('coach', { coach: 'rae' }),
    };
    const mw = { days: [['Mon', 30, 'done'], ['Tue', 1, 'rest'], ['Wed', 2, 'done'], ['Thu', 3, 'rest'], ['Fri', 4, 'today'], ['Sat', 5, 'next'], ['Sun', 6, 'rest']].map(([dow, day, s]) => ({ dow, day: String(day), mark: s === 'done' ? '✓' : s === 'today' ? '●' : s === 'next' ? '○' : '–', tone: s === 'rest' ? G : T, ink: s === 'today' ? T : G, bd: s === 'today' ? T : R, bg: s === 'today' ? 'var(--wash)' : 'transparent' })) };
    const mt = {
      start: () => set({ started: !st.started }), startLabel: st.started ? '✓ Session open' : 'Start session →', startBg: st.started ? 'var(--wash)' : T, startInk: st.started ? T : '#04211e',
      moves: [['A', 'Back squat', 'Down from 90 kg, for the knee', '4 × 5', '85 kg'], ['B1', 'Romanian deadlift', 'Slow on the way down', '3 × 8', '70 kg'], ['B2', 'Split squat', 'Each side', '3 × 10', '2 × 14 kg'], ['C', 'Leg curl', 'Steady', '3 × 12', '35 kg'], ['D', 'Plank', 'Hold', '3 × 45 s', '']].map(([n, name, note, sets, load]) => ({ n, name, note, sets, load })),
      deck: [['Sat 5', 'Conditioning: easy bike', '30 minutes'], ['Tue 8', 'Check-in call with Maya', '7:30 am']].map(([when, title, sub]) => ({ when, title, sub })),
    };
    const ate = st.snack ? 1510 : 1200;
    const me2 = {
      kicker: st.snack ? 'Logged · 4:30 pm' : '4:30 pm · next stop', when: st.snack ? 'Dinner is next · 8:00 pm' : '2 of 4 meals logged',
      sub: 'Banana and peanut butter toast',
      log: () => set({ snack: !st.snack }), logLabel: st.snack ? '✓ Logged' : 'Log it →', logBg: st.snack ? 'var(--wash)' : T, logInk: st.snack ? T : '#04211e',
      left: fmt(2150 - ate), eaten: fmt(ate), w: Math.round((ate / 2150) * 100) + '%', protein: String(st.snack ? 92 : 82),
      menu: [['7:30 am', 'Breakfast', 'Greek yogurt, oats and berries', 'Logged', T], ['12:30 pm', 'Lunch', 'Chicken, rice and greens bowl', 'Logged', T], ['4:30 pm', 'Snack', 'Banana and peanut butter toast', st.snack ? 'Logged' : 'Next', st.snack ? T : I], ['8:00 pm', 'Dinner', 'Salmon, potatoes and broccoli · prepped, just plate it', 'To come', G]].map(([time, slot, what, tag, tn]) => ({ time, slot, what, tag, tone: tn })),
    };

    const meTab = st.meTab || 'activity';
    const mm = {
      plan: [kv('With Maya', 'Monthly coaching · $180 a month'), kv('With Rae', 'Performance plate · $140 a month'), kv('Shape membership', 'Included while coached')],
      tabs: [['activity', 'Activity'], ['signals', 'Signals']].map(([id, label]) => chip(label, id === meTab, () => set({ meTab: id }))),
      activity: meTab === 'activity', signals: meTab === 'signals',
      feed: [['Squat PR · 100 kg × 3', 'Lower body: heavy squat, with Maya', 'Mon'], ['Upper body: push and pull', 'Done', 'Wed'], ['23 days running', 'Your best is 31', 'Streak']].map(([t, s, when]) => ({ t, s, when })),
      stats: [['Day streak', '23', 'best 31'], ['Workouts', '142', 'all time'], ['Key lift', '100 kg', 'squat × 3']].map(([k, v, sub]) => ({ k, v, sub })),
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

export const RETURN3 = 'mh, mw, mt, me2, mm, ch, th';
