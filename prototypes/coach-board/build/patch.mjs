// The existing website pages, wired into the click-through: one header, links between
// pages, the fit score, "See the program", the launch offer, and a ticket that confirms.
import { readFileSync } from 'node:fs';
import { webHeader, coachHeader, LIB, pTitle, pSection, P_COLS, P_WIDE, P_SIDE, P_RING } from './lib.mjs';

// Where each coach stands on this week's leaderboard, read from the same data the leaderboard page ranks.
const RANK = new Function(LIB + "\nconst o = {}; board('week', 'score', 'all').forEach((x) => { o[x.c.id] = x.rank; }); return o;")();

const read = (name) => readFileSync(new URL('../orig/' + name + '.dc.html', import.meta.url), 'utf8');

// Every replacement must hit exactly once, or the build stops.
const once = (src, find, repl, label) => {
  const n = src.split(find).length - 1;
  if (n !== 1) throw new Error(label + ': expected 1 match, found ' + n);
  return src.replace(find, () => repl);
};
const between = (src, open, close, repl, label) => {
  if (src.split(open).length - 1 !== 1) throw new Error(label + ': opening not unique');
  const a = src.indexOf(open);
  const b = src.indexOf(close, a);
  if (b < 0) throw new Error(label + ': no closing');
  return src.slice(0, a) + repl + src.slice(b + close.length);
};
const header = (src, html, label) => between(src, '<header', '</header>', html, label + ' header');

const CTA_CSS = (bg, ink) => `.cta{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:48px;border:0;border-radius:6px;background:${bg};color:${ink};font-weight:600;font-size:15px}
textarea{font:inherit;color:inherit}`;

const LINES = `<sc-for list="{{lines}}" as="x" hint-placeholder-count="3">
<div style="display: flex; justify-content: space-between; gap: 12px; padding: 6px 0"><span style="color: var(--ink2)">{{x.k}}</span><span class="n" style="font-size: 13px; text-align: right">{{x.v}}</span></div>
</sc-for>`;

// The ticket: pick, then check and confirm, then done. Three siblings, one shown at a time.
const TICKET = `<section class="p" style="padding: 14px">
<sc-if value="{{hasOffer}}" hint-placeholder-val="{{ false }}">
<div style="margin-bottom: 12px; padding: 10px 12px; border: 1px solid var(--amber); border-radius: 6px">
<div class="l" style="color: var(--amber)">Launch offer</div>
<div style="margin-top: 4px; line-height: 1.45">{{offerText}}</div>
</div>
</sc-if>
<sc-if value="{{tkOpen}}" hint-placeholder-val="{{ true }}">
<div>
<div style="display: flex; gap: 6px">
<sc-for list="{{modes}}" as="m" hint-placeholder-count="2">
<button class="c" onClick="{{m.pick}}" style="flex: 1; justify-content: center; min-height: 44px; font-weight: 600; border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>
</sc-for>
</div>
<div style="margin-top: 12px">
${LINES}
</div>
<button class="cta" onClick="{{tkNext}}" style="margin-top: 10px">{{cta}}</button>
<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">{{fine}}</p>
<button class="c" onClick="{{toggleAlert}}" style="width: 100%; justify-content: center; min-height: 44px; margin-top: 10px; color: {{alertTone}}">{{alertLabel}}</button>
</div>
</sc-if>
<sc-if value="{{tkConfirm}}" hint-placeholder-val="{{ false }}">
<div>
<div class="l">Check and confirm</div>
<h2 style="margin: 6px 0 0; font-size: 17px; font-weight: 600; line-height: 1.3">{{confirmTitle}}</h2>
<div style="margin-top: 10px">
${LINES}
</div>
<label style="display: block; margin-top: 10px">
<span class="l">What do you want help with?</span>
<textarea placeholder="A line or two is plenty" style="display: block; width: 100%; box-sizing: border-box; height: 76px; margin-top: 6px; padding: 10px 12px; border: 1px solid var(--rule); border-radius: 6px; background: var(--panel2); resize: none"></textarea>
</label>
<button class="cta" onClick="{{tkConfirmGo}}" style="margin-top: 10px">{{confirmCta}}</button>
<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">No account yet? This is the moment Shape asks for one. <a href="Join.dc.html" style="color: var(--teal); text-decoration: underline; text-underline-offset: 3px">Join free</a>: three steps, no card, and you land back here.</p>
<button class="c" onClick="{{tkReset}}" style="width: 100%; justify-content: center; min-height: 44px; margin-top: 8px">Back</button>
</div>
</sc-if>
<sc-if value="{{tkDone}}" hint-placeholder-val="{{ false }}">
<div>
<div class="l" style="color: var(--teal)">{{doneTag}}</div>
<h2 style="margin: 6px 0 0; font-size: 19px; font-weight: 600; line-height: 1.3">{{doneTitle}}</h2>
<p style="margin: 8px 0 0; line-height: 1.55; color: var(--ink2)">{{doneText}}</p>
<a class="c" href="Calendar.dc.html" style="width: 100%; box-sizing: border-box; justify-content: center; min-height: 44px; margin-top: 12px">See the calendar →</a>
<button class="c" onClick="{{tkReset}}" style="width: 100%; justify-content: center; min-height: 44px; margin-top: 8px; color: var(--ink2)">{{doneBack}}</button>
</div>
</sc-if>
</section>`;

// Logic the ticket needs, placed once the coach on screen (cur, first) is known.
const TK_HEAD = (full) => `
    const price = cur.offer ? cur.offer.now : cur.price;
    const tkStage = st.tk && st.tk.id === cur.id ? st.tk.stage : 'open';
    const booked = tkStage === 'done' && (st.mode || 'intro') === 'intro' && !(${full});
    const alerts = st.alerts || {};`;

// What the ticket returns. time, full and waiting are expressions in the page's own logic.
const TK_VALS = (time, full, waiting) => `      hasOffer: !!cur.offer && tkStage !== 'done',
      offerText: cur.offer ? '$' + cur.offer.now + ' a ' + cur.per + ' for ' + first + '’s first ' + cur.offer.total + ' clients, then $' + cur.offer.was + '. ' + cur.offer.left + ' of ' + cur.offer.total + ' left.' : '',
      tkOpen: tkStage === 'open', tkConfirm: tkStage === 'confirm', tkDone: tkStage === 'done',
      tkNext: () => this.setState({ tk: { id: cur.id, stage: 'confirm' } }),
      tkConfirmGo: () => this.setState({ tk: { id: cur.id, stage: 'done' } }),
      tkReset: () => this.setState({ tk: null }),
      confirmTitle: ${full} ? 'Join ' + first + '’s waiting list' : mode === 'intro' ? 'Free intro with ' + first + ', ' + ${time} : 'Start coaching with ' + first,
      confirmCta: ${full} ? 'Join the list' : mode === 'intro' ? 'Confirm intro' : 'Pay $' + price + ' and start',
      doneTag: ${full} ? '✓ On the list' : mode === 'intro' ? '✓ Intro booked' : '✓ You are in',
      doneTitle: ${full} ? 'You are number ' + (${waiting} + 1) + ' on ' + first + '’s list' : mode === 'intro' ? ${time} + ' with ' + first : first + ' is your coach',
      doneText: ${full} ? 'We tell you the day a spot opens. Nothing to pay until then.'
        : mode === 'intro' ? 'It is in your Shape calendar and ' + first + ' has your note. Nothing to pay.'
        : 'In the real thing you pay by card at this step. ' + first + ' writes your first week within a day.',
      doneBack: ${full} ? 'Leave the list' : mode === 'intro' ? 'Change or cancel' : 'Back',
      alertLabel: alerts[cur.id] ? '✓ Alert on' : ${full} ? 'Tell me when a spot opens' : 'Tell me if spots run low',
      alertTone: alerts[cur.id] ? T : I,
      toggleAlert: () => this.setState({ alerts: Object.assign({}, alerts, { [cur.id]: !alerts[cur.id] }) }),
`;

const PRICE_STAT_OLD = `{ k: 'Price', v: '$' + cur.price, sub: 'per ' + cur.per, tone: I },`;
const PRICE_STAT_NEW = `{ k: 'Price', v: '$' + price, sub: cur.offer ? 'a ' + cur.per + ', then $' + cur.offer.was : 'per ' + cur.per, tone: cur.offer ? A : I },`;
const PRICE_LINE_OLD = `'$' + cur.price + ' per ' + cur.per)`;
const PRICE_LINE_NEW = `'$' + price + ' per ' + cur.per)`;
const PROG_LINK = `<sc-if value="{{x.prog}}" hint-placeholder-val="{{ false }}">
<a class="c" href="Program.dc.html" style="flex: none; min-height: 40px">See the program →</a>
</sc-if>
`;

// ───────────────────────── The Board ─────────────────────────
export const main = () => {
  let s = read('Main');
  const L = 'Main';
  s = header(s, webHeader('board'), L);
  s = once(s, `.k{min-height:44px;display:inline-flex;align-items:center;padding:0 12px;font-weight:500;color:var(--ink2)}
</style>`, `.k{min-height:44px;display:inline-flex;align-items:center;padding:0 12px;font-weight:500;color:var(--ink2)}
${CTA_CSS('var(--teal)', 'var(--on)')}
</style>`, L + ' css');
  s = once(s, 'min-height: 1040px', 'min-height: 1200px', L + ' min-height');
  s = once(s, '"height":1040}', '"height":1200}', L + ' preview');

  // The live feed: a client result links to the program it came from.
  s = once(s, `<sc-for list="{{tape}}" as="e" hint-placeholder-count="9">
<button class="r" onClick="{{e.pick}}">`, `<sc-for list="{{tape}}" as="e" hint-placeholder-count="9">
<div>
<button class="r" onClick="{{e.pick}}">`, L + ' tape open');
  s = once(s, `<span class="n" style="flex: none; font-size: 11px; color: var(--ink3)">{{e.ago}}</span>
</button>
</sc-for>`, `<span class="n" style="flex: none; font-size: 11px; color: var(--ink3)">{{e.ago}}</span>
</button>
<sc-if value="{{e.prog}}" hint-placeholder-val="{{ false }}">
<a href="Program.dc.html" style="display: flex; align-items: center; min-height: 44px; padding: 0 14px 0 56px; font-weight: 600; color: var(--teal)">See the program →</a>
</sc-if>
</div>
</sc-for>`, L + ' tape close');

  // The coach on screen: a way into their profile, their fit, and compare.
  s = once(s, `<div style="margin-top: 3px; color: var(--ink2)">{{role}} · {{city}}</div>
</div>`, `<div style="margin-top: 3px; color: var(--ink2)">{{role}} · {{city}}</div>
<sc-if value="{{toMaya}}" hint-placeholder-val="{{ true }}">
<a href="Profile.dc.html" style="display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; color: var(--teal)">Open {{first}}’s profile →</a>
</sc-if>
<sc-if value="{{toNadia}}" hint-placeholder-val="{{ false }}">
<a href="ProfileNew.dc.html" style="display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; color: var(--teal)">Open {{first}}’s profile →</a>
</sc-if>
</div>`, L + ' profile link');
  s = once(s, `<span class="l" style="padding: 5px 8px; border: 1px solid var(--rule); border-radius: 4px">{{kind}}</span>
<button class="c" onClick="{{toggleWatch}}" style="color: {{watchTone}}">{{watchLabel}}</button>`, `<span class="l" style="padding: 5px 8px; border: 1px solid var(--rule); border-radius: 4px">{{kind}}</span>
<span class="l" style="padding: 5px 8px; border: 1px solid var(--teal); border-radius: 4px; color: var(--teal)">{{fit}}</span>
<button class="c" onClick="{{toggleWatch}}" style="color: {{watchTone}}">{{watchLabel}}</button>
<a class="c" href="Compare.dc.html">Compare</a>`, L + ' chips');

  s = once(s, `<span class="n" style="flex: none; font-size: 12px; color: var(--ink2)">{{x.c}}</span>
</div>
</sc-for>
<p style="margin: 0; padding: 12px 16px; color: var(--ink2); line-height: 1.5">{{tabNote}}</p>`, PROG_LINK + `<span class="n" style="flex: none; font-size: 12px; color: var(--ink2)">{{x.c}}</span>
</div>
</sc-for>
<p style="margin: 0; padding: 12px 16px; color: var(--ink2); line-height: 1.5">{{tabNote}}</p>`, L + ' tab rows');

  s = between(s, '<section class="p" style="padding: 14px">', '</section>', TICKET, L + ' ticket');
  s = between(s, '<footer', '</footer>', `<footer style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 6px 20px; border-top: 1px solid var(--rule)">
<span class="c" style="color: var(--teal)">Live</span>
<a class="c" href="Watchlist.dc.html">{{watchCount}}</a>
<a class="c" href="Compare.dc.html">Compare</a>
<a class="c" href="Calendar.dc.html">Calendar</a>
<span class="l" style="margin-left: auto">{{footNote}}</span>
</footer>`, L + ' footer');

  // Logic.
  s = once(s, `weeks: 12, waiting: 0, fresh: false }, more || {});`, `weeks: 12, waiting: 0, fresh: false, offer: null }, more || {});`, L + ' row');
  s = once(s, `      row('diego', 'Diego Alvarez', 'Endurance · Marathon', 'Austin, TX', 'Trainer', 'endurance', 95, 'session', 26, 32, 2, 9.8, 201, 'Pro', 1640, '~3 h', '9 mo'),
      row('rae',`, `      row('leo', 'Leo Martins', 'Powerlifting', 'Lisbon', 'Trainer', 'strength', 105, 'session', 33, 35, 1, 9.7, 164, 'Pro', 1890, '~4 h', '8 mo'),
      row('diego', 'Diego Alvarez', 'Endurance · Marathon', 'Austin, TX', 'Trainer', 'endurance', 95, 'session', 26, 32, 2, 9.8, 201, 'Pro', 1640, '~3 h', '9 mo'),
      row('rae',`, L + ' leo');
  s = once(s, `row('nadia', 'Nadia Chen', 'Gut health & functional', 'Toronto', 'Nutritionist', 'nutrition', 125, 'month', 3, 20, 2, null, 0, 'Certified', 120, '~1 h', '—', { fresh: true, weeks: 3 }),`,
    `row('nadia', 'Nadia Chen', 'Gut health & functional nutrition', 'Toronto', 'Nutritionist', 'nutrition', 125, 'month', 2, 10, 2, null, 0, 'Certified', 120, '~1 h', '—', { fresh: true, weeks: 2, offer: { now: 95, was: 125, total: 5, left: 3 } }),`, L + ' nadia busy');
  s = once(s, `row('nadia', 'Nadia Chen', 'Gut health & functional', 'Toronto', 'Nutritionist', 'nutrition', 125, 'month', 1, 10, 0, null, 0, 'Certified', 40, '—', '—', { fresh: true, weeks: 2 }),`,
    `row('nadia', 'Nadia Chen', 'Gut health & functional nutrition', 'Toronto', 'Nutritionist', 'nutrition', 125, 'month', 1, 10, 0, null, 0, 'Certified', 40, '—', '—', { fresh: true, weeks: 2, offer: { now: 95, was: 125, total: 5, left: 4 } }),`, L + ' nadia quiet');
  s = once(s, `    const full = cur.clients >= cur.cap;
`, `    const full = cur.clients >= cur.cap;
    const FIT = { maya: 94, leo: 88, tomas: 81, diego: 62, rae: 58, cal: 55, kenji: 51, priya: 47, nadia: 44 };${TK_HEAD('full')}
`, L + ' head');
  s = once(s, `const ev = (id, who, what, tag, tone, ago) => ({ ini: inits(list.find((c) => c.id === id).name), who, what, tag, tone, ago, pick:`,
    `const ev = (id, who, what, tag, tone, ago, prog) => ({ ini: inits(list.find((c) => c.id === id).name), who, what, tag, tone, ago, prog: !!prog, pick:`, L + ' ev');
  s = once(s, `ev('maya', 'A client of Maya Okafor', 'squatted 100 kg', 'Client result', T, '2 h'),`,
    `ev('maya', 'A client of Maya Okafor', 'squatted 100 kg on Strength Block 3', 'Client result', T, '2 h', true),`, L + ' ev maya');
  s = once(s, PRICE_STAT_OLD, PRICE_STAT_NEW, L + ' price stat');
  s = once(s, PRICE_LINE_OLD, PRICE_LINE_NEW, L + ' price line');
  s = once(s, `note: i === slotIx ? 'Picked ✓' : '20 min', tone: i === slotIx ? T : G`, `note: i === slotIx ? (booked ? 'Booked ✓' : 'Picked ✓') : '20 min', tone: i === slotIx ? T : G`, L + ' slot note');
  s = once(s, `    const pack = (a) => a.map(([x, y, z]) => ({ a: x, b: y, c: z }));
    const rows = tab === 'programs' ? pack(PROG[cur.focus])
      : none ? []
      : tab === 'results' ? pack(RES[cur.focus])`, `    const isMaya = cur.id === 'maya' && !quiet;
    const pack = (a, prog) => a.map(([x, y, z], i) => ({ a: x, b: y, c: z, prog: !!(prog && prog(i)) }));
    const rows = tab === 'programs' ? pack(PROG[cur.focus], (i) => isMaya && i === 0)
      : none ? []
      : tab === 'results' ? pack(RES[cur.focus], () => isMaya)`, L + ' rows');
  s = once(s, `      footNote: quiet ?`, `      fit: FIT[cur.id] + '% fit for you',
      toMaya: isMaya, toNadia: cur.id === 'nadia',
${TK_VALS('times[slotIx]', 'full', 'cur.waiting')}      footNote: quiet ?`, L + ' return');
  return s;
};

export const light = (src) => {
  let s = once(src, '<title>Coach Board</title>', '<title>Coach Board, light</title>', 'Light title');
  s = once(s, '"light":{"editor":"boolean","default":false', '"light":{"editor":"boolean","default":true', 'Light default');
  return once(s, '/*L*/false', '/*L*/true', 'Light flag');
};
export const quiet = (src) => {
  let s = once(src, '<title>Coach Board</title>', '<title>Coach Board on a quiet week</title>', 'Quiet title');
  s = once(s, '"quiet":{"editor":"boolean","default":false', '"quiet":{"editor":"boolean","default":true', 'Quiet default');
  return once(s, '/*Q*/false', '/*Q*/true', 'Quiet flag');
};

// ───────────────────────── All coaches ─────────────────────────
const COACH_CELL_INNER = `<span style="flex: none; width: 30px; height: 30px; border-radius: 6px; background: var(--panel2); display: grid; place-items: center; font-weight: 600; font-size: 11.5px" aria-hidden="true">{{c.ini}}</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600">{{c.name}}</span><span style="display: block; font-size: 12px; color: {{c.subTone}}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{c.sub}}</span></span>`;
const COACH_CELL_STYLE = 'display: flex; align-items: center; gap: 10px; min-height: 44px; min-width: 0';

export const coaches = () => {
  let s = read('Coaches');
  const L = 'Coaches';
  s = header(s, webHeader('coaches'), L);
  s = once(s, 'grid-template-columns:minmax(210px,1fr) 104px 70px 84px 96px 78px 84px 112px 88px', 'grid-template-columns:minmax(220px,1fr) 56px 104px 70px 84px 96px 78px 84px 112px 88px', L + ' grid');
  s = once(s, 'min-height: 1260px', 'min-height: 1320px', L + ' min-height');
  s = once(s, '"height":1260}', '"height":1320}', L + ' preview');
  s = once(s, 'min-width: 1010px', 'min-width: 1080px', L + ' table width');
  s = once(s, `<p style="margin: 4px 0 0; color: var(--ink2)">Every coach on Shape, ranked by what changed this week.</p>`,
    `<p style="margin: 4px 0 0; max-width: 78ch; line-height: 1.5; color: var(--ink2)">Every coach on Shape, ranked by what changed this week. Fit is how well a coach matches what you told us: build strength, up to $150 a session, mornings.</p>`, L + ' intro');
  s = once(s, `<span>Coach</span><span>Price</span>`, `<span>Coach</span><span>Fit</span><span>Price</span>`, L + ' head row');
  s = between(s, `<a href="Main.dc.html" style="display: flex; align-items: center; gap: 10px; min-height: 44px; min-width: 0">`, '</a>', `<div style="min-width: 0">
<sc-if value="{{c.toMaya}}" hint-placeholder-val="{{ false }}">
<a href="Profile.dc.html" style="${COACH_CELL_STYLE}">
${COACH_CELL_INNER}
</a>
</sc-if>
<sc-if value="{{c.toNadia}}" hint-placeholder-val="{{ false }}">
<a href="ProfileNew.dc.html" style="${COACH_CELL_STYLE}">
${COACH_CELL_INNER}
</a>
</sc-if>
<sc-if value="{{c.plain}}" hint-placeholder-val="{{ true }}">
<div style="${COACH_CELL_STYLE}">
${COACH_CELL_INNER}
</div>
</sc-if>
</div>
<span class="n" style="font-weight: 600; color: {{c.fitTone}}">{{c.fit}}</span>`, L + ' coach cell');
  s = once(s, `<aside style="flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 12px">
`, `<aside style="flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 12px">

<section class="p" style="padding: 14px">
<h2 style="margin: 0; font-size: 15px; font-weight: 600">Compare two coaches</h2>
<p style="margin: 6px 0 0; font-size: 13px; line-height: 1.5; color: var(--ink2)">Two coaches on one chart, then side by side.</p>
<a class="c" href="Compare.dc.html" style="width: 100%; box-sizing: border-box; justify-content: center; min-height: 44px; margin-top: 12px">Compare Maya and Leo →</a>
</section>
`, L + ' compare panel');

  // Logic.
  s = once(s, `row('nadia', 'Nadia Chen', 'Gut health & functional · Toronto', 'nutrition', 125, 'month', 3, 20, 2, null, 'Sat 9:00 am', true),`,
    `row('nadia', 'Nadia Chen', 'Gut health & functional nutrition · Toronto', 'nutrition', 95, 'month', 2, 10, 2, null, 'Sat 9:00 am', true),`, L + ' nadia');
  s = once(s, `    const GOALS = [`, `    const FIT = { maya: 94, leo: 88, tomas: 81, jordan: 66, diego: 62, amara: 60, rae: 58, omar: 57, cal: 55, zoe: 53, kenji: 51, claire: 49, priya: 47, nadia: 44 };
    const GOALS = [`, L + ' fit map');
  s = once(s, `const SORTS = [['trending', 'Trending'],`, `const SORTS = [['trending', 'Trending'], ['fit', 'Best fit'],`, L + ' sorts');
  s = once(s, `      trending: (a, b) => b.wk - a.wk || b.clients - a.clients,`, `      trending: (a, b) => b.wk - a.wk || b.clients - a.clients,
      fit: (a, b) => FIT[b.id] - FIT[a.id],`, L + ' sort fit');
  s = once(s, `        ini: inits(c.name), name: c.name, role: c.role,`, `        ini: inits(c.name), name: c.name + (c.id === 'maya' || c.id === 'nadia' ? ' →' : ''),
        sub: c.id === 'nadia' ? 'Launch offer · $95 a month for the first 5 clients' : c.role, subTone: c.id === 'nadia' ? A : G,
        toMaya: c.id === 'maya', toNadia: c.id === 'nadia', plain: c.id !== 'maya' && c.id !== 'nadia',
        fit: FIT[c.id] + '%', fitTone: FIT[c.id] >= 80 ? T : FIT[c.id] >= 60 ? I : I2,`, L + ' row vals');
  return s;
};

// ───────────────────────── Coach profile ─────────────────────────
export const profile = () => {
  let s = read('Profile');
  const L = 'Profile';
  s = header(s, webHeader('coaches'), L);
  s = once(s, 'min-height: 2180px', 'min-height: 2360px', L + ' min-height');
  s = once(s, '"height":2180}', '"height":2360}', L + ' preview');
  s = once(s, `.cta{width:100%;min-height:48px;border:0;border-radius:6px;background:var(--acc);color:#0a1114;font-weight:600;font-size:15px}`, CTA_CSS('var(--acc)', '#0a1114'), L + ' css');
  s = once(s, `<span class="l" style="padding: 4px 8px; border: 1px solid var(--rule); border-radius: 4px">{{kind}}</span>
</div>`, `<span class="l" style="padding: 4px 8px; border: 1px solid var(--rule); border-radius: 4px">{{kind}}</span>
<span class="l" style="padding: 4px 8px; border: 1px solid var(--teal); border-radius: 4px; color: var(--teal)">{{fit}}</span>
<a class="l" href="Leaderboard.dc.html" style="padding: 4px 8px; border: 1px solid var(--rule); border-radius: 4px; color: var(--ink)">Rank ${RANK.maya} this week →</a>
</div>`, L + ' fit chip');
  s = once(s, `<button class="c" style="background: var(--panel)">Share</button>`, `<a class="c" href="Compare.dc.html" style="background: var(--panel)">Compare</a>`, L + ' compare');
  s = once(s, `<div class="n" style="margin-top: 10px; font-size: 16px; font-weight: 600">$59</div></div>`,
    `<div class="n" style="margin-top: 10px; font-size: 16px; font-weight: 600">$59</div><a class="c" href="Program.dc.html" style="width: 100%; box-sizing: border-box; justify-content: center; margin-top: 10px">See the program →</a></div>`, L + ' studio card');
  s = once(s, `<div class="n" style="margin-top: 10px; font-size: 16px; font-weight: 600">$125 <span style="font-size: 12px; font-weight: 400; color: var(--ink3)">per month</span></div>`,
    `<div class="n" style="margin-top: 10px; font-size: 16px; font-weight: 600; color: var(--amber)">$95 <span style="font-size: 12px; font-weight: 400; color: var(--ink3)">per month for the first 5 clients, then $125</span></div>`, L + ' nadia price');
  s = once(s, `<div style="font-weight: 500">{{x.a}}</div><div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{x.b}}</div></div><span class="n" style="flex: none; font-size: 12px; color: var(--ink2)">{{x.c}}</span></div>
</sc-for>
<p style="margin: 0; padding: 12px 16px; border-top: 1px solid var(--rule); color: var(--ink2); line-height: 1.5">{{resultNote}}</p>`,
    `<div style="font-weight: 500">{{x.a}}</div><div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{x.b}}</div></div>
${PROG_LINK}<span class="n" style="flex: none; font-size: 12px; color: var(--ink2)">{{x.c}}</span></div>
</sc-for>
<p style="margin: 0; padding: 12px 16px; border-top: 1px solid var(--rule); color: var(--ink2); line-height: 1.5">{{resultNote}}</p>`, L + ' result rows');
  s = between(s, '<section class="p" style="padding: 14px">', '</section>', TICKET + `

<section class="p">
<div style="display: flex; align-items: baseline; gap: 10px; padding: 12px 14px">
<h2 class="h" style="font-size: 15px">Your fit</h2>
<span class="n" style="margin-left: auto; font-size: 20px; font-weight: 600; color: var(--teal)">{{fitBig}}</span>
</div>
<sc-for list="{{fitRows}}" as="f" hint-placeholder-count="4">
<div style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-top: 1px solid var(--rule)">
<span class="n" aria-hidden="true" style="flex: none; width: 16px; color: {{f.tone}}">{{f.mark}}</span>
<span style="flex: 1; min-width: 0">{{f.t}}</span>
</div>
</sc-for>
<p style="margin: 0; padding: 12px 14px; border-top: 1px solid var(--rule); font-size: 12.5px; line-height: 1.5; color: var(--ink3)">From what you told us: build strength, up to $150 a session, mornings.</p>
</section>`, L + ' ticket');

  // Logic.
  s = once(s, `const pack = (a) => a.map(([x, y, z, tone]) => ({ a: x, b: y, c: z, tone: tone || G }));`, `const pack = (a, prog) => a.map(([x, y, z, tone]) => ({ a: x, b: y, c: z, tone: tone || G, prog: !!prog }));`, L + ' pack');
  s = once(s, `results: [['A client squatted 100 kg for the first time', '12 weeks in', 'This week'], ['A client added 15 kg to their deadlift', 'Strength Block 3', 'Last week'], ['A client logged 24 sessions in a row', 'No missed weeks', 'Last week']],`,
    `results: [['A client squatted 100 kg for the first time', 'On Strength Block 3 · second round', 'This week'], ['A client added 15 kg to their deadlift', 'On Strength Block 3 · two rounds', 'Last week'], ['A client logged 24 sessions in a row', 'On Strength Block 3 · no missed weeks', 'Last week']],`, L + ' maya results');
  s = once(s, `price: 120, per: 'session', clients: 38, cap: 42, wk: 3, rating: 9.9, reviews: 284, score: 2480, reply: '~2 h', stay: '7 mo', weeks: 12,`,
    `price: 120, per: 'session', clients: 38, cap: 42, wk: 3, rating: 9.9, reviews: 284, score: 2480, reply: '~2 h', stay: '7 mo', weeks: 12, offer: null,`, L + ' maya offer');
  s = once(s, `price: 125, per: 'month', clients: 1, cap: 10, wk: 0, rating: null, reviews: 0, score: 40, reply: '—', stay: '—', weeks: 2,`,
    `price: 125, per: 'month', clients: 2, cap: 10, wk: 2, rating: null, reviews: 0, score: 120, reply: '~1 h', stay: '—', weeks: 2, offer: { now: 95, was: 125, total: 5, left: 3 },`, L + ' nadia numbers');
  s = once(s, `rank: 'Just listed · 2 days ago',`, `rank: 'Just listed · 9 days ago',`, L + ' nadia rank');
  s = once(s, `activity: [['Opened 5 intro times for this week', 'Intros', '2 d', T], ['Listed on Shape', 'Just listed', '2 d', A], ['Certificate and insurance checked by Shape', 'Verified', '3 d', T]],`,
    `activity: [['Took on a second client', 'New client', '1 d', T], ['Opened 5 intro times for this week', 'Intros', '2 d', T], ['Listed on Shape, with a launch offer', 'Just listed', '9 d', A], ['Certificate and insurance checked by Shape', 'Verified', '10 d', T]],`, L + ' nadia activity');
  s = once(s, `    const first = cur.name.split(' ')[0];
`, `    const first = cur.name.split(' ')[0];${TK_HEAD('false')}
    const FITS = fresh
      ? { big: '44%', rows: [[false, 'Coaches nutrition, not strength'], [true, '$95 a month with the launch offer'], [true, 'Free on Sat and Mon mornings'], [true, '8 spots open']] }
      : { big: '94%', rows: [[true, 'Coaches strength, your goal'], [true, '$120 a session, inside your $150'], [true, 'Free on Sat and Mon mornings'], [true, '4 spots open']] };
`, L + ' head');
  s = once(s, PRICE_STAT_OLD, PRICE_STAT_NEW, L + ' price stat');
  s = once(s, PRICE_LINE_OLD, PRICE_LINE_NEW, L + ' price line');
  s = once(s, `note: i === slotIx ? 'Picked ✓' : '20 min', tone: i === slotIx ? AC : G`, `note: i === slotIx ? (booked ? 'Booked ✓' : 'Picked ✓') : '20 min', tone: i === slotIx ? AC : G`, L + ' slot note');
  s = once(s, `results: pack(cur.results),`, `results: pack(cur.results, !fresh),`, L + ' results');
  s = once(s, `      footNote: 'Example data · numbers made up for the mockup',`, `      fit: FITS.big + ' fit for you', fitBig: FITS.big,
      fitRows: FITS.rows.map(([ok, t]) => ({ mark: ok ? '✓' : '–', tone: ok ? T : G, t })),
${TK_VALS('cur.times[slotIx]', 'false', '0')}      footNote: 'Example data · numbers made up for the mockup',`, L + ' return');
  return s;
};

export const profileNew = (src) => {
  let s = once(src, '<title>Coach profile</title>', '<title>Profile of a coach who just listed</title>', 'ProfileNew title');
  s = once(s, 'min-height: 2360px', 'min-height: 1890px', 'ProfileNew min-height');
  s = once(s, '"default":"#e07a5f"', '"default":"#d8b25a"', 'ProfileNew accent default');
  s = once(s, '"cover":{"editor":"boolean","default":true', '"cover":{"editor":"boolean","default":false', 'ProfileNew cover default');
  s = once(s, '"fresh":{"editor":"boolean","default":false', '"fresh":{"editor":"boolean","default":true', 'ProfileNew fresh default');
  s = once(s, '"height":2360}', '"height":1890}', 'ProfileNew preview');
  s = once(s, '/*F*/false', '/*F*/true', 'ProfileNew F');
  s = once(s, `/*A*/'#e07a5f'`, `/*A*/'#d8b25a'`, 'ProfileNew A');
  s = once(s, 'Rank ' + RANK.maya + ' this week →', 'Rank ' + RANK.nadia + ' this week →', 'ProfileNew rank');
  return once(s, '/*C*/true', '/*C*/false', 'ProfileNew C');
};

// ───────────────────────── The coach's side ─────────────────────────
// The coach's Today, in sections: what to do, how the week is going, who needs you. The
// panels keep their holes; only the page around them changes. Money is not here: Business owns it.
const DASH_H = 1886;
const DASH_MAIN = `<main style="flex: 1; display: flex; flex-direction: column; gap: 44px; padding: 32px 20px 48px">

${pTitle('Today', 'Friday, December 4')}

${pSection('Do next', 'Five things, in the order they matter today', '', `<div style="${P_COLS}">

<div class="p" style="${P_WIDE}; ${P_RING}; overflow: hidden">
<div style="margin-top: -1px">
<sc-for list="{{todo}}" as="x" hint-placeholder-count="5">
<div class="row" style="min-height: 72px; box-sizing: border-box; padding: 12px 20px">
<div style="flex: 1; min-width: 0"><div style="font-size: 15px; font-weight: 600">{{x.a}}</div><div style="margin-top: 2px; font-size: 12.5px; line-height: 1.4; color: {{x.tone}}">{{x.b}}</div></div>
<button class="c" style="flex: none; min-width: 96px; justify-content: center; min-height: 44px">{{x.act}}</button>
</div>
</sc-for>
</div>
</div>

<div class="p" style="${P_SIDE}; overflow: hidden">
<div style="display: flex; align-items: baseline; gap: 8px; padding: 16px 20px 12px">
<h3 class="h">Your intro times</h3>
<span class="l" style="margin-left: auto">This week</span>
</div>
<sc-for list="{{slots}}" as="s" hint-placeholder-count="6">
<div class="row" style="min-height: 44px; padding: 0 20px; box-sizing: border-box">
<span style="width: 44px; font-weight: 600">{{s.day}}</span>
<span class="n" style="flex: 1; font-size: 13px">{{s.time}}</span>
<span class="l" style="color: {{s.tone}}">{{s.note}}</span>
</div>
</sc-for>
<div style="padding: 12px 20px; border-top: 1px solid var(--rule)"><button class="c" style="width: 100%; justify-content: center; min-height: 44px">＋ Add intro times</button></div>
</div>

</div>`)}

${pSection('This week', 'Your numbers, and what is happening on your page', '<a href="Business.dc.html" style="color: var(--teal)">Business →</a>', `<div class="p" style="display: flex; flex-wrap: wrap; overflow: hidden">
<sc-for list="{{kpis}}" as="s" hint-placeholder-count="6">
<div style="flex: 1 1 150px; padding: 16px 20px; margin-left: -1px; border-left: 1px solid var(--rule)">
<div class="l">{{s.k}}</div>
<div class="n" style="margin-top: 8px; font-size: 22px; font-weight: 600; color: {{s.tone}}">{{s.v}}</div>
<div style="margin-top: 4px; font-size: 12.5px; color: var(--ink3)">{{s.sub}}</div>
</div>
</sc-for>
</div>
<div style="${P_COLS}; align-items: stretch">

<div class="p" style="${P_WIDE}; box-sizing: border-box; padding: 20px">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px">
<sc-for list="{{metrics}}" as="m" hint-placeholder-count="3">
<button class="c" onClick="{{m.pick}}" style="border-color: {{m.bd}}; color: {{m.ink}}">{{m.label}}</button>
</sc-for>
<span class="l" style="margin-left: 6px">12 weeks</span>
<span style="margin-left: auto"><span class="n" style="font-size: 22px; font-weight: 600">{{bigVal}}</span><span class="n" style="margin-left: 10px; font-size: 12px; color: var(--teal)">{{bigDelta}}</span></span>
</div>
<svg viewBox="0 0 600 170" preserveAspectRatio="none" role="img" aria-label="{{chartLabel}}" style="display: block; width: 100%; height: 210px; margin-top: 12px">
<line x1="0" y1="32" x2="600" y2="32" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="91" x2="600" y2="91" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="150" x2="600" y2="150" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<polygon points="{{area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>12 weeks ago</span><span>This week</span></div>
</div>

<div class="p" style="${P_SIDE}; overflow: hidden">
<div style="display: flex; align-items: center; gap: 8px; padding: 16px 20px 12px">
<h3 class="h">Live on your page</h3>
<span style="width: 7px; height: 7px; border-radius: 50%; background: var(--teal)" aria-hidden="true"></span>
</div>
<sc-for list="{{tape}}" as="x" hint-placeholder-count="4">
<div class="row" style="padding: 12px 20px"><div style="flex: 1; min-width: 0"><div>{{x.a}}</div><div class="l" style="margin-top: 5px; color: {{x.tone}}">{{x.b}}</div></div><span class="n" style="flex: none; font-size: 11px; color: var(--ink3)">{{x.c}}</span></div>
</sc-for>
</div>

</div>`)}

${pSection('Your clients', 'Who needs you first is at the top', '<a href="Clients.dc.html" style="color: var(--teal)">All 38 →</a>', `<div style="${P_COLS}">

<div id="clients" class="p" style="${P_WIDE}; overflow: hidden">
<div style="overflow-x: auto">
<div style="min-width: 740px">
<div class="g l" style="min-height: 38px"><span>Client</span><span>On</span><span>Since</span><span>This week</span><span>Streak</span><span>Last logged</span><span>Status</span></div>
<sc-for list="{{clients}}" as="c" hint-placeholder-count="7">
<div class="g" style="min-height: 54px; border-top: 1px solid var(--rule)">
<span style="font-weight: 600">{{c.name}}</span>
<span style="font-size: 13px; color: var(--ink2)">{{c.plan}}</span>
<span class="n" style="font-size: 12.5px">{{c.since}}</span>
<span style="display: flex; align-items: center; gap: 8px"><span class="n" style="font-size: 12.5px; white-space: nowrap">{{c.week}}</span><span style="flex: 1; height: 6px; border-radius: 3px; background: var(--rule); overflow: hidden" aria-hidden="true"><span style="display: block; height: 100%; width: {{c.pct}}; background: var(--teal)"></span></span></span>
<span class="n" style="font-size: 12.5px">{{c.streak}}</span>
<span style="font-size: 13px; color: var(--ink2)">{{c.last}}</span>
<span class="l" style="color: {{c.tone}}">{{c.status}}</span>
</div>
</sc-for>
</div>
</div>
</div>

<div class="p" style="${P_SIDE}; padding: 20px">
<h3 class="h">Room for more</h3>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 12px">
<span class="n" style="font-size: 30px; font-weight: 600; line-height: 1">4</span>
<span style="color: var(--ink2)">spots left of 42</span>
</div>
<div style="margin-top: 4px; font-size: 12.5px; color: var(--ink3)">At this pace you are full in about 10 days.</div>
<div role="img" aria-label="38 of 42 client spots taken" style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 14px">
<sc-for list="{{seats}}" as="q" hint-placeholder-count="42">
<span style="width: 12px; height: 12px; border-radius: 3px; background: {{q.bg}}"></span>
</sc-for>
</div>
<button class="c" style="width: 100%; justify-content: center; min-height: 44px; margin-top: 16px">Change my spots</button>
</div>

</div>`)}

</main>`;

export const dashboard = () => {
  let s = header(read('Dashboard'), coachHeader('today', { today: '#top' }), 'Dashboard');
  const a = s.indexOf('<main '), b = s.indexOf('</main>') + 7;
  if (a < 0 || b < 7 || s.indexOf('<main ', a + 1) >= 0) throw new Error('Dashboard main: expected exactly one <main>');
  s = s.slice(0, a) + DASH_MAIN + s.slice(b);
  s = once(s, 'min-height: 1200px; box-sizing: border-box; background: var(--bg)', 'min-height: ' + DASH_H + 'px; box-sizing: border-box; background: var(--bg)', 'Dashboard height');
  s = once(s, '"$preview":{"width":1440,"height":1200}', '"$preview":{"width":1440,"height":' + DASH_H + '}', 'Dashboard preview height');
  // Jo is the member whose own pages are drawn: 2 of her 4 sessions so far this week, 23 days in a row.
  return once(s, "['Jo R.', 'Monthly coaching', '9 mo', 3, 3, '14 wk', 'Today', 'On track', G]", "['Jo R.', 'Monthly coaching', '9 mo', 2, 4, '3 wk', 'Today', 'On track', G]", 'Dashboard Jo row');
};
export const customize = () => {
  let s = header(read('Customize'), coachHeader('page', { page: '#top' }), 'Customize');
  s = once(s, 'min-height: 1120px', 'min-height: 1180px', 'Customize min-height');
  return once(s, '"height":1120}', '"height":1180}', 'Customize preview');
};
