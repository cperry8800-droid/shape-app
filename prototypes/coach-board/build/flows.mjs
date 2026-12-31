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
// Website: Find a coach. The best fit first and a short list by fit, the same as the phone's Coaches tab.
{
  const a = load('Main'); let v = a.v();
  assert.equal(v.f.name, 'Maya Okafor'); assert.equal(v.f.kick, 'Your best fit · 94% fit for you'); assert.ok(v.f.toMaya && !v.f.hasOffer);
  assert.deepEqual(v.f.three.map((s) => s.v), ['$120', '9.9 / 10', '4 left']);
  assert.deepEqual(v.short.map((c) => c.name), ['Leo Martins', 'Tomás Reyes', 'Diego Alvarez', 'Rae Lindqvist']);
  assert.deepEqual(v.short.map((c) => c.fit), ['88%', '81%', '62%', '58%']); assert.equal(v.short[3].facts, '$140 a month · 2 spots left');
  const ph = load('Phone').v(); assert.equal(ph.f.name, v.f.name); assert.deepEqual(ph.f.three, v.f.three);
  assert.deepEqual(ph.short.map((c) => [c.name, c.role, c.facts, c.fit]), v.short.map((c) => [c.name, c.role, c.facts, c.fit]));
  assert.equal(v.f.cta, 'Book free intro · Sat 9:00 am'); v.f.book(); v = a.v(); assert.equal(v.f.cta, '✓ Intro booked · Sat 9:00 am'); assert.equal(v.f.booked, 'true');
  assert.equal(v.f.saveLabel, '★ Saved'); v.f.save(); v = a.v(); assert.equal(v.f.saveLabel, '☆ Save');
  v.short[0].pick(); v = a.v(); assert.equal(v.f.name, 'Leo Martins'); assert.equal(v.f.kick, '88% fit for you'); assert.ok(!v.f.toMaya);
  assert.equal(v.short[0].name, 'Maya Okafor'); assert.equal(v.f.cta, 'Book free intro · Mon 7:30 am');
  assert.equal(load('Light').v().f.name, 'Maya Okafor');
}
{
  // A coach's page says what the phone's says: the same six facts, fit, results and booking words.
  const facts = (l) => l.map((x) => [x.k, x.v, x.sub, x.tone]);
  const rows3 = (l) => l.map((x) => [x.a, x.b, x.c]);
  const fits = (l) => l.map((x) => [x.mark, x.t]);
  const kvs = (l) => l.map((x) => [x.k, x.v]);
  const pm = load('Profile'); let v = pm.v(); const am = load('AppProfile'); let w = am.v();
  assert.equal(v.pf.name, 'Maya Okafor'); assert.equal(v.acc, '#e07a5f'); assert.equal(v.cover, true); assert.ok(!v.pf.hasOffer);
  assert.deepEqual(facts(v.pf.stats).map((f) => f[0] + ' ' + f[1] + ' ' + f[2]), ['Price $120 per session', 'Clients 38 of 42 spots', 'Rating 9.9/10 284 reviews', 'Shape Score 2,480 Elite', 'Replies in ~2 h typically', 'Clients stay 7 mo on average']);
  assert.deepEqual(facts(v.pf.stats), facts(w.pf.stats)); assert.deepEqual(fits(v.pf.fitRows), fits(w.pf.fitRows)); assert.deepEqual(rows3(v.pf.results), rows3(w.pf.results));
  assert.equal(v.pf.fitBig, '94%'); assert.equal(v.pf.fitBig, w.pf.fitBig); assert.equal(v.pf.why, w.pf.why); assert.equal(v.pf.role, w.pf.role); assert.equal(v.pf.fit, w.pf.fit);
  assert.equal(v.tk.spots, '4 spots left of 42'); assert.deepEqual(v.tk.slots.map((x) => x.label), w.pf.slots.map((x) => x.label));
  assert.deepEqual(kvs(v.tk.lines), kvs(w.bk.lines)); assert.equal(v.tk.fine, w.bk.fine); assert.equal(v.tk.confirmTitle, w.bk.confirmTitle); assert.equal(v.tk.confirmCta, w.bk.confirmCta);
  assert.equal(v.pf.saveLabel, '★ Saved'); v.pf.save(); v = pm.v(); assert.equal(v.pf.saveLabel, '☆ Save');
  // Book an intro: pick a time, check it, done; cancelling comes back to the start.
  assert.ok(v.tk.pick && v.tk.modesOn && v.tk.slotsOn); assert.equal(v.tk.cta, 'Book free intro · Sat 9:00 am');
  v.tk.slots[1].pick(); v = pm.v(); const t1 = v.tk.slots[1].label; assert.equal(v.tk.slots[1].on, 'true'); assert.equal(v.tk.cta, 'Book free intro · ' + t1);
  v.tk.next(); v = pm.v(); assert.ok(v.tk.confirm && !v.tk.pick); assert.equal(v.tk.confirmTitle, 'Free intro with Maya, ' + t1); assert.equal(v.tk.lines[2].v, 'Nothing');
  v.tk.confirmGo(); v = pm.v(); assert.ok(v.tk.done); assert.equal(v.tk.doneTag, 'Intro booked'); assert.equal(v.tk.doneTitle, t1 + ' with Maya');
  v.tk.cancel(); v = pm.v(); assert.ok(v.tk.pick); v.pf.toggleAlert(); v = pm.v(); assert.equal(v.pf.alertLabel, '✓ Alert on');
  // The coach who just listed: the launch offer, no results yet, and paying to start.
  const n = load('ProfileNew'); v = n.v(); am.c.state = { coach: 'nadia' }; w = am.v();
  assert.equal(v.pf.name, 'Nadia Chen'); assert.equal(v.acc, '#d8b25a'); assert.equal(v.pf.fitBig, '44%'); assert.ok(v.pf.hasOffer); assert.equal(v.pf.offer, w.pf.offer);
  assert.equal(v.pf.stats[0].v, '$95'); assert.equal(v.pf.stats[2].v, 'New'); assert.equal(v.pf.stats[5].sub, 'Too early to say'); assert.equal(v.pf.results.length, 0); assert.ok(v.pf.noResults);
  assert.deepEqual(facts(v.pf.stats), facts(w.pf.stats)); assert.deepEqual(fits(v.pf.fitRows), fits(w.pf.fitRows)); assert.equal(v.pf.why, w.pf.why);
  assert.equal(v.tk.price, '$95'); assert.equal(v.tk.per, 'per month · launch offer'); assert.equal(v.tk.spots, '8 spots left of 10');
  v.tk.modes[1].pick(); v = n.v(); assert.ok(!v.tk.slotsOn); assert.equal(v.tk.cta, 'Start coaching · $95 a month'); v.tk.next(); v = n.v(); assert.equal(v.tk.confirmCta, 'Pay $95 and start');
  v.tk.confirmGo(); v = n.v(); assert.equal(v.tk.doneTitle, 'Nadia is your coach');
  // Compare is the phone's table, line for line.
  const cw = load('Compare'); v = cw.v(); const ca = load('AppCompare'); w = ca.v();
  const lines = (l) => l.map((r) => [r.k, r.a, r.b, r.aTone, r.bTone]);
  assert.equal(v.rows.length, 9); assert.deepEqual(lines(v.rows), lines(w.cp.rows)); assert.deepEqual(v.picks.map((x) => [x.label, x.on]), w.cp.picks.map((x) => [x.label, x.on || (x.bd === 'var(--teal)' ? 'true' : 'false')]));
  assert.equal(v.a.name, 'Maya Okafor'); assert.equal(v.b.name, 'Leo Martins'); assert.equal(v.rows[0].a, '94% ✓'); assert.equal(v.rows[1].b, '$105/session ✓');
  assert.ok(v.sides[0].toMaya && v.sides[1].noPage);
  // A third coach picked takes the place of the first, on both.
  v.picks[8].pick(); v = cw.v(); w.cp.picks[8].pick(); w = ca.v(); assert.equal(v.a.name, 'Leo Martins'); assert.equal(v.b.name, 'Nadia Chen'); assert.ok(v.sides[1].toNadia); assert.deepEqual(lines(v.rows), lines(w.cp.rows));
  assert.equal(v.rows[1].a, '$105/session'); assert.equal(v.rows[1].b, '$95/month'); v.picks[1].pick(); v = cw.v(); assert.equal(v.a.name, 'Leo Martins');
  // Make it yours: the phone's photos, colours and five switches; a switch takes its fact off the page.
  const mw = load('Customize'); v = mw.v(); w = load('AppMyPage').v();
  assert.deepEqual(v.my.toggles.map((g) => g.label), w.my.toggles.map((g) => g.label)); assert.deepEqual(v.my.swatches.map((x) => [x.hex, x.name]), w.my.swatches.map((x) => [x.hex, x.name]));
  assert.equal(v.my.stats.length, 6); assert.ok(v.my.resultsOn && v.my.cov.a); assert.equal(v.acc, '#e07a5f'); assert.equal(v.my.saveLabel, 'Save');
  v.my.toggles[1].flip(); v = mw.v(); assert.equal(v.my.toggles[1].on, 'false'); assert.deepEqual(v.my.stats.map((x) => x.k), ['Price', 'Clients', 'Rating', 'Replies in', 'Clients stay']);
  v.my.toggles[0].flip(); v = mw.v(); v.my.toggles[2].flip(); v = mw.v(); assert.deepEqual(v.my.stats.map((x) => x.k), ['Price', 'Rating', 'Replies in', 'Clients stay']); assert.ok(!v.my.resultsOn);
  v.my.swatches[2].pick(); v = mw.v(); assert.equal(v.acc, '#d8b25a'); v.my.set.none(); v = mw.v(); assert.ok(!v.my.cov.any); assert.equal(v.my.on.none, 'true');
  v.my.save(); v = mw.v(); assert.equal(v.my.saveLabel, '✓ Saved'); v.my.set.b(); v = mw.v(); assert.equal(v.my.saveLabel, 'Save');
  // All coaches is the phone's list, in the phone's three orders.
  const c = load('Coaches'); v = c.v(); const pc = load('Phone'); w = pc.v();
  const list = (l) => l.map((x) => [x.name, x.role, x.facts, x.fit]);
  assert.equal(v.list.length, 9); assert.deepEqual(v.sorts.map((x) => x.label), w.sorts.map((x) => x.label)); assert.equal(v.list.filter((x) => x.plain).length, 7);
  for (const i of [0, 1, 2]) { v.sorts[i].pick(); v = c.v(); w.sorts[i].pick(); w = pc.v(); assert.deepEqual(list(v.list), list(w.list)); }
  assert.equal(v.list[0].name, 'Nadia Chen'); v.sorts[1].pick(); v = c.v(); assert.equal(v.list[8].name, 'Priya Natarajan');
}
console.log('flows ok');

// Leaderboard, Challenges, Saved, What's on, a program and Coach on Shape say what the phone's screens say.
{
  let a = load('Leaderboard'), v = a.v(), p = load('AppLeaderboard'), w = p.v();
  const rank = (l) => l.map((r) => [r.rank, r.name, r.sub, r.val, r.star]);
  for (const i of [0, 1, 2]) { v.periods[i].pick(); v = a.v(); w.lb.periods[i].pick(); w = p.v(); assert.equal(v.rows.length, 12); assert.deepEqual(rank(v.rows), rank(w.lb.rows)); assert.equal(v.head, w.lb.head); assert.equal(v.count, w.lb.count); }
  assert.equal(v.rows[0].name, 'Tomás Reyes'); assert.equal(v.rows[0].val, '7,980 pts');
  v.flipOnly(); v = a.v(); assert.equal(v.rows.length, 3); assert.ok(v.rows.every((r) => r.star === '★'));
  for (const left of [2, 1, 0]) { v.rows[0].save(); v = a.v(); assert.equal(v.rows.length, left); } assert.ok(v.none);
  a = load('Challenges'); v = a.v(); w = load('AppChallenges').v();
  const ch = (k) => [k.title, k.coach, k.people, k.clock];
  assert.deepEqual(ch(v.f), ch(w.chl.f)); assert.deepEqual(v.rows.map(ch), w.chl.rows.map(ch)); assert.equal(v.f.progress, '2,870 of 3,000 sessions, together');
  v.f.join(); v = a.v(); assert.equal(v.f.joinLabel, '✓ You’re in'); assert.equal(v.f.people, '234 joined'); v.rows[1].join(); v = a.v(); assert.equal(v.rows[1].joinShort, '✓ In');
  a = load('Saved'); v = a.v(); p = load('Phone'); p.v().nav.watch(); w = p.v();
  assert.deepEqual(v.coaches.map((c) => [c.name, c.sub]), w.wt.coaches.map((c) => [c.name, c.sub])); assert.deepEqual(v.notes.map((n) => [n.title, n.sub]), w.wt.notes.map((n) => [n.title, n.sub]));
  v.coaches[0].save(); v = a.v(); assert.equal(v.coaches.length, 2); v.notes[0].off(); v = a.v(); assert.equal(v.notes.length, 1); v.notes[0].off(); v = a.v(); assert.ok(v.noNotes);
  v.coaches[0].save(); v = a.v(); v.coaches[0].save(); v = a.v(); assert.ok(v.noCoaches);
  a = load('Calendar'); v = a.v(); p = load('AppCalendar'); w = p.v();
  const ev = (e) => [e.time, e.kind, e.title, e.coach, e.note, e.remLabel];
  assert.deepEqual(v.events.map(ev), w.cal.events.map(ev)); v.two[1].pick(); v = a.v(); w.cal.two[1].pick(); w = p.v(); assert.equal(v.events.length, 4); assert.deepEqual(v.events.map(ev), w.cal.events.map(ev));
  v.events[1].remind(); v = a.v(); assert.equal(v.events[1].remLabel, '✓ Set');
  a = load('Program'); v = a.v(); p = load('AppProfile'); w = p.v(); w.pf.results[0].toProg(); w = p.v();
  assert.equal(v.name, w.pg.name); assert.equal(v.meta, w.pg.meta); assert.equal(v.buyLabel, w.pg.buyLabel); assert.deepEqual(v.facts, w.pg.facts);
  assert.deepEqual(v.moves.map((m) => [m.hasHead, m.head, m.name, m.sets]), w.pg.moves.map((m) => [m.hasHead, m.head, m.name, m.sets])); assert.deepEqual(v.results.map((r) => [r.a, r.c]), w.pg.results.map((r) => [r.a, r.c]));
  v.buy(); v = a.v(); assert.equal(v.buyLabel, '✓ It is in your Train tab');
  a = load('Earn'); v = a.v(); p = load('AppCoachDoor'); w = p.v();
  for (const i of [0, 1, 2]) { v.prices[i].pick(); v = a.v(); w.cd.prices[i].pick(); w = p.v(); assert.equal(v.big, w.cd.big); assert.deepEqual(v.lines.map((x) => [x.k, x.v]), w.cd.lines.map((x) => [x.k, x.v])); }
  v.prices[1].pick(); v = a.v(); assert.equal(v.big, '$4,560');
}
{
  let a, v;
  // App: the leaderboard opens any coach it ranks, and a joined challenge shows in Saved.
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
  v.todo[0].go(); v = a.v(); assert.equal(v.readyTitle, 'One thing left before you list.'); v.todo[1].go(); v = a.v(); assert.equal(v.listLabel, 'List my page');
  v.list(); v = a.v(); assert.equal(on(v), 'live'); assert.ok(v.liveText.includes('40 clients at $250')); assert.ok(v.stages.every((s) => s.mark === '✓'));
}
// Clients: the phone's list. A view narrows it, and the card beside it follows the row picked.
{
  const a = load('Clients'); let v = a.v();
  assert.deepEqual(v.views.map((s) => s.label), ['Needs you · 12', 'On track · 26', 'All · 38']); assert.equal(v.rows.length, 12); assert.equal(v.more, false);
  assert.deepEqual(v.rows.filter((r) => r.hasHead).map((r) => r.head), ['Reach out today', 'This week', 'New clients']); assert.equal(v.cx.name, 'Dana K.');
  const ph = load('AppClients').v(); assert.deepEqual(ph.cl.views.map((s) => s.label), v.views.map((s) => s.label)); assert.deepEqual(ph.cl.rows.map((r) => [r.name, r.why]), v.rows.map((r) => [r.name, r.why]));
  v.rows[1].open(); v = a.v(); assert.equal(v.cx.name, 'Jo R.'); assert.equal(v.cx.stats[2].v, '0%'); assert.equal(v.rows[1].on, 'true'); assert.equal(v.cx.lines[3].v, 'Your own list · 0% fee');
  v.views[1].pick(); v = a.v(); assert.equal(v.rows.length, 6); assert.equal(v.more, true); assert.equal(6 + 20, 26);
  v.views[2].pick(); v = a.v(); assert.equal(v.rows.length, 18); assert.equal(12 + 26, 38);
}
// Business: the money adds up, and it is the phone's.
{
  const v = load('Business').v(); const n = (s) => Number(s.replace('−', '-').replace(/[$,]/g, ''));
  assert.equal(v.lines.reduce((s, x) => s + n(x.v), 0), 5460); assert.equal(Math.round(4080 * 0.15), 612); assert.equal(22 + 16, 38);
  assert.equal(v.payouts.reduce((s, p) => s + n(p.v), 0), 5460);
  const ph = load('AppBusiness').v(); assert.deepEqual(ph.bz.lines.map((x) => x.v), v.lines.map((x) => x.v)); assert.deepEqual(ph.bz.payouts.map((p) => p.v), v.payouts.map((p) => p.v));
}
// The member's pages are the phone's tabs on a wide screen: the same figures on both, and each page's one action works.
{
  const ph = load('AppHome').v();
  const a = load('MyToday'); let v = a.v();
  assert.equal(v.items.length, 4); assert.deepEqual(v.items.map((x) => [x.who, x.when, x.title, x.pr]), ph.fd.items.map((x) => [x.who, x.when, x.title, x.pr]));
  assert.deepEqual(v.items.map((x) => [x.k1, x.v1, x.k2, x.v2, x.k3, x.v3]), ph.fd.items.map((x) => [].concat.apply([], x.stats.map((s) => [s.k, s.v]))));
  assert.equal(v.items[0].boosts, '14 boosts'); v.items[0].boost(); v = a.v(); assert.equal(v.items[0].boosts, '15 boosts'); assert.equal(v.items[0].on, 'true');
  assert.equal(v.days.map((d) => d.dow).join(''), 'MTWTFSS'); assert.equal(v.days.filter((d) => d.bg !== 'transparent').length, 2);
  const k = load('MyWorkouts').v();
  assert.deepEqual(k.moves, ph.mt.moves); assert.deepEqual(k.lifts, ph.mt.lifts); assert.deepEqual(k.deck, ph.mt.deck); assert.deepEqual(k.lifts.map((l) => l.c), ['110 kg', '135 kg', '66 kg', '41 kg']);
  const n = load('MyNutrition'); let w = n.v();
  assert.equal(w.big, '2 of 4 meals'); assert.equal(w.left, '950'); assert.equal(w.big, ph.me2.big); assert.equal(w.left, ph.me2.left);
  assert.deepEqual(w.menu.map((m) => [m.slot, m.time, m.what]), ph.me2.menu.map((m) => [m.slot, m.time, m.what]));
  w.menu.find((m) => m.next).log(); w = n.v(); assert.equal(w.big, '3 of 4 meals'); assert.equal(w.left, '640'); assert.equal(w.w, '75%'); assert.ok(!w.menu.some((m) => m.next));
  const m = load('Me').v();
  assert.deepEqual(m.week, ph.mm.week); assert.deepEqual(m.week.map((s) => s.v), ['2 of 4', '1 h 56', '11,300 kg']); assert.deepEqual(m.bars, ph.mm.bars); assert.deepEqual(m.recent, ph.mm.recent);
  assert.equal(5840 + 5460, 11300);

  // The coach's Today is the phone's too, and says the same about Jo.
  const d = load('Dashboard'); let x = d.v(); const pd = load('AppDash').v();
  assert.deepEqual(x.three, pd.dn.three); assert.deepEqual(x.three.map((s) => s.v), ['38 of 42', '3', '6']);
  assert.deepEqual(x.todo.map((t) => [t.t, t.s]), pd.ds.todo.map((t) => [t.t, t.s])); assert.deepEqual(x.needs.map((r) => [r.name, r.why]), pd.dn.needs.map((r) => [r.name, r.why]));
  assert.deepEqual(x.feed.map((r) => [r.who, r.what]), pd.dn.feed.map((r) => [r.who, r.what])); assert.ok(x.feed[0].what.includes('100 kg × 3'));
  x.feed[0].boost(); x = d.v(); assert.equal(x.feed[0].heart, '♥');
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
  v.cl.views[2].pick(); v = a.v(); assert.equal(v.cl.rows.length, 18); assert.equal(v.cl.rows.filter((r) => r.from === 'Your list · 0%').length, 6);
  v.cl.rows.find((r) => r.name === 'Jo R.').open(); v = a.v(); assert.equal(on(v), 'client'); assert.equal(v.cx.name, 'Jo R.'); assert.equal(v.cx.stats[2].v, '0%'); assert.equal(v.cx.bars.length, 12);
  v.back(); v = a.v(); assert.equal(on(v), 'clients'); v.cl.add(); v = a.v(); assert.equal(on(v), 'addclient'); assert.equal(v.ad.count, '16 listed · 0% fee');
  v.nav.mypage(); v = a.v(); v.nav.business(); v = a.v(); assert.equal(on(v), 'business'); assert.equal(v.bz.lines.length, 3);
  assert.equal(4080 - 612 + 1992, 5460); assert.equal(v.bz.payouts.reduce((s, p) => s + Number(p.v.replace(/[$,]/g, '')), 0), 5460);
  v.back(); v = a.v(); assert.equal(on(v), 'mypage'); v.back(); v = a.v(); assert.equal(on(v), 'dash');
  const b = load('AppBusiness'); v = b.v(); assert.equal(on(v), 'business'); v.back(); v = b.v(); assert.equal(on(v), 'mypage');
}
console.log('app ways in ok');

// App, member's own tabs as a Strava for the gym: a feed, one thing up next, one job a tab.
{
  const a = load('AppHome'); let v = a.v();
  assert.equal(on(v), 'home'); assert.equal(v.fd.items.length, 4); assert.equal(v.fd.items[0].who, 'Jo Rivera'); assert.ok(v.fd.items.every((x) => x.stats.length === 3));
  assert.equal(v.fd.items.filter((x) => x.hasPr).length, 1); assert.equal(v.fd.items[0].pr, 'Squat · 100 kg × 3');
  v.fd.items[1].boost(); v = a.v(); assert.equal(v.fd.items[1].boosts, '7 boosts'); v.fd.lenses[1].pick(); v = a.v(); assert.equal(v.fd.items.length, 1);
  assert.equal(v.mw.days.length, 7); assert.equal(v.mw.days.filter((d) => d.bg !== 'transparent').length, 2);
  v.nav.train(); v = a.v(); assert.equal(on(v), 'train'); assert.equal(v.mt.moves.length, 5); assert.ok(v.mt.moves[0].sets.includes('85 kg')); assert.equal(v.mt.lifts[0].c, '110 kg');
  v.mt.start(); v = a.v(); assert.equal(v.mt.startLabel, '✓ Recording');
  v.mh.toThread(); v = a.v(); assert.equal(on(v), 'thread'); v.back(); v = a.v(); assert.equal(on(v), 'train');
  v.nav.eat(); v = a.v(); assert.equal(v.me2.big, '2 of 4 meals'); assert.equal(v.me2.left, '950'); assert.equal(v.me2.menu.filter((m) => m.next).length, 1);
  v.me2.log(); v = a.v(); assert.equal(v.me2.big, '3 of 4 meals'); assert.equal(v.me2.left, '640'); assert.equal(v.me2.menu.filter((m) => m.next).length, 0);
  v.nav.me(); v = a.v(); assert.equal(on(v), 'me'); assert.equal(v.mm.bars.length, 12); assert.equal(v.mm.week[0].v, '2 of 4'); assert.equal(5460 + 5840, 11300);
  v.mm.coaches[1].open(); v = a.v(); assert.equal(v.pf.name, 'Rae Lindqvist'); v.back(); v = a.v(); assert.equal(on(v), 'me');
  v.ob.toCoachDoor(); v = a.v(); assert.equal(on(v), 'coachdoor'); v.back(); v = a.v(); assert.equal(on(v), 'me');
  const c = load('AppClients'); let w = c.v(); const jo = w.cl.rows.find((r) => r.name === 'Jo R.'); assert.equal(jo.kept, '96%');
}
console.log('member tabs ok');

// App, Chat: now only messages and channels; the feed lives on Home.
{
  const a = load('AppChat'); let v = a.v();
  assert.equal(on(v), 'chat'); assert.ok(v.ch.is.team && !v.ch.is.wall); assert.equal(v.ch.place, 'Messages'); assert.equal(v.ch.threadCount, '3 threads'); assert.equal(v.ch.threads[0].badge, '1 new');
  v.ch.who[2].pick(); v = a.v(); assert.equal(v.ch.threadCount, '1 thread'); v.ch.who[0].pick(); v = a.v();
  v.ch.threads[0].open(); v = a.v(); assert.equal(on(v), 'thread'); assert.equal(v.th.msgs.length, 4); assert.ok(v.th.msgs[3].text.includes('85 kg'));
  v.th.send(); v = a.v(); assert.equal(v.th.msgs.length, 5); v.back(); v = a.v(); assert.equal(on(v), 'chat'); assert.equal(v.ch.threads[0].badge, ''); assert.ok(v.ch.threads[0].last.startsWith('You:'));
  v.ch.flipSheet(); v = a.v(); assert.equal(v.ch.places.length, 2); v.ch.places[1].pick(); v = a.v(); assert.ok(v.ch.is.channels); v.ch.channels[1].join(); v = a.v(); assert.equal(v.ch.channels[1].joinLabel, '✓ Joined');
  const t = load('AppThread'); let w = t.v(); assert.equal(on(w), 'thread'); w.back(); w = t.v(); assert.equal(on(w), 'chat');
}
console.log('chat ok');

// App, the Coaches tab simplified: one best fit, a short list, three places in the nav.
{
  const a = load('Phone'); let v = a.v();
  assert.equal(on(v), 'board'); assert.equal(v.f.name, 'Maya Okafor'); assert.equal(v.f.three.length, 3); assert.equal(v.f.three[0].v, '$120'); assert.equal(v.f.three[0].k, 'A session'); assert.equal(v.f.three[2].v, '4 left');
  assert.equal(v.short.length, 4); assert.ok(v.short.every((c) => c.name !== 'Maya Okafor')); assert.equal(v.short[0].name, 'Leo Martins'); assert.ok(v.short[0].facts.includes('spots left'));
  v.short[0].open(); v = a.v(); assert.equal(on(v), 'coach'); assert.equal(v.pf.name, 'Leo Martins'); v.back(); v = a.v(); assert.equal(on(v), 'board');
  v.nav.coaches(); v = a.v(); assert.equal(on(v), 'coaches'); assert.equal(v.list.length, 9); assert.ok(v.list.find((c) => c.name === 'Priya Natarajan').facts.endsWith('full')); assert.ok(v.list.find((c) => c.name === 'Nadia Chen').facts.startsWith('Launch offer'));
  v.nav.leaderboard(); v = a.v(); assert.equal(on(v), 'leaderboard'); v.nav.board(); v = a.v(); assert.equal(on(v), 'board');
}
console.log('coaches tab ok');

// App, coach side simplified: Today is a to-do list, who needs the coach, and a feed.
{
  const a = load('AppDash'); let v = a.v();
  assert.equal(on(v), 'dash'); assert.equal(v.ds.todo.length, 3); assert.equal(v.dn.three[0].v, '38 of 42'); assert.equal(v.dn.needs.length, 3); assert.equal(v.dn.needs[0].name, 'Dana K.');
  v.dn.feed[0].boost(); v = a.v(); assert.equal(v.dn.feed[0].heart, '♥');
  v.dn.needs[1].open(); v = a.v(); assert.equal(on(v), 'client'); assert.equal(v.cx.name, 'Jo R.'); v.back(); v = a.v(); assert.equal(on(v), 'dash');
  v.nav.clients(); v = a.v(); assert.equal(v.cl.views.length, 3);
}
console.log('coach side ok');

// Finding your way (owner, 2026-12-30: "as easy to navigate as possible"): a page inside a tab goes
// Back to where it was opened from, one row of names picks the two coaches compared, Chat's two
// places are two buttons, and the bottom bar is icons whose names only a screen reader hears.
{
  const a = load('Phone'); let v = a.v();
  v.nav.coaches(); v = a.v(); assert.equal(on(v), 'coaches');
  for (const k of ['leaderboard', 'compare', 'calendar']) { v.nav[k](); v = a.v(); assert.equal(on(v), k); v.back(); v = a.v(); assert.equal(on(v), 'coaches', 'Back from ' + k); }
  v.nav.compare(); v = a.v();
  const lit = () => v.cp.picks.filter((c) => c.ink === 'var(--teal)').map((c) => c.label);
  assert.deepEqual(lit(), ['Maya', 'Leo']);
  v.cp.picks.find((c) => c.label === 'Rae').pick(); v = a.v(); assert.deepEqual(lit(), ['Leo', 'Rae']); assert.equal(v.cp.b.first, 'Rae');
  v.cp.picks.find((c) => c.label === 'Leo').pick(); v = a.v(); assert.deepEqual(lit(), ['Leo', 'Rae']);
  v.nav.calendar(); v = a.v(); v.cal.two[1].pick(); v = a.v(); assert.ok(v.cal.events.length > 0 && v.cal.events.length < 8);
  v.nav.chat(); v = a.v(); assert.equal(v.ch.unread, true); v.ch.tabs[1].pick(); v = a.v(); assert.ok(v.ch.is.channels); v.ch.tabs[0].pick(); v = a.v(); assert.ok(v.ch.is.team);
  v.ch.threads[0].open(); v = a.v(); assert.equal(v.ch.unread, false);
  const html = readFileSync(new URL('../project/Phone.dc.html', import.meta.url), 'utf8');
  const bars = html.match(/<nav aria-label="Shape[^"]*" class="tb">[\s\S]*?<\/nav>/g); assert.ok(bars.length > 8);
  for (const b of bars) { assert.ok(!/>[A-Z][a-z]+</.test(b), 'a name under an icon'); assert.equal((b.match(/<button/g) || []).length, (b.match(/aria-label="[A-Z]/g) || []).length - 1); }
}
console.log('finding your way ok');
