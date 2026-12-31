// The rest of the coaches area, made simple (owner, 2026-12-31: "forget the liquid idea, just
// need to simplify"): All coaches, the leaderboard, Challenges, Saved, What's on, a program and
// Coach on Shape. Each is the phone's screen set out for a wide screen, with the phone's own
// figures and wording (app.mjs, app2.mjs): change one there, change it here. No tables, no
// charts, no countdown tiles: a title, at most one row of buttons, and a list.
import { page, webHeader, LIB, FOOT, C_ROOT as ROOT, C_COLS as COLS, C_COL as COL, C_SIDE as SIDE, C_GO as GO, pTitle as TITLE, cIf as IF, cFor as FOR, cFace as FACE, cList as LIST, cTwo as TWO } from './lib.mjs';
import { CSS, MAIN, NARROW, H2, SET } from './web5.mjs';

const LIFT = '/_blob/dc09ac7feabb8bbca99de524c8fb841f';
const CHIPS = (list, n, label) => `<div role="group" aria-label="${label}" style="display: flex; flex-wrap: wrap; gap: 8px">
${FOR(list, 's', n, '<button class="c" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="min-height: 44px; border-color: {{s.bd}}; color: {{s.ink}}; background: {{s.bg}}">{{s.label}}</button>')}
</div>`;
const BACK = (href, label) => `<a href="${href}" style="align-self: flex-start; display: inline-flex; align-items: center; min-height: 44px; margin-bottom: -20px; color: var(--ink2)">← ${label}</a>`;
const UP = BACK('Coaches.dc.html', 'All coaches');
const STAR = (o) => `<button class="c" onClick="{{${o}.save}}" aria-pressed="{{${o}.saved}}" aria-label="{{${o}.saveAria}}" style="flex: none; width: 44px; min-height: 44px; padding: 0; justify-content: center; border: 0; font-size: 18px; color: {{${o}.starTone}}">{{${o}.star}}</button>`;
const NOTE = (text) => `<p style="margin: 0; padding: 14px 20px; border-top: 1px solid var(--rule); line-height: 1.5; color: var(--ink2)">${text}</p>`;
const LINK = (href, a, b) => `<a class="rw" href="${href}">${TWO(a, b)}${GO}</a>`;

const visitor = (title, h, active, main, logic, frame = NARROW) => page({
  title,
  css: CSS,
  props: { $preview: { width: 1440, height: h } },
  root: `<div id="top" ${ROOT(h)}>

${webHeader(active)}

<main style="${frame}">
${main}
</main>

${FOOT}

</div>`,
  logic: LIB + SET + SAVED + logic,
});

// The three coaches the example visitor saved, one alert and one reminder: the phone's own start.
const SAVED = `
    const saved = st.saved || { maya: true, rae: true, priya: true };
    const alerts = st.alerts || { priya: true };
    const remind = st.remind || { e1: true };
    const starOf = (c) => { const on = !!saved[c.id]; return { star: on ? '★' : '☆', starTone: on ? T : I2, saved: on ? 'true' : 'false', saveAria: (on ? 'Remove from saved: ' : 'Save ') + c.name, save: () => set({ saved: Object.assign({}, saved, { [c.id]: !on }) }) }; };
    const pages = (c) => ({ toMaya: c.id === 'maya', toNadia: c.id === 'nadia', plain: c.id !== 'maya' && c.id !== 'nadia' });
`;

// ───────────────────────── All coaches ─────────────────────────
// Every coach in one list, and the three other ways to choose. Maya's and Nadia's pages are drawn.
const COACH = `${FACE('{{c.ini}}', 44)}
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{c.name}}</span><span class="t2 ell">{{c.role}}</span><span style="display: block; margin-top: 2px; font-size: 12.5px; color: {{c.factsTone}}">{{c.facts}}</span></span>
<span style="flex: none; text-align: right"><span style="display: block; font-size: 18px; font-weight: 600; color: {{c.fitTone}}">{{c.fit}}</span><span class="t2">fit</span></span>`;
const COACHES_H = 1420;
export const coaches = visitor('All coaches', COACHES_H, 'coaches', `${BACK('Main.dc.html', 'Find a coach')}
${TITLE('All 9 coaches', 'Fit is how well a coach matches what you told us: build strength, up to $150 a session, mornings.')}
${CHIPS('sorts', 3, 'Sort by')}

<section class="p" style="overflow: hidden; margin-top: -4px">
${FOR('list', 'c', 9, `<div style="margin-top: -1px">
${IF('c.toMaya', `<a class="rw" href="Profile.dc.html" style="min-height: 76px">${COACH}</a>`, true)}
${IF('c.toNadia', `<a class="rw" href="ProfileNew.dc.html" style="min-height: 76px">${COACH}</a>`)}
${IF('c.plain', `<div class="rw" title="This coach’s page is not drawn in this preview" style="min-height: 76px">${COACH}</div>`)}
</div>`)}
</section>

${LIST('More ways to choose', '', `${LINK('Leaderboard.dc.html', 'Leaderboard', 'Who is gaining the most this week')}
${LINK('Compare.dc.html', 'Compare two coaches', 'Side by side')}
${LINK('Calendar.dc.html', 'What’s on', 'Live sessions, launches and challenges')}`)}`, `
    const sort = st.sort || 'fit';
    const by = { fit: (a, b) => b.fit - a.fit, open: (a, b) => left(b) - left(a) || b.fit - a.fit, listed: (a, b) => (b.fresh ? 1 : 0) - (a.fresh ? 1 : 0) || b.fit - a.fit };
    return {
      sorts: [['fit', 'Best fit'], ['open', 'Most open spots'], ['listed', 'Just listed']].map(([id, label]) => chip(label, id === sort, () => set({ sort: id }))),
      list: COACHES.slice().sort(by[sort]).map((c) => Object.assign({
        ini: inits(c.name), name: c.name, role: c.role + ' · ' + c.city,
        facts: (c.offer ? 'Launch offer · $' + c.offer.now : '$' + c.price) + ' a ' + c.per + ' · ' + (left(c) <= 0 ? 'full' : left(c) + ' spots left'), factsTone: c.offer ? A : I2,
        fit: c.fit + '%', fitTone: c.fit >= 80 ? T : c.fit >= 60 ? I : I2,
      }, pages(c))),
    };`);

// ───────────────────────── Leaderboard ─────────────────────────
// One ranking, one window at a time. Nothing else to sort by.
const LB_H = 1255;
export const leaderboard = visitor('Leaderboard', LB_H, 'leaderboard', `${UP}
${TITLE('Leaderboard', 'Ranked by Shape Score: a coach’s active clients, the sessions they kept and the programs they published.')}
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px">
${CHIPS('periods', 3, 'Over')}
<button class="c" onClick="{{flipOnly}}" aria-pressed="{{onlyOn}}" style="margin-left: auto; min-height: 44px; border-color: {{onlyBd}}; color: {{onlyInk}}">★ Saved</button>
</div>

${LIST('{{head}}', '{{count}}', `${FOR('rows', 'r', 12, `<div class="rw" style="min-height: 64px; padding-right: 8px">
<span style="flex: none; width: 24px; font-size: 16px; font-weight: 600; color: {{r.rankTone}}">{{r.rank}}</span>
${FACE('{{r.ini}}', 40)}
${TWO('{{r.name}}', '{{r.sub}}', true)}
<span style="flex: none; font-weight: 600">{{r.val}}</span>
${STAR('r')}
</div>`)}
${IF('none', NOTE('None of your saved coaches are on this board yet.'))}`)}`, `
    const period = st.period || 'week', only = !!st.only;
    const rows = board(period, 'score', 'all').filter((x) => !only || saved[x.c.id]).map((x) => Object.assign({
      rank: x.rank, rankTone: x.rank <= 3 ? T : I2, ini: inits(x.c.name), name: x.c.name, sub: x.c.tier + ' · ' + x.c.clients + ' clients', val: showVal(x.v, period, 'score'),
    }, starOf(x.c)));
    return {
      periods: [['week', '7 days'], ['month', 'Month'], ['all', 'All time']].map(([id, label]) => chip(label, id === period, () => set({ period: id }))),
      flipOnly: () => set({ only: !only }), onlyOn: only ? 'true' : 'false', onlyBd: only ? T : R, onlyInk: only ? T : I2,
      head: period === 'all' ? 'Shape Score, all time' : 'Points gained, ' + (period === 'week' ? 'last 7 days' : 'this month'),
      count: rows.length + ' of 43', rows, none: rows.length === 0,
    };`);

// ───────────────────────── Challenges ─────────────────────────
// The one ending soonest, then the rest as a list. Free, and nobody stakes anything.
const CH_H = 1140;
export const challenges = visitor('Challenges', CH_H, 'challenges', `${TITLE('Challenges', 'Run by coaches, free, and open to everyone.')}

<section class="p ring" style="padding: 20px">
<div style="display: flex; align-items: baseline; gap: 12px"><span style="font-size: 13px; color: var(--ink2)">Featured</span><span style="margin-left: auto; font-size: 13px; color: var(--ink2)">{{f.clock}}</span></div>
<h2 style="margin: 8px 0 0; font-size: 24px; font-weight: 600; line-height: 1.2">{{f.title}}</h2>
<div style="margin-top: 2px; color: var(--ink2)">By {{f.coach}} · {{f.len}}</div>
<p style="margin: 12px 0 0; line-height: 1.5">{{f.what}}.</p>
<div aria-hidden="true" style="height: 6px; margin-top: 16px; border-radius: 3px; background: var(--seat); overflow: hidden"><div style="height: 100%; width: {{f.barW}}; background: var(--teal)"></div></div>
<div style="display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 8px; font-size: 13px; color: var(--ink2)"><span>{{f.progress}}</span><span style="margin-left: auto">{{f.people}}</span></div>
<button class="cta" onClick="{{f.join}}" aria-pressed="{{f.on}}" style="max-width: 280px; margin-top: 18px; border: 1px solid var(--teal); background: {{f.joinBg}}; color: {{f.joinInk}}">{{f.joinLabel}}</button>
</section>

${LIST('More challenges', '', FOR('rows', 'k', 7, `<div class="rw" style="min-height: 72px">
${TWO('{{k.title}}', '{{k.coach}} · {{k.people}} · {{k.clock}}')}
<button class="c" onClick="{{k.join}}" aria-pressed="{{k.on}}" aria-label="{{k.joinAria}}" style="flex: none; min-width: 72px; min-height: 44px; justify-content: center; border-color: {{k.joinBd}}; color: {{k.joinTone}}">{{k.joinShort}}</button>
</div>`))}`, `
    const joined = st.joined || {};
    const card = (ch) => {
      const on = !!joined[ch.id];
      return {
        title: ch.title, coach: byId(ch.coach).name, len: ch.len, what: ch.what, barW: pct(ch) + '%',
        progress: ch.live ? fmt(ch.live) + ' of ' + fmt(ch.target) + ' ' + ch.unit + ', together' : 'Not started',
        people: fmt(ch.joined + (on ? 1 : 0)) + ' joined', clock: ch.clock + ' ' + ch.time, on: on ? 'true' : 'false',
        joinLabel: on ? '✓ You’re in' : 'Join · free', joinBg: on ? 'var(--wash)' : T, joinInk: on ? T : 'var(--on)',
        joinShort: on ? '✓ In' : 'Join', joinBd: on ? T : R, joinTone: on ? T : I, joinAria: (on ? 'Leave ' : 'Join ') + ch.title,
        join: () => set({ joined: Object.assign({}, joined, { [ch.id]: !on }) }),
      };
    };
    return { f: card(CHALLENGES[0]), rows: CHALLENGES.slice(1).map(card) };`);

// ───────────────────────── Saved ─────────────────────────
// The coaches you kept, and what you booked or asked to be told about.
const SV_H = 755;
export const savedPage = visitor('Saved', SV_H, 'saved', `${TITLE('Saved', 'The coaches you are keeping an eye on.')}

<section class="p" style="overflow: hidden">
${FOR('coaches', 'w', 3, `<div class="rw" style="margin-top: -1px; min-height: 68px; padding-right: 8px">
${FACE('{{w.ini}}', 40)}
${TWO('{{w.name}}', '{{w.sub}}')}
${IF('w.toMaya', '<a class="c" href="Profile.dc.html" style="flex: none; min-height: 44px">See Maya’s page</a>', true)}
${STAR('w')}
</div>`)}
${IF('noCoaches', '<p style="margin: 0; padding: 18px 20px; line-height: 1.5; color: var(--ink2)">No saved coaches yet. Press ☆ on a coach to save them. <a href="Main.dc.html" style="color: var(--teal)">Find a coach</a></p>')}
</section>

${LIST('Booked and reminders', '', `${FOR('notes', 'a', 2, `<div class="rw">${TWO('{{a.title}}', '{{a.sub}}')}<button class="c" onClick="{{a.off}}" aria-label="{{a.offAria}}" style="flex: none; min-height: 44px; color: var(--ink2)">Turn off</button></div>`)}
${IF('noNotes', NOTE('Nothing yet. Book an intro, set an alert on a coach, or press Remind me on What’s on.'))}
${LINK('Calendar.dc.html', 'What’s on', 'Live sessions, launches and challenges')}`)}`, `
    const mine = RANKED.filter((c) => saved[c.id]);
    const off = (key, all, id, what) => ({ off: () => set({ [key]: Object.assign({}, all, { [id]: false }) }), offAria: 'Turn off: ' + what });
    const notes = [].concat(
      COACHES.filter((c) => alerts[c.id]).map((c) => Object.assign({ title: c.name, sub: left(c) <= 0 ? 'Tell me when a spot opens' : 'Tell me if spots run low' }, off('alerts', alerts, c.id, c.name))),
      EVENTS.filter((e) => remind[e.id]).map((e) => Object.assign({ title: e.title, sub: e.dow + ' ' + e.day + ' Dec, ' + e.time + ' · ' + byId(e.coach).name }, off('remind', remind, e.id, e.title)))
    );
    return {
      coaches: mine.map((c) => Object.assign({ ini: inits(c.name), name: c.name, sub: left(c) <= 0 ? 'Full · waiting list open' : left(c) + ' spots left · next intro ' + c.next }, starOf(c), pages(c))),
      noCoaches: mine.length === 0, notes, noNotes: notes.length === 0,
    };`);

// ───────────────────────── What's on ─────────────────────────
// The next two weeks as one list.
const CAL_H = 1000;
export const calendar = visitor('What’s on', CAL_H, 'calendar', `${UP}
${TITLE('What’s on', 'Live sessions, program launches and challenge starts, over the next two weeks.')}
${CHIPS('two', 2, 'Show')}

<section class="p" style="overflow: hidden">
${FOR('events', 'e', 8, `<div class="rw" style="margin-top: -1px; min-height: 76px">
<span style="flex: none; width: 96px"><span style="display: block; font-weight: 600">{{e.date}}</span><span class="t2">{{e.time}}</span></span>
${TWO('{{e.title}}', '{{e.kind}} · {{e.coach}} · {{e.note}}')}
<button class="c" onClick="{{e.remind}}" aria-pressed="{{e.on}}" aria-label="{{e.remAria}}" style="flex: none; min-width: 104px; min-height: 44px; justify-content: center; border-color: {{e.remBd}}; color: {{e.remTone}}">{{e.remLabel}}</button>
</div>`)}
${IF('none', '<p style="margin: 0; padding: 18px 20px; color: var(--ink2)">Nothing from your saved coaches in the next two weeks.</p>')}
</section>`, `
    const view = st.view || 'all';
    const events = EVENTS.filter((e) => view === 'all' || saved[e.coach]).map((e) => {
      const on = !!remind[e.id];
      return {
        date: e.dow + ' ' + e.day + ' Dec', kind: KIND[e.type][0], time: e.time, title: e.title, coach: byId(e.coach).name, note: e.note,
        on: on ? 'true' : 'false', remLabel: on ? '✓ Set' : 'Remind me', remTone: on ? T : I, remBd: on ? T : R, remAria: (on ? 'Remove the reminder for ' : 'Remind me about ') + e.title,
        remind: () => set({ remind: Object.assign({}, remind, { [e.id]: !on }) }),
      };
    });
    return { two: [['all', 'Everything'], ['mine', 'From saved coaches']].map(([id, label]) => chip(label, id === view, () => set({ view: id }))), events, none: events.length === 0 };`);

// ───────────────────────── See the program ─────────────────────────
// What clients did on it, what is in it, and one button.
const PG_H = 1125;
export const program = visitor('Strength Block 3', PG_H, 'coaches', `${BACK('Profile.dc.html', 'Maya Okafor')}
<section class="p" style="position: relative; overflow: hidden">
<img src="${LIFT}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(7,13,16,.95) 0%, rgba(7,13,16,.8) 50%, rgba(7,13,16,.35) 100%)"></div>
<div style="position: relative; padding: 72px 24px 24px">
<h1 style="margin: 0; font-size: 32px; font-weight: 600; line-height: 1.15">{{name}}</h1>
<div style="margin-top: 6px; color: var(--ink2)">{{meta}}</div>
</div>
</section>

<div style="${COLS}">
<div style="${COL}">
${LIST('What clients did on this program', '', FOR('results', 'x', 3, `<div class="rw">${TWO('{{x.a}}', '{{x.c}}')}</div>`))}
${LIST('What is in it', '', FOR('moves', 'x', 6, `<div>
${IF('x.hasHead', '<div style="padding: 12px 20px 10px; border-top: 1px solid var(--rule); font-size: 13px; color: var(--ink2)">{{x.head}}</div>')}
<div style="display: flex; justify-content: space-between; gap: 12px; padding: 12px 20px; border-top: 1px solid var(--rule)"><span>{{x.name}}</span><span style="color: var(--ink2)">{{x.sets}}</span></div>
</div>`))}
</div>

<aside style="${SIDE}">
<section class="p ring" style="padding: 20px">
<div style="font-size: 28px; font-weight: 600; line-height: 1.1">{{price}}</div>
<div style="margin-top: 4px; color: var(--ink2)">Once, and it is yours to keep</div>
<button class="cta" onClick="{{buy}}" aria-pressed="{{bought}}" style="margin-top: 16px; border: 1px solid var(--teal); background: {{buyBg}}; color: {{buyInk}}">{{buyLabel}}</button>
<a class="c" href="Profile.dc.html" style="width: 100%; min-height: 48px; margin-top: 8px; justify-content: center">Or have Maya coach you</a>
</section>
<section class="p" style="overflow: hidden">
${FOR('facts', 's', 4, '<div style="display: flex; justify-content: space-between; gap: 12px; margin-top: -1px; padding: 12px 20px; border-top: 1px solid var(--rule)"><span style="color: var(--ink2)">{{s.k}}</span><span style="font-weight: 600">{{s.v}}</span></div>')}
</section>
</aside>
</div>`, `
    const got = !!st.bought;
    const DAYS = [['Day A · Lower', [['Back squat', '5 × 5'], ['Romanian deadlift', '3 × 8'], ['Split squat', '3 × 10']]], ['Day B · Upper', [['Bench press', '5 × 5'], ['Seated cable row', '4 × 8'], ['Overhead press', '3 × 8']]]];
    const moves = [];
    DAYS.forEach(([head, rows]) => rows.forEach(([name, sets], i) => moves.push({ hasHead: i === 0, head, name, sets })));
    return {
      name: 'Strength Block 3', meta: 'Program · 2 weeks · 2 days a week', price: '$59',
      results: [['A client squatted 100 kg for the first time', 'This week'], ['A client added 15 kg to their deadlift', 'Last week'], ['A client logged 24 sessions in a row', 'Last week']].map(([a, c]) => ({ a, c })),
      moves, facts: [['Run by', '41 people'], ['Finished', '87%'], ['A session', '55 min'], ['Made for', 'Year 1+']].map(([k, v]) => ({ k, v })),
      buy: () => set({ bought: !got }), bought: got ? 'true' : 'false',
      buyLabel: got ? '✓ It is in your Train tab' : 'Buy the program · $59', buyBg: got ? 'var(--wash)' : T, buyInk: got ? T : 'var(--on)',
    };`, MAIN);

// ───────────────────────── Coach on Shape ─────────────────────────
// What a coach would keep, with one thing to change: the price.
const EARN_H = 890;
export const earn = visitor('Coach on Shape', EARN_H, 'earn', `<div>
<h1 style="margin: 0; font-size: 40px; font-weight: 600; line-height: 1.1">Coach on Shape</h1>
<p style="margin: 8px 0 0; font-size: 17px; line-height: 1.5; color: var(--ink2)">Apply to coach on Shape. It’s free to join, and you set your own rates.</p>
</div>

<section class="p" style="overflow: hidden">
<div style="padding: 20px">
<h2 style="${H2}">What you would keep</h2>
<div style="margin: 14px 0 8px; font-size: 13px; color: var(--ink2)">Your monthly price</div>
${CHIPS('prices', 3, 'Your monthly price')}
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; margin-top: 20px"><span style="font-size: 44px; font-weight: 600; line-height: 1; color: var(--teal)">{{big}}</span><span style="color: var(--ink2)">a month, a year in</span></div>
</div>
${FOR('lines', 'x', 3, '<div style="display: flex; justify-content: space-between; gap: 12px; padding: 12px 20px; border-top: 1px solid var(--rule)"><span style="color: var(--ink2)">{{x.k}}</span><span>{{x.v}}</span></div>')}
${NOTE('Shape’s fee is 15% on clients who sign up through Shape, and 0% on your own client list. The list takes names for your first 60 days.')}
<p style="margin: 0; padding: 0 20px 16px; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">An example: it assumes every client stays and pays monthly, before card processing.</p>
</section>

<div>
<a class="cta" href="Apply.dc.html" style="max-width: 320px">Apply to coach</a>
<p style="margin: 12px 0 0; line-height: 1.5; color: var(--ink2)">Shape reviews every application, usually in 2 to 3 business days, with a background check. Already coaching here? <a href="Login.dc.html" style="color: var(--teal)">Log in</a></p>
</div>`, `
    const price = st.price || 150;
    return {
      prices: [95, 150, 250].map((p) => chip('$' + p, p === price, () => set({ price: p }))),
      big: '$' + fmt(price * 10 + price * 24 * 0.85),
      lines: [kv('10 clients from your own list · 0% fee', '$' + fmt(price * 10)), kv('24 who found you on Shape', '$' + fmt(price * 24)), kv('Shape’s 15% on those 24', '−$' + fmt(price * 24 * 0.15))],
    };`);
