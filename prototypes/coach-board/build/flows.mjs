// Targeted walks through the flows a person will click, asserting what each step shows.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const load = (name) => {
  const src = readFileSync(new URL('../project/' + name + '.dc.html', import.meta.url), 'utf8');
  const sm = src.match(/<script type="text\/x-dc" data-dc-script data-props='([^']*)'>([\s\S]*?)<\/script>/);
  const props = JSON.parse(sm[1]); const d = {};
  for (const k of Object.keys(props)) if (k !== '$preview' && 'default' in props[k]) d[k] = props[k].default;
  class DCLogic { constructor() { this.props = d; this.state = {}; } setState(o) { this.state = Object.assign({}, this.state, o); } }
  const C = new Function('DCLogic', sm[2] + '\nreturn Component;')(DCLogic);
  const c = new C();
  return { v: () => c.renderVals(), c };
};
const on = (v) => Object.keys(v.is).find((k) => v.is[k]);

// App: book an intro from the board, and see it everywhere after.
{
  const a = load('Phone'); let v = a.v();
  assert.equal(on(v), 'board'); assert.equal(v.f.name, 'Maya Okafor'); assert.equal(v.f.cta, 'Book free intro'); assert.equal(v.canBack, false);
  v.f.book(); v = a.v(); assert.equal(on(v), 'book'); assert.ok(v.bk.pick && v.bk.modesOn && v.bk.slotsOn); assert.ok(v.bk.slots.length >= 3);
  v.bk.slots[1].pick(); v = a.v(); const t = v.bk.lines[1].v; assert.equal(v.bk.slots[1].note, 'Picked ✓');
  v.bk.next(); v = a.v(); assert.ok(v.bk.confirm && !v.bk.pick); assert.ok(v.bk.confirmTitle.includes(t));
  v.bk.confirmGo(); v = a.v(); assert.ok(v.bk.done && !v.bk.confirm && !v.bk.pick); assert.equal(v.bk.doneTitle, t + ' with Maya');
  v.back(); v = a.v(); assert.equal(on(v), 'board'); assert.equal(v.f.cta, 'Booked ✓');
  v.f.open(); v = a.v(); assert.equal(on(v), 'coach'); assert.equal(v.pf.dockCta, 'Intro booked · ' + t);
  v.nav.watch(); v = a.v(); assert.equal(on(v), 'watch'); assert.ok(v.wt.notes.some((n) => n.tag === 'Booked' && n.sub.includes(t)));
  // The waiting list for a full coach.
  v.nav.coaches(); v = a.v(); const priya = v.list.find((c) => c.name === 'Priya Natarajan'); priya.open(); v = a.v();
  assert.equal(v.pf.spotBig, 'Full'); assert.equal(v.pf.slotsOn, false); assert.equal(v.pf.dockCta, 'Join waiting list');
  v.pf.toBook(); v = a.v(); assert.ok(!v.bk.modesOn && !v.bk.slotsOn); v.bk.next(); v = a.v(); v.bk.confirmGo(); v = a.v();
  assert.equal(v.bk.doneTitle, 'You are number 6 on Priya’s list');
  // The launch offer on a new coach, and the program behind a result.
  v.nav.board(); v = a.v(); v.ticker.find((c) => c.sym === 'NADIA').pick(); v = a.v();
  assert.ok(v.f.hasOffer); assert.equal(v.f.price, '$95'); assert.ok(v.f.offer.includes('3 of 5 left'));
  v.tape.find((e) => e.prog && e.who.includes('Maya')).toProg(); v = a.v(); assert.equal(on(v), 'program'); assert.equal(v.pg.name, 'Strength Block 3'); assert.equal(v.pg.results.length, 3);
  v.pg.buy(); v = a.v(); assert.ok(v.pg.buyLabel.startsWith('✓'));
  v.pg.toCoach(); v = a.v(); assert.equal(on(v), 'coach'); assert.equal(v.pf.name, 'Maya Okafor');
  v.pf.toCompare(); v = a.v(); assert.equal(on(v), 'compare'); assert.equal(v.canBack, true); assert.equal(v.cp.a.first, 'Maya'); assert.equal(v.cp.b.first, 'Leo');
  assert.ok(v.cp.lineA.split(' ').length === 12 && v.cp.lineB.split(' ').length === 12);
  v.cp.pickB.find((c) => c.label === 'Maya').pick(); v = a.v(); assert.equal(v.cp.a.first, 'Leo'); assert.equal(v.cp.b.first, 'Maya');
  v.nav.calendar(); v = a.v(); assert.equal(v.cal.events.length, 8); v.cal.events[2].remind(); v = a.v(); assert.equal(v.cal.events[2].remLabel, '✓ Set');
}
// App, coach side: what the coach switches off disappears from the member's view.
{
  const a = load('AppDash'); let v = a.v();
  assert.equal(on(v), 'dash'); v.nav.mypage(); v = a.v(); assert.equal(on(v), 'mypage'); assert.equal(v.my.chips.length, 6);
  v.my.toggles[2].flip(); v = a.v(); v.my.toggles[0].flip(); v = a.v(); v.my.swatches[3].pick(); v = a.v(); v.my.set.none(); v = a.v();
  assert.equal(v.acc, '#8fb8ff'); assert.equal(v.my.cov.any, false); assert.equal(v.my.saveLabel, 'Save');
  v.my.save(); v = a.v(); assert.equal(v.my.saveLabel, '✓ Saved');
  v.my.preview(); v = a.v(); assert.equal(on(v), 'coach'); assert.equal(v.acc, '#8fb8ff'); assert.equal(v.cov.any, false);
  assert.equal(v.pf.resultsOn, false); assert.equal(v.pf.seatsOn, false); assert.ok(!v.pf.stats.some((s) => s.k === 'Clients')); assert.equal(v.pf.metrics.length, 1);
  v.back(); v = a.v(); assert.equal(on(v), 'mypage'); v.back(); v = a.v(); assert.equal(on(v), 'dash');
}
// Website: the ticket on the board.
{
  const a = load('Main'); let v = a.v();
  assert.ok(v.tkOpen && v.toMaya && !v.toNadia && !v.hasOffer); assert.equal(v.fit, '94% fit for you');
  assert.ok(v.rows.every((r) => r.prog)); assert.equal(v.tape.filter((e) => e.prog).length, 1);
  v.tkNext(); v = a.v(); assert.ok(v.tkConfirm); v.tkConfirmGo(); v = a.v(); assert.ok(v.tkDone); assert.ok(v.slots.some((s) => s.note === 'Booked ✓'));
  v.ticker.find((c) => c.sym === 'NADIA').pick(); v = a.v(); assert.ok(v.tkOpen && v.hasOffer && v.toNadia && !v.toMaya); assert.equal(v.stats[0].v, '$95'); assert.ok(v.rows.every((r) => !r.prog));
  v.ticker.find((c) => c.sym === 'PRIYA').pick(); v = a.v(); v.tkNext(); v = a.v(); assert.equal(v.confirmCta, 'Join the list'); v.tkConfirmGo(); v = a.v(); assert.equal(v.doneTitle, 'You are number 6 on Priya’s list');
  const q = load('Quiet').v(); assert.ok(!q.toMaya && q.toNadia && q.hasOffer);
}
{
  const p = load('Profile').v(); assert.equal(p.fitBig, '94%'); assert.ok(p.results.every((r) => r.prog)); assert.ok(!p.hasOffer);
  const n = load('ProfileNew'); let v = n.v(); assert.equal(v.fitBig, '44%'); assert.ok(v.hasOffer); assert.equal(v.stats[0].v, '$95'); assert.equal(v.results.length, 0);
  v.modes[1].pick(); v = n.v(); v.tkNext(); v = n.v(); assert.equal(v.confirmCta, 'Pay $95 and start');
  const c = load('Coaches'); v = c.v(); assert.equal(v.rows.filter((r) => r.toMaya).length, 1); assert.equal(v.rows.filter((r) => r.plain).length, 12);
  v.sorts[1].pick(); v = c.v(); assert.equal(v.rows[0].fit, '94%'); assert.equal(v.rows[13].fit, '44%');
}
console.log('flows ok');

// The pages added for the leaderboard, challenges, the watchlist and a coach's earnings.
{
  const web = (name) => { const a = load(name); return a; };
  // Leaderboard: the window, the metric and the watching filter each change the ranking shown.
  let a = web('Leaderboard'), v = a.v();
  assert.equal(v.rows.length, 12); assert.equal(v.podium.length, 3); assert.equal(v.rows[0].rank, 1); assert.equal(v.podium[0].name, v.rows[0].name);
  assert.equal(v.valHead, 'Gained · 7 days'); assert.ok(v.rows[0].val.startsWith('+') && v.rows[0].val.endsWith(' pts'));
  assert.deepEqual(v.mine.map((m) => m.name).sort(), ['Maya Okafor', 'Priya Natarajan', 'Rae Lindqvist']);
  v.periods[2].pick(); v = a.v(); assert.equal(v.valHead, 'Shape Score'); assert.equal(v.rows[0].name, 'Tomás Reyes'); assert.equal(v.rows[0].val, '7,980 pts');
  v.metrics[2].pick(); v = a.v(); assert.equal(v.valHead, 'Kept · 90 days'); assert.ok(/%$/.test(v.rows[0].val)); assert.equal(v.rows[11].val, '—');
  assert.equal(v.rows[0].mv, '—');
  v.roles[2].pick(); v = a.v(); assert.equal(v.rows.length, 3); assert.equal(v.count, '3 of 22');
  v.roles[0].pick(); v = a.v(); v.views[1].pick(); v = a.v(); assert.equal(v.rows.length, 3); assert.ok(v.rows.every((r) => r.star === '★'));
  v.rows[0].watch(); v = a.v(); assert.equal(v.rows.length, 2); v.rows[0].watch(); v = a.v(); v.rows[0].watch(); v = a.v(); assert.ok(v.none && v.noMine);
  // Challenges: joining counts you in, the tabs narrow the list, the pager walks the featured ones.
  a = web('Challenges'); v = a.v();
  assert.equal(v.cards.length, 8); assert.equal(v.f.title, 'Desk-back 14'); assert.equal(v.pager, '1 of 3'); assert.equal(v.f.people, '233 joined');
  v.f.join(); v = a.v(); assert.equal(v.f.joinLabel, '✓ You’re in'); assert.equal(v.f.people, '234 joined'); assert.equal(v.cards[0].people, '234 joined');
  v.next(); v = a.v(); assert.equal(v.pager, '2 of 3'); assert.equal(v.f.title, 'December 10K build'); assert.equal(v.f.pct, 'Not started yet'); assert.equal(v.f.clockK, 'Starts in');
  v.prev(); v = a.v(); v.prev(); v = a.v(); assert.equal(v.pager, '3 of 3');
  v.tabs[4].pick(); v = a.v(); assert.equal(v.cards.length, 1); assert.equal(v.pager, '1 of 1'); assert.equal(v.gridHead, 'Mobility'); v.next(); v = a.v(); assert.equal(v.pager, '1 of 1');
  // Watchlist: drop one, add one, turn an alert on.
  a = web('Watchlist'); v = a.v();
  assert.equal(v.rows.length, 3); assert.equal(v.count, '3 watched'); assert.ok(v.feed.length >= 3 && v.soon.length >= 2);
  const before = v.rows.map((r) => r.name); v.rows[0].drop(); v = a.v(); assert.equal(v.rows.length, 2); assert.ok(v.add.some((c) => c.label === before[0]));
  v.add[0].pick(); v = a.v(); assert.equal(v.rows.length, 3);
  const r0 = v.rows.find((r) => r.alertLabel === 'Alert me'); r0.alert(); v = a.v(); assert.equal(v.rows.find((r) => r.name === r0.name).alertLabel, '✓ Alert on');
  // Earnings: 10 brought at $150 and 2 a month from Shape, a year out.
  a = web('Earn'); v = a.v();
  assert.equal(v.big, '$' + (150 * 10 + 150 * 24 * 0.85).toLocaleString('en-US')); assert.equal(v.bars.length, 12); assert.ok(v.feeLine.includes('34 clients') && v.feeLine.includes('nothing on the 10'));
  v.brings[0].pick(); v = a.v(); assert.ok(!v.feeLine.includes('you brought')); assert.equal(v.big, '$' + (150 * 24 * 0.85).toLocaleString('en-US'));
  v.horizons[2].pick(); v = a.v(); assert.equal(v.bars.length, 12); assert.equal(v.lastLabel, 'Month 24'); assert.equal(v.bars[11].f, '15%');
  // App: the leaderboard opens any coach it ranks, and a joined challenge shows under Watching.
  a = load('AppLeaderboard'); v = a.v();
  assert.equal(on(v), 'leaderboard'); assert.equal(v.lb.rows.length, 12); assert.equal(v.lb.podium.length, 3); assert.equal(v.lb.head, 'Points gained, last 7 days');
  const jonas = v.lb.rows.find((r) => r.name === 'Jonas Weber'); jonas.open(); v = a.v(); assert.equal(on(v), 'coach'); assert.equal(v.pf.name, 'Jonas Weber'); assert.ok(v.pf.why && !String(v.pf.why).includes('undefined'));
  v.back(); v = a.v(); assert.equal(on(v), 'leaderboard'); v.lb.flipOnly(); v = a.v(); assert.equal(v.lb.rows.length, 3);
  v.lb.periods[2].pick(); v = a.v(); assert.equal(v.lb.head, 'Shape Score, all time');
  v.nav.challenges(); v = a.v(); assert.equal(on(v), 'challenges'); assert.equal(v.chl.rows.length, 7);
  v.chl.f.join(); v = a.v(); assert.equal(v.chl.f.joinLabel, '✓ You’re in'); v.chl.rows[1].join(); v = a.v(); assert.equal(v.chl.rows[1].joinShort, '✓ In');
  v.nav.watch(); v = a.v(); assert.equal(v.wt.notes.filter((n) => n.tag === 'Joined').length, 2);
  v.nav.challenges(); v = a.v(); v.chl.tabs[4].pick(); v = a.v(); assert.equal(v.chl.rows.length, 0); assert.equal(v.chl.head, 'The only one in this group right now');
  console.log('new pages ok');
}

// Join free: three steps, the box must be ticked, the goal sorts the fits, and it ends booked.
{
  const a = load('Join'); let v = a.v();
  assert.equal(on(v), 'you'); assert.ok(v.inForm && v.noFits && !v.hasFits); assert.equal(v.steps.length, 3);
  v.next(); v = a.v(); assert.equal(on(v), 'goals');
  v.goals[0].pick(); v = a.v(); assert.ok(v.hasFits && !v.noFits); assert.equal(v.fits[0].name, 'Maya Okafor'); assert.equal(v.fits[0].fit, '94%');
  v.goals[3].pick(); v = a.v(); assert.notEqual(v.fits[0].name, 'Maya Okafor'); assert.equal(v.fitNote, 'For endurance');
  v.next(); v = a.v(); assert.equal(on(v), 'coaching');
  v.create(); v = a.v(); assert.equal(on(v), 'coaching'); assert.equal(v.nudge, true);
  v.toggleAgree(); v = a.v(); assert.equal(v.nudge, false); v.create(); v = a.v(); assert.equal(on(v), 'confirm'); assert.equal(v.inForm, false);
  v.next(); v = a.v(); assert.equal(on(v), 'done'); assert.ok(v.doneText.includes('calendar'));
  v.restart(); v = a.v(); assert.equal(on(v), 'you');
}
// Apply to coach: four steps, consent, review, the three things before listing, then live.
{
  const a = load('Apply'); let v = a.v();
  assert.equal(on(v), 'you'); assert.equal(v.steps.length, 4); assert.equal(v.roleWord, 'trainer'); assert.equal(v.isNutri, false);
  v.roles[1].pick(); v = a.v(); assert.equal(v.roleWord, 'nutritionist'); assert.equal(v.isNutri, true); assert.equal(v.specs[0].label, 'Sports nutrition');
  v.next(); v = a.v(); v.next(); v = a.v(); v.next(); v = a.v(); assert.equal(on(v), 'pricing'); assert.ok(v.priceAsk.startsWith('Monthly plan'));
  v.prices[2].pick(); v = a.v(); v.caps[3].pick(); v = a.v();
  v.submit(); v = a.v(); assert.equal(on(v), 'pricing'); assert.equal(v.nudge, true);
  v.toggleConsent(); v = a.v(); v.submit(); v = a.v(); assert.equal(on(v), 'sent'); assert.equal(v.stages[0].mark, '✓'); assert.equal(v.stages[1].mark, '2');
  v.approve(); v = a.v(); assert.equal(on(v), 'ready'); assert.equal(v.readyTitle, 'Two things left before you list.'); assert.ok(v.todo[2].sub.includes('$250'));
  v.list(); v = a.v(); assert.equal(on(v), 'ready');
  v.todo[0].go(); v = a.v(); assert.equal(v.readyTitle, 'One thing left before you list.'); v.todo[1].go(); v = a.v(); assert.equal(v.listLabel, 'Put my page on the Board');
  v.list(); v = a.v(); assert.equal(on(v), 'live'); assert.ok(v.liveText.includes('40 clients at $250')); assert.ok(v.stages.every((s) => s.mark === '✓'));
}
// Clients: the counts add up, a filter narrows the table, and the side panel follows the row picked.
{
  const a = load('Clients'); let v = a.v();
  assert.equal(v.rows.length, 18); assert.equal(v.sel.name, 'Dana K.'); assert.equal(v.hasMore, true);
  const n = (i) => Number(v.filters[i].count); assert.equal(n(1) + n(2) + n(3) + n(4), n(0)); assert.equal(n(0), 38);
  assert.equal(v.rows.filter((r) => r.from.startsWith('Shape')).length + v.rows.filter((r) => r.from.startsWith('Your list')).length, 18);
  v.filters[1].pick(); v = a.v(); assert.equal(v.rows.length, 4); assert.equal(v.hasMore, false);
  v.rows[1].pick(); v = a.v(); assert.equal(v.sel.name, 'Jo R.'); assert.equal(v.sel.stats[2].v, '0%'); assert.equal(v.rows[1].on, 'true');
  v.filters[3].pick(); v = a.v(); assert.equal(v.rows.length, 3); assert.equal(v.sel.name, 'Chris B.'); assert.equal(v.sel.bars.length, 12);
}
// Business: the money adds up, and the plan follows the lever.
{
  const a = load('Business'); let v = a.v();
  assert.equal(v.planBig, '$6,072'); assert.ok(v.planBest.includes('Open 8 more spots'));
  v.levers[2].pick(); v = a.v(); assert.equal(v.planBig, '$6,684'); assert.equal(v.planBest, 'This is the lever that moves it most.');
  assert.equal(v.payouts.reduce((s, p) => s + Number(p.v.replace(/[$,]/g, '')), 0), 5460);
  assert.equal(v.sources.reduce((s, b) => s + parseInt(b.v, 10), 0), 38); assert.equal(v.rank, '5');
  assert.equal(4080 - 612 + 1992, 5460); assert.equal(Math.round(4080 * 0.15), 612); assert.equal(Math.round(4 * 180 * 0.85), 612); assert.equal(380 - Math.round(22 * 10 * 0.15), 347); assert.equal(Math.round(8 * 180 * 0.85), 1224);
}
// The member's pages, in the trading treatment: Jo's numbers agree across them, and each page's
// tickets, books and tabs do what they say.
{
  const sum = (list) => list.reduce((x, y) => x + y, 0);
  const a = load('MyToday'); let v = a.v();
  assert.equal(v.mealsLine, '2 of 4 meals filled'); assert.equal(v.kcalLine, '950 kcal left · 2 of 4 meals filled');
  assert.equal(v.kpis.length, 6); assert.equal(v.kpis[2].v, '+16 pts'); assert.equal(v.kpis[2].sub, 'none banked'); assert.equal(v.offer, '+16 on offer');
  assert.equal(v.tabs[0].label, 'Open orders · 5'); assert.equal(v.tabs[1].label, 'Fills today · 3'); assert.equal(v.tb.orders, true);
  assert.deepEqual(v.asks.map((x) => x.time), ['11:00 pm', '8:00 pm', '6:00 pm', '4:30 pm']); assert.deepEqual(v.bids.map((x) => x.time), ['12:30 pm', '7:30 am', '6:40 am']);
  assert.equal(v.ord.mealsFill, '2 of 4'); assert.equal(v.ord.mealsAct, 'Log snack'); assert.equal(v.tk.meal, true); assert.equal(v.tk.slot, 'Snack'); assert.equal(v.tk.after, '640 kcal left');
  const todayMeals = () => [...a.v().asks, ...a.v().bids].filter((x) => x.btn).sort((x, y) => x.t - y.t).map((x) => x.name);
  v.logNext(); v = a.v(); assert.equal(v.kcalLine, '640 kcal left · 3 of 4 meals filled'); assert.equal(v.tk.slot, 'Dinner'); assert.equal(v.asks.length, 3); assert.equal(v.bids.length, 4); assert.equal(v.tabs[1].label, 'Fills today · 4');
  v.logNext(); v = a.v(); assert.equal(v.kcalLine, 'Today’s meals are all filled'); assert.equal(v.tk.done, true); assert.equal(v.tk.meal, false); assert.equal(v.ord.mealsOpen, false);
  assert.equal(v.kpis[2].v, '+14 pts'); assert.equal(v.kpis[2].sub, '+2 banked'); assert.equal(v.tabs[0].label, 'Open orders · 4'); assert.equal(v.fills[0].pts, '+2 pts'); assert.equal(v.fills.length, 6);
  v.undoLast(); v = a.v(); assert.equal(v.tk.slot, 'Dinner'); assert.equal(v.kpis[2].v, '+16 pts');
  v.bids.find((x) => x.time === '4:30 pm').tap(); v = a.v(); assert.equal(v.mealsLine, '2 of 4 meals filled'); assert.equal(v.tk.slot, 'Snack');
  assert.equal(v.waterText, '1.5 of 2.5 L'); v.add250(); v = a.v(); assert.equal(v.waterText, '1.75 of 2.5 L'); assert.equal(v.ord.waterFill, '1.75 of 2.5 L'); v.add250(); v = a.v(); v.undo(); v = a.v(); assert.equal(v.waterText, '1.75 of 2.5 L');
  v.add500(); v = a.v(); v.add250(); v = a.v(); assert.equal(v.waterText, '2.5 of 2.5 L'); assert.equal(v.ord.waterOpen, false); assert.equal(v.kpis[2].v, '+13 pts'); assert.equal(v.waterNote, '+3 pts banked'); assert.equal(v.fills[0].pts, '+3 pts');
  v.undo(); v = a.v(); v.undo(); v = a.v(); v.undo(); v = a.v(); v.undo(); v = a.v(); assert.equal(v.waterText, '1.5 of 2.5 L'); assert.equal(v.ord.waterOpen, true);
  assert.equal(v.bigVal, '2,340 pts'); assert.equal(v.line.split(' ').length, 12); assert.equal(v.vol.length, 12);
  v.metrics[1].pick(); v = a.v(); assert.equal(v.bigVal, '110 kg'); v.metrics[2].pick(); v = a.v(); assert.equal(v.bigVal, '134 g a day');
  v.tabs[3].pick(); v = a.v(); assert.equal(v.tb.ledger, true); assert.equal(v.tb.orders, false); v.modes[1].pick(); v = a.v(); assert.equal(v.tk.water, true); assert.equal(v.tk.meal, false);

  const n = load('MyNutrition'); let w = n.v();
  assert.equal(w.kcalLine, '950 kcal left today'); assert.equal(w.mealsLine, '2 of 4 meals filled'); assert.equal(w.notToday, false); assert.ok(w.meals.every((m) => m.canLog));
  assert.deepEqual(w.meals.map((m) => m.slot + ' · ' + m.title), todayMeals());
  assert.deepEqual(w.meals.map((m) => m.st), ['Filled', 'Filled', 'Open', 'Open']);
  assert.equal(w.days[4].kcal, '2,150'); assert.equal(w.days[4].dow, 'Today'); assert.equal(w.days[4].h, '56%'); assert.equal(w.days[0].h, '100%'); assert.equal(w.days[5].h, '0%');
  assert.equal(w.meters[1].v, '82 of 140 g'); assert.equal(w.meters[0].p, '56% filled'); assert.equal(w.pos.score, '3,120'); assert.equal(w.pos.up, '▲ 43');
  assert.equal(w.tk.open, true); assert.equal(w.tk.head, 'Next up · Snack · 4:30 pm'); assert.equal(w.tk.opts.length, 3); assert.equal(w.tk.opts[0].on, 'true'); assert.equal(w.tk.after, '640 kcal left'); assert.equal(w.tk.protein, '94 of 140 g');
  w.tk.opts[1].pick(); w = n.v(); assert.equal(w.meals[2].title, 'Cottage cheese and pineapple'); assert.equal(w.meals[2].note, 'Swapped. Rae approved this one.'); assert.equal(w.tk.opts[1].on, 'true'); assert.equal(w.days[4].kcal, '2,130');
  w.tk.opts[0].pick(); w = n.v(); assert.equal(w.meals[2].title, 'Banana and peanut butter toast');
  w.meals[0].swap(); w = n.v(); assert.equal(w.meals[0].title, 'Eggs on sourdough with spinach'); assert.equal(w.days[4].kcal, '2,140'); assert.equal(w.meters[0].v, '1,190 of 2,140');
  w.meals[0].swap(); w = n.v(); w.meals[0].swap(); w = n.v(); assert.equal(w.meals[0].title, 'Greek yogurt, oats and berries'); assert.equal(w.meals[0].note, '');
  w.tk.go(); w = n.v(); assert.equal(w.tk.head, 'Next up · Dinner · 8:00 pm'); assert.equal(w.kcalLine, '640 kcal left today'); w.tk.go(); w = n.v(); assert.equal(w.tk.done, true); assert.equal(w.tk.open, false); assert.equal(w.kcalLine, 'Today’s meals are all filled'); assert.equal(w.days[4].h, '100%');
  w.tk.undo(); w = n.v(); assert.equal(w.tk.open, true); w.meals[2].log(); w = n.v(); assert.equal(w.tk.head, 'Next up · Snack · 4:30 pm');
  w.days[5].pick(); w = n.v(); assert.equal(w.notToday, true); assert.equal(w.tk.away, true); assert.equal(w.tk.awayTitle, 'Sat is not open yet'); assert.ok(w.meals.every((m) => !m.canLog && m.st === 'Planned')); assert.ok(w.kcalLine.startsWith('Sat’s plan')); assert.equal(w.mealsLine, '0 of 4 meals filled');
  w.days[1].pick(); w = n.v(); assert.equal(w.kcalLine, 'Tue was filled in full'); assert.ok(w.meals.every((m) => m.st === 'Filled')); assert.equal(w.meters[0].w, '100%'); assert.equal(w.tk.awayTitle, 'Tue is closed');
  w.toToday(); w = n.v(); assert.equal(w.notToday, false);

  const k = load('MyWorkouts'); let x = k.v();
  assert.equal(x.lifts.length, 4); assert.equal(x.sel.name, 'Back squat'); assert.equal(x.sel.v, '110 kg'); assert.equal(x.sel.d4, '▲ 4 kg in 4 weeks'); assert.equal(x.kpis[2].v, '101 kg'); assert.equal(x.kpis[1].v, '100 kg × 3');
  assert.equal(x.moves.length, 5); assert.equal(x.moves[0].d, '▼ 5 kg · your knee'); assert.equal(x.tb.tonight, true); assert.equal(x.line.split(' ').length, 12); assert.equal(x.vol.length, 12);
  x.lifts[2].pick(); x = k.v(); assert.equal(x.sel.name, 'Bench press'); assert.equal(x.sel.v, '66 kg'); assert.equal(x.sel.d4, 'level for 4 weeks'); assert.equal(x.lifts[2].on, 'true'); assert.equal(x.kpis[4].v, 'Holding');
  x.tabs[1].pick(); x = k.v(); assert.equal(x.tb.program, true); assert.equal(x.w5.open, true); assert.equal(x.w4.open, false); assert.equal(x.w5.days.filter((d) => d.status === 'Done').length, 2);
  assert.equal(sum([4, 3, 4, 4, 4, 4, 4, 4, 4, 3, 4].slice(-6)), 23); assert.equal(Math.round((23 / 24) * 100), 96); assert.equal(x.bars.length, 12);
  x.w4.toggle(); x = k.v(); assert.equal(x.w4.open, true); assert.equal(x.w5.open, false); x.w4.toggle(); x = k.v(); assert.equal(x.w4.open, false); assert.equal(x.w5.open, false);

  const p = load('MyProgress'); let y = p.v();
  assert.equal(y.markets.length, 8); assert.equal(y.big, '110 kg'); assert.equal(y.dText, '▲ 9 kg'); assert.equal(y.kpis[1].v, '▲ 9 kg'); assert.equal(y.kpis[2].v, '110 kg'); assert.equal(y.kpis[3].v, '101 kg');
  assert.equal(y.line.split(' ').length, 12); assert.equal(y.open, true); assert.equal(y.sent, false); assert.equal(Math.round(100 * (1 + 3 / 30)), 110); assert.equal(Math.round(122.5 * 1.1), 135); assert.equal(Math.round(60 * 1.1), 66); assert.equal(Math.round(37.5 * 1.1), 41);
  assert.equal(y.markets[0].v, k.v().lifts[0].v); assert.equal(y.markets[5].d, '▼ 3 bpm'); assert.equal(y.markets[5].tone, y.markets[0].tone); assert.equal(y.markets[4].d, '▲ 0.3 h');
  y.markets[7].pick(); y = p.v(); assert.equal(y.big, '68.2 kg'); assert.ok(y.note.startsWith('No verdict')); assert.equal(y.dText, '−0.4 kg'); assert.notEqual(y.dTone, y.markets[0].tone); assert.equal(y.kpis[4].v, 'No verdict');
  y.wins[2].pick(); y = p.v(); assert.equal(y.fromLabel, 'Nine months ago'); assert.equal(y.dText, '−0.7 kg'); y.wins[0].pick(); y = p.v(); assert.equal(y.line.split(' ').length, 5);
  y.tabs[1].pick(); y = p.v(); assert.equal(y.tb.read, true); assert.equal(y.tb.prs, false);
  y.ratings[2].up(); y = p.v(); assert.equal(y.ratings[2].v, '7'); for (let i = 0; i < 12; i++) { y.ratings[2].down(); y = p.v(); } assert.equal(y.ratings[2].v, '1');
  y.send(); y = p.v(); assert.equal(y.sent, true); assert.equal(y.open, false);

  const t = load('MyTeam'); let z = t.v();
  assert.equal(z.kpis[1].v, '$320'); assert.equal(180 + 140, 320); assert.equal(z.maya.stats[3].v, '5 · ▼ 1'); assert.equal(z.rae.stats[3].v, '6 · ▼ 4'); assert.equal(z.maya.stats[4].v, '96%'); assert.equal(z.maya.score, '2,480'); assert.equal(z.rae.score, w.pos.score);
  assert.equal(z.whos[0].on, 'true'); assert.equal(z.slots.length, 5); assert.equal(z.bk.cta, 'Pick a time'); assert.equal(z.bk.asked, false); assert.equal(z.bk.confirms, 'usually within 2 h');
  z.bk.go(); z = t.v(); assert.equal(z.bk.asked, false);
  const slot = z.slots[1].t; z.slots[1].pick(); z = t.v(); assert.equal(z.bk.time, slot); assert.equal(z.bk.cta, 'Request ' + slot); assert.equal(z.slots[1].note, 'Picked ✓');
  z.bk.go(); z = t.v(); assert.equal(z.bk.asked, true); assert.equal(z.bk.confirms, 'asked ✓ · within 2 h'); assert.equal(z.bk.cta, '✓ Asked for ' + slot); assert.equal(z.slots[1].note, 'Asked ✓');
  z.rae.book(); z = t.v(); assert.equal(z.whos[1].on, 'true'); assert.equal(z.bk.who, 'Rae Lindqvist'); assert.equal(z.bk.asked, false); assert.equal(z.bk.cta, 'Pick a time'); assert.equal(z.rae.on, 'true');
  z.whos[0].pick(); z = t.v(); assert.equal(z.bk.asked, true);
  assert.equal(z.ch.w, '64%'); assert.equal(z.watch.length, 2);

  const c = load('MyScore'); let q = c.v();
  assert.equal(sum(q.parts.map((b) => Number(b.v.replace(',', '')))), 2340); assert.equal(sum(q.ledger.map((e) => Number(e.v))), 31); assert.equal(q.chartGain, '▲ 355 points'); assert.equal(q.kpis.length, 6);
  assert.equal(q.ladder.length, 6); assert.equal(q.ladder.filter((l) => l.state === 'You are here').length, 1); assert.equal(q.ladder[3].state, 'You are here'); assert.equal(q.ladder[2].mark, true); assert.equal(q.ladder[1].state, '2,660 to go'); assert.equal(Math.round(((2340 - 2000) / 3000) * 100), 11);
  assert.equal(q.standing[0].name, 'Jo R. · you'); assert.equal(q.standing[0].v, '+31'); assert.equal(q.standing[0].mv, '▲ 2'); assert.equal(q.standing[1].mv, '▼ 1'); assert.equal(q.standing[4].mv, '—');
  q.scopes[2].pick(); q = c.v(); assert.equal(q.standing[4].rank, '212'); assert.equal(q.standing[3].v, ''); assert.equal(q.standing[3].mv, '');
  q.wins[2].pick(); q = c.v(); assert.equal(q.chartGain, '▲ 2,340 points'); q.wins[0].pick(); q = c.v(); assert.equal(q.line.split(' ').length, 5); assert.equal(q.vol.length, 5);
  assert.equal(q.stake.v, '25 pts'); q.stake.up(); q = c.v(); assert.equal(q.acceptLabel, 'Accept at 30 pts'); q.accept(); q = c.v(); assert.equal(q.acceptLabel, '✓ Accepted at 30 pts');
  q.stake.down(); q = c.v(); assert.equal(q.acceptLabel, 'Accept at 25 pts'); for (let i = 0; i < 9; i++) { q.stake.down(); q = c.v(); } assert.equal(q.stake.v, '5 pts');

  // The coach's side says the same about Jo.
  const d = load('Dashboard').v(); const jo = d.clients.find((r) => r.name === 'Jo R.'); assert.equal(jo.week, '2 of 4'); assert.equal(jo.streak, '3 wk');
}
console.log('member pages ok');
console.log('flow pages ok');

// App, member: first open to the Coaches tab, sorted by what they said.
{
  const a = load('AppWelcome'); let v = a.v();
  assert.equal(on(v), 'welcome'); v.ob.toJoin(); v = a.v(); assert.equal(on(v), 'join1');
  v.ob.toJoin2(); v = a.v(); assert.equal(on(v), 'join2'); v.back(); v = a.v(); assert.equal(on(v), 'join1'); v.ob.toJoin2(); v = a.v();
  v.ob.toInbox(); v = a.v(); assert.equal(on(v), 'inbox'); v.ob.toIntent(); v = a.v(); assert.equal(on(v), 'intent');
  assert.ok(v.ob.asking && !v.ob.picked); assert.equal(v.ob.goals.length, 12);
  v.ob.goals.find((g) => g.label === 'Get stronger').pick(); v = a.v(); assert.ok(v.ob.picked); assert.equal(v.ob.identity, 'someone who trains for strength'); assert.equal(v.ob.fits[0].name, 'Maya Okafor'); assert.equal(v.ob.fits[0].fit, '94%');
  v.ob.clearGoal(); v = a.v(); v.ob.goals.find((g) => g.label === 'Run a race').pick(); v = a.v(); assert.notEqual(v.ob.fits[0].name, 'Maya Okafor');
  v.ob.toCoaching(); v = a.v(); assert.equal(on(v), 'coaching'); assert.equal(v.ob.wants.length, 3);
  v.ob.wants[0].pick(); v = a.v(); assert.equal(on(v), 'health');
  v.ob.enter(); v = a.v(); assert.equal(on(v), 'health'); assert.equal(v.ob.nudge, true);
  v.ob.health.flip(); v = a.v(); assert.equal(v.ob.nudge, false); v.ob.enter(); v = a.v();
  assert.equal(on(v), 'coaches'); assert.equal(v.landing.on, true); assert.ok(v.landing.sub.includes('Run a race')); assert.equal(v.canBack, false);
  const fits = v.list.map((c) => parseInt(c.fit, 10)); assert.deepEqual(fits, fits.slice().sort((x, y) => y - x)); assert.ok(v.fitNote.includes('run a race'));
  // The same number on the coach's own page.
  const topName = v.list[0].name, topFit = v.list[0].fit; v.list[0].open(); v = a.v(); assert.equal(v.pf.name, topName); assert.equal(v.pf.fitBig, topFit);
  v.back(); v = a.v(); v.landing.dismiss(); v = a.v(); assert.equal(v.landing.on, false);
  // Not right now skips the health screen; sign in is the other door.
  const q = load('AppQuestions'); v = q.v(); v.ob.toCoaching(); v = q.v(); v.ob.notNow(); v = q.v(); assert.equal(on(v), 'coaches'); assert.ok(v.landing.sub.startsWith('No goal picked yet'));
  const l = load('AppLogin'); v = l.v(); assert.equal(on(v), 'login'); v.ob.signIn(); v = l.v(); assert.equal(on(v), 'board'); assert.equal(v.f.fit, '94% fit for you');
}
// App, coach: what they would keep, seven steps, three boxes, review, two things, live.
{
  const a = load('AppCoachDoor'); let v = a.v();
  assert.equal(on(v), 'coachdoor'); assert.equal(v.cd.big, '$4,560'); v.cd.prices[2].pick(); v = a.v(); assert.equal(v.cd.big, '$' + (250 * 10 + 250 * 24 * 0.85).toLocaleString('en-US'));
  v.cd.asNutri(); v = a.v(); assert.equal(on(v), 'apply'); assert.equal(v.ap.n, '1'); assert.equal(v.ap.kind, 'Nutritionist'); assert.equal(v.ap.isNutri, true); assert.equal(v.ap.cta, 'Continue');
  v.ap.roles[0].pick(); v = a.v(); assert.equal(v.ap.kind, 'Trainer'); assert.equal(v.ap.specs[0].label, 'Strength & Powerlifting');
  const names = ['You', 'Credentials', 'Documents', 'Specialty', 'Rates', 'Review'];
  for (let i = 0; i < 6; i++) { v.ap.next(); v = a.v(); assert.equal(v.ap.n, String(i + 2)); assert.equal(v.ap.cta, i < 5 ? 'Next: ' + names[i + 1] : 'Send application'); }
  assert.ok(v.ap.is.review); v.back(); v = a.v(); assert.ok(v.ap.is.rates); assert.equal(on(v), 'apply');
  v.ap.caps[3].pick(); v = a.v(); assert.equal(v.ap.keepBig, '$' + (250 * 40 * 0.85).toLocaleString('en-US')); v.ap.next(); v = a.v();
  v.ap.next(); v = a.v(); assert.equal(on(v), 'apply'); assert.equal(v.ap.nudge, true);
  v.ap.a1.flip(); v = a.v(); v.ap.a2.flip(); v = a.v(); v.ap.next(); v = a.v(); assert.equal(on(v), 'apply');
  v.ap.a3.flip(); v = a.v(); v.ap.next(); v = a.v(); assert.equal(on(v), 'sent'); assert.equal(v.rd.stages.length, 4); assert.equal(v.rd.stages[0].mark, '✓');
  v.rd.approve(); v = a.v(); assert.equal(on(v), 'ready'); assert.ok(v.rd.waiting && !v.rd.live); assert.equal(v.rd.leftLine, 'two things left'); assert.ok(v.rd.rows[0].sub.includes('$250')); assert.equal(v.rd.rows[0].hasAct, false);
  v.rd.rows[1].go(); v = a.v(); assert.equal(v.rd.leftLine, 'one thing left'); assert.ok(v.rd.waiting);
  v.rd.rows[2].go(); v = a.v(); assert.ok(v.rd.live && !v.rd.waiting); assert.ok(v.rd.liveText.includes('40 clients at $250'));
  v.rd.toList(); v = a.v(); assert.equal(on(v), 'addclient'); v.ad.add(); v = a.v(); assert.equal(v.ad.count, '17 listed · 0% fee'); v.back(); v = a.v(); assert.equal(on(v), 'ready');
  v.rd.toNew(); v = a.v(); assert.equal(on(v), 'coach'); assert.equal(v.pf.name, 'Nadia Chen');
}
// App, coach: Clients add up and open; Business lives under Me and its money adds up.
{
  const a = load('AppDash'); let v = a.v();
  v.nav.clients(); v = a.v(); assert.equal(on(v), 'clients'); assert.equal(v.cl.rows.length, 12); assert.equal(v.cl.rows.filter((r) => r.hasHead).length, 3); assert.equal(v.cl.rows[0].name, 'Dana K.');
  v.cl.views[1].pick(); v = a.v(); assert.equal(v.cl.rows.length, 6); assert.ok(v.cl.more && !v.cl.rows.some((r) => r.hasHead));
  v.cl.views[2].pick(); v = a.v(); assert.equal(v.cl.rows.length, 0); assert.ok(v.cl.none);
  v.cl.views[3].pick(); v = a.v(); assert.equal(v.cl.rows.length, 18); assert.equal(v.cl.rows.filter((r) => r.from === 'Your list · 0%').length, 6);
  v.cl.rows.find((r) => r.name === 'Jo R.').open(); v = a.v(); assert.equal(on(v), 'client'); assert.equal(v.cx.name, 'Jo R.'); assert.equal(v.cx.stats[2].v, '0%'); assert.equal(v.cx.bars.length, 12);
  v.back(); v = a.v(); assert.equal(on(v), 'clients'); v.cl.add(); v = a.v(); assert.equal(on(v), 'addclient'); assert.equal(v.ad.count, '16 listed · 0% fee');
  v.nav.mypage(); v = a.v(); v.nav.business(); v = a.v(); assert.equal(on(v), 'business'); assert.ok(v.bz.money && !v.bz.plan);
  assert.equal(4080 - 612 + 1992, 5460); assert.equal(v.bz.payouts.reduce((s, p) => s + Number(p.v.replace(/[$,]/g, '')), 0), 5460);
  v.bz.tabs[1].pick(); v = a.v(); assert.ok(v.bz.plan); assert.equal(v.bz.planBig, '$6,072'); v.bz.levers[2].pick(); v = a.v(); assert.equal(v.bz.planBig, '$6,684'); assert.equal(v.bz.planBest, 'This is the lever that moves it most.');
  v.bz.tabs[2].pick(); v = a.v(); assert.equal(v.bz.sources.reduce((s, b) => s + parseInt(b.v, 10), 0), 38); assert.equal(v.bz.rank, '5');
  v.back(); v = a.v(); assert.equal(on(v), 'mypage'); v.back(); v = a.v(); assert.equal(on(v), 'dash');
  const b = load('AppBusiness'); v = b.v(); assert.equal(on(v), 'business'); v.back(); v = b.v(); assert.equal(on(v), 'mypage');
}
console.log('app ways in ok');

// App, member's own tabs, full trading treatment: Jo's ticker, orders, fills, positions.
{
  const a = load('AppHome'); let v = a.v();
  assert.equal(on(v), 'home'); assert.equal(v.jt.length, 7); assert.equal(v.jt[0].mv, '▲31'); assert.equal(v.jt[4].tone, 'var(--coral)'); assert.equal(v.jt[6].v, '1 of 38');
  assert.ok(v.mh.is.orders); assert.equal(v.mh.orders.length, 5); assert.equal(v.mh.orders.reduce((n, o) => n + (parseInt(o.pts, 10) || 0), 0), 16);
  assert.equal(v.jc.line.split(' ').length, 12); assert.ok(v.jc.span.includes('355')); v.jc.frames[0].pick(); v = a.v(); assert.ok(v.jc.span.startsWith('▲ 31')); assert.equal(v.jc.bars.length, 4);
  assert.equal(v.mh.pledgeLabel, 'I’ll train today →'); v.mh.pledge(); v = a.v(); assert.equal(v.mh.pledgeLabel, '✓ Planned');
  assert.equal(v.mh.orders[2].sub, '1.5 of 2.5 L'); v.mh.orders[2].go(); v = a.v(); assert.equal(v.mh.orders[2].sub, '1.75 of 2.5 L'); assert.equal(v.mh.orders[2].w, '70%');
  v.mh.tabs[1].pick(); v = a.v(); assert.ok(v.mh.is.fills); assert.equal(v.jf.reduce((n, f) => n + parseInt(f.pts, 10), 0), 31); assert.equal(2340 - 2309, 31); assert.equal(2340 - 1985, 355);
  v.mh.tabs[2].pick(); v = a.v(); assert.ok(v.mh.is.pos); assert.equal(v.jp.length, 2); assert.ok(v.jp[0].plan.includes('$180')); assert.ok(v.jp[1].plan.includes('$140')); assert.equal(v.jp[0].score, '2,480');
  v.jp[1].open(); v = a.v(); assert.equal(on(v), 'coach'); assert.equal(v.pf.name, 'Rae Lindqvist'); v.back(); v = a.v(); assert.equal(on(v), 'home');
  v.mh.tabs[0].pick(); v = a.v(); v.mh.orders[0].go(); v = a.v(); assert.equal(on(v), 'train');
  assert.equal(v.mt.big, '110 kg'); assert.equal(v.mt.lifts.length, 4); assert.equal(v.mt.moves.length, 5); assert.equal(v.mt.moves[0].load, '85 kg'); assert.equal(v.lc.line.split(' ').length, 12);
  v.mt.lifts[1].pick(); v = a.v(); assert.equal(v.mt.big, '135 kg'); v.mt.lifts[2].pick(); v = a.v(); assert.equal(v.mt.mv, 'No change this week');
  v.mt.start(); v = a.v(); assert.equal(v.mt.startLabel, '✓ Session open');
  v.nav.eat(); v = a.v(); assert.equal(on(v), 'eat'); assert.equal(v.me2.big, '2 / 4'); assert.equal(v.me2.left, '950'); assert.equal(520 + 680, 1200); assert.equal(v.me2.book[1].filled, '82 g'); assert.equal(v.me2.book[1].left, '58 g');
  assert.deepEqual(v.me2.menu.map((m) => m.tag), ['Filled', 'Filled', 'Open', 'Planned']); assert.equal(v.me2.menu.reduce((n, m) => n + Number(m.kcal), 0), 2150);
  v.me2.log(); v = a.v(); assert.equal(v.me2.big, '3 / 4'); assert.equal(v.me2.left, '640'); assert.equal(v.me2.menu[2].tag, 'Filled');
  v.nav.home(); v = a.v(); assert.ok(v.mh.orders[1].sub.startsWith('3 of 4'));
  v.nav.me(); v = a.v(); assert.equal(on(v), 'me'); assert.ok(v.mm.is.pos); assert.equal(v.mm.alloc.reduce((n, x) => n + parseInt(x.v, 10), 0), 31);
  v.mm.tabs[1].pick(); v = a.v(); assert.ok(v.mm.is.ledger); v.mm.tabs[2].pick(); v = a.v(); assert.ok(v.mm.is.stake); assert.equal(v.mm.stake[0].v, '2 of 3'); v.mm.accept(); v = a.v(); assert.equal(v.mm.acceptLabel, '✓ Accepted for next week');
  v.ob.toCoachDoor(); v = a.v(); assert.equal(on(v), 'coachdoor'); v.back(); v = a.v(); assert.equal(on(v), 'me');
  // The same Jo on the coach's side.
  const c = load('AppClients'); let w = c.v(); const jo = w.cl.rows.find((r) => r.name === 'Jo R.'); assert.equal(jo.kept, '96%'); jo.open(); w = c.v(); assert.equal(w.cx.stats[1].v, '$180');
}
console.log('member tabs ok');

// App, Chat: the places, the Wall's filters, Team's threads, and the thread with Maya.
{
  const a = load('AppChat'); let v = a.v();
  assert.equal(on(v), 'chat'); assert.ok(v.ch.is.wall && !v.ch.sheet); assert.equal(v.ch.place, 'The Wall'); assert.equal(v.ch.elsewhere, '1 unread elsewhere');
  assert.equal(v.ch.posts.length, 6); assert.equal(v.ch.posts[0].who, 'Jo Rivera'); v.ch.posts[0].like(); v = a.v(); assert.equal(v.ch.posts[0].likes, '15');
  v.ch.types[2].pick(); v = a.v(); assert.equal(v.ch.posts.length, 1); v.ch.lenses[1].pick(); v = a.v(); v.ch.types[5].pick(); v = a.v(); assert.ok(v.ch.noPosts);
  v.ch.boost(); v = a.v(); assert.equal(v.ch.boostLabel, '✓ Boost sent');
  v.ch.flipSheet(); v = a.v(); assert.ok(v.ch.sheet); assert.equal(v.ch.places.length, 5); assert.equal(v.ch.places[3].tag, '1 new');
  v.ch.places[3].pick(); v = a.v(); assert.ok(v.ch.is.team && !v.ch.sheet); assert.equal(v.ch.threadCount, '3 threads'); assert.equal(v.ch.threads[0].badge, '1 new');
  v.ch.who[2].pick(); v = a.v(); assert.equal(v.ch.threadCount, '1 thread'); v.ch.who[1].pick(); v = a.v(); assert.equal(v.ch.threads.length, 2);
  v.ch.threads[0].open(); v = a.v(); assert.equal(on(v), 'thread'); assert.equal(v.th.msgs.length, 4); assert.ok(v.th.msgs[3].text.includes('85 kg')); assert.equal(v.th.msgs.filter((m) => m.hasDay).length, 2);
  v.th.send(); v = a.v(); assert.equal(v.th.msgs.length, 5); assert.equal(v.th.sendLabel, 'Undo');
  v.back(); v = a.v(); assert.equal(on(v), 'chat'); assert.equal(v.ch.threads[0].badge, ''); assert.ok(v.ch.threads[0].last.startsWith('You:')); assert.equal(v.ch.elsewhere, 'you are here');
  v.ch.flipSheet(); v = a.v(); v.ch.places[4].pick(); v = a.v(); assert.ok(v.ch.is.channels); v.ch.channels[1].join(); v = a.v(); assert.equal(v.ch.channels[1].joinLabel, '✓ Joined');
  v.ch.flipSheet(); v = a.v(); v.ch.places[1].pick(); v = a.v(); assert.ok(v.ch.is.other);
  // Home's Message opens the same thread, and Back returns to Home.
  const h = load('AppHome'); let w = h.v(); w.mh.toThread(); w = h.v(); assert.equal(on(w), 'thread'); w.back(); w = h.v(); assert.equal(on(w), 'home'); w.nav.chat(); w = h.v(); assert.equal(on(w), 'chat');
  const t = load('AppThread'); w = t.v(); assert.equal(on(w), 'thread'); w.back(); w = t.v(); assert.equal(on(w), 'chat');
}
console.log('chat ok');
