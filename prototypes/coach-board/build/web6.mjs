// A coach's page as a visitor sees it, Compare, and the coach's Make it yours, made simple
// (owner, 2026-12-14: "simplify website so data matches"). Each is the phone's screen set out
// for a wide screen, with the phone's own facts and wording (app.mjs): change one there,
// change it here. A coach's page is six plain facts, the booking card, Your fit and client
// results. Compare is one table. Make it yours is the look, and five switches.
import { page, webHeader, coachHeader, LIB, FOOT, C_ROOT, C_COLS as COLS, C_COL as COL, C_SIDE as SIDE, pTitle as TITLE, cIf as IF, cFor as FOR, cList as LIST, cTwo as TWO } from './lib.mjs';
import { CSS as CALM, WRAP, MAIN, NARROW, H2, SET } from './web5.mjs';

const IMG = {
  maya: '/_blob/cb080c4294d7003fe30d4b82c959c7cf',
  nadia: '/_blob/38ef34563c353344d84b7659a58efd16',
  a: '/_blob/a0372b30c148125401a6a09829dd145a',
  b: '/_blob/a380613e29ca6ee584e3c320b40225d2',
  c: '/_blob/2bf2a32de33d1b79fc6c154567eef63a',
  n: '/_blob/0fedee57bdb05c1b6af118037658ea8a',
};
const CSS = CALM + `
.bd{--acc:#34d6c5}
.g{display:grid;grid-template-columns:minmax(120px,.8fr) minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;padding:0 20px}`;
// The coach's own colour rides on the page: the line over the photo and the button to book.
const ROOT = (h) => C_ROOT(h).replace('style="', 'style="--acc: {{acc}}; ');
const COVER = 'position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover';
const SHADE = '<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(7,13,16,.95) 0%, rgba(7,13,16,.82) 50%, rgba(7,13,16,.35) 100%)"></div>';
const SMALL = 'font-size: 12.5px; color: var(--ink3)';
const ACC_CTA = 'background: var(--acc); color: #04211e';
const FACTS = (list) => `<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 16px">
${FOR(list, 's', 6, `<div>
<div style="${SMALL}">{{s.k}}</div>
<div style="margin-top: 2px; font-size: 22px; font-weight: 600; line-height: 1.2; color: {{s.tone}}">{{s.v}}</div>
<div class="t2">{{s.sub}}</div>
</div>`)}
</div>`;
const KV = (list) => FOR(list, 'x', 3, `<div style="display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid var(--rule)"><span style="color: var(--ink2)">{{x.k}}</span><span style="text-align: right">{{x.v}}</span></div>`);
const CHIPS = (list, n) => FOR(list, 'x', n, `<button class="c" onClick="{{x.pick}}" aria-pressed="{{x.on}}" style="min-height: 44px; border-color: {{x.bd}}; color: {{x.ink}}; background: {{x.bg}}">{{x.label}}</button>`);

// What a coach's clients did, by what the coach teaches, and each coach's one line. The phone's own.
const DATA = `
    const RES = {
      strength: [['A client squatted 100 kg for the first time', 'Strength Block 3', 'This week'], ['A client added 15 kg to their deadlift', 'Strength Block 3', 'Last week'], ['A client logged 24 sessions in a row', 'Strength Block 3', 'Last week']],
      endurance: [['A client ran a 3:04 marathon', 'Marathon Build 16', 'This week'], ['A client finished a first half marathon', 'Marathon Build 16', 'Last week'], ['A client held 4:20 per km for 10 km', 'Marathon Build 16', '2 weeks ago']],
      nutrition: [['A client hit their protein target 28 days running', 'Two-week meal plan', 'This week'], ['A client raced with no stomach trouble', 'Two-week meal plan', 'Last week'], ['A client cooked from the plan 5 nights a week', 'Two-week meal plan', '2 weeks ago']],
      mobility: [['A client touched their toes for the first time in years', 'Desk Reset', 'This week'], ['A client went back to squatting after knee surgery', 'Desk Reset', 'Last week'], ['A client sat a full day without back pain', 'Desk Reset', '2 weeks ago']],
    };
    const WHY = {
      maya: 'Tempo-based strength blocks, and a written note after every session.', leo: 'Powerlifting for people with a day job. Three lifts, done properly.', tomas: 'Olympic lifts taught slowly, then loaded.',
      diego: 'Marathon plans that fit around a working week.', rae: 'Fueling for race day and the weeks before it.', cal: 'From a first 5K to a marathon, one block at a time.',
      kenji: 'Swim, bike and run, balanced so nothing breaks.', priya: 'Mobility that gets you back to what you stopped doing.', nadia: 'Plant-forward plans for a calmer gut.',
    };
    // The six facts a coach's page shows. show says which the coach left on.
    const facts = (c, show) => [
      { k: 'Price', v: '$' + priceOf(c), sub: c.offer ? 'then $' + c.offer.was : 'per ' + c.per, tone: c.offer ? A : I },
      show.clients ? { k: 'Clients', v: String(c.clients), sub: 'of ' + c.cap + ' spots', tone: I } : null,
      { k: 'Rating', v: c.rating == null ? 'New' : c.rating + '/10', sub: c.reviews ? fmt(c.reviews) + ' reviews' : 'No reviews yet', tone: I },
      show.score ? { k: 'Shape Score', v: fmt(c.score), sub: c.tier, tone: I } : null,
      show.reply ? { k: 'Replies in', v: c.reply, sub: 'typically', tone: I } : null,
      show.stay ? { k: 'Clients stay', v: c.stay, sub: c.stay === '—' ? 'Too early to say' : 'on average', tone: I } : null,
    ].filter(Boolean);
    const ALL_ON = { clients: true, score: true, results: true, reply: true, stay: true };
`;

// ───────────────────────── A coach's page ─────────────────────────
// One coach per artboard: Maya, long listed, and Nadia, who listed nine days ago.
const coachPage = (id, title, h, accent) => page({
  title,
  css: CSS,
  props: {
    accent: { editor: 'color', default: accent, options: ['#e07a5f', '#34d6c5', '#d8b25a', '#8fb8ff'], section: 'Coach colour' },
    cover: { editor: 'boolean', default: true, section: 'Background photo' },
    $preview: { width: 1440, height: h },
  },
  root: `<div id="top" ${ROOT(h)}>

${webHeader('coaches')}

<main style="${MAIN}; padding-top: 12px">

<a href="Coaches.dc.html" style="align-self: flex-start; display: inline-flex; align-items: center; min-height: 44px; color: var(--ink2)">← All coaches</a>

<section class="p" style="position: relative; overflow: hidden; margin-top: -12px; border-top: 3px solid var(--acc)">
${IF('cover', `<div aria-hidden="true" style="position: absolute; inset: 0">
<img src="${id === 'maya' ? IMG.a : IMG.n}" alt="" style="${COVER}">
${SHADE}
</div>`, true)}
<div style="position: relative; display: flex; flex-wrap: wrap; align-items: flex-end; gap: 20px; min-height: {{pf.heroMin}}; box-sizing: border-box; padding: 24px">
<img src="${IMG[id]}" alt="" style="flex: none; width: 96px; height: 96px; object-fit: cover; border-radius: 10px">
<div style="flex: 1 1 320px; min-width: 0">
<h1 style="margin: 0; font-size: 32px; font-weight: 600; line-height: 1.15">{{pf.name}}</h1>
<div style="margin-top: 4px; color: var(--ink2)">{{pf.role}}</div>
<div style="margin-top: 10px; font-size: 13.5px"><span style="color: var(--teal)">✓ Verified</span><span style="color: var(--ink2)"> · {{pf.fit}} for you</span></div>
<p style="margin: 8px 0 0; max-width: 60ch; line-height: 1.5; color: var(--ink2)">{{pf.why}}</p>
</div>
<button class="c" onClick="{{pf.save}}" aria-pressed="{{pf.saved}}" aria-label="{{pf.saveAria}}" style="flex: none; min-height: 44px; background: var(--panel); border-color: {{pf.saveBd}}; color: {{pf.saveTone}}">{{pf.saveLabel}}</button>
</div>
</section>

<div style="${COLS}">

<div style="${COL}">
${IF('pf.hasOffer', `<p style="margin: 0; padding: 12px 16px; border: 1px solid var(--amber); border-radius: 10px; line-height: 1.45; color: var(--amber)">Launch offer · {{pf.offer}}</p>`)}

<section class="p" style="padding: 20px">
${FACTS('pf.stats')}
</section>

<section class="p" style="overflow: hidden">
<div style="display: flex; align-items: baseline; gap: 12px; padding: 16px 20px 12px"><h2 style="${H2}">Your fit</h2><span style="margin-left: auto; font-size: 20px; font-weight: 600; color: var(--teal)">{{pf.fitBig}}</span></div>
${FOR('pf.fitRows', 'r', 4, `<div style="display: flex; gap: 10px; padding: 10px 20px; border-top: 1px solid var(--rule)"><span aria-hidden="true" style="flex: none; width: 16px; color: {{r.tone}}">{{r.mark}}</span><span style="flex: 1; min-width: 0">{{r.t}}</span></div>`)}
<p style="margin: 0; padding: 12px 20px; border-top: 1px solid var(--rule); ${SMALL}; line-height: 1.5">From what you told us: build strength, up to $150 a session, mornings.</p>
</section>

${LIST('Client results', '', `${FOR('pf.results', 'x', 3, `<div class="rw" style="min-height: 68px">
${TWO('{{x.a}}', '{{x.b}} · {{x.c}}')}
<a href="Program.dc.html" style="flex: none; display: inline-flex; align-items: center; min-height: 44px; color: var(--teal)">See the program</a>
</div>`)}
${IF('pf.noResults', `<p style="margin: 0; padding: 14px 20px; border-top: 1px solid var(--rule); line-height: 1.5; color: var(--ink2)">No results logged yet. They show up here when a client logs one.</p>`)}`)}
</div>

<aside style="${SIDE}">

<section class="p" style="padding: 20px">
${IF('tk.pick', `<div>
<div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 28px; font-weight: 600; line-height: 1">{{tk.price}}</span><span style="color: var(--ink2)">{{tk.per}}</span></div>
<div style="margin-top: 6px; color: {{tk.spotTone}}">{{tk.spots}}</div>
${IF('tk.modesOn', `<div style="display: flex; gap: 8px; margin-top: 16px">
${FOR('tk.modes', 'm', 2, `<button class="c" onClick="{{m.pick}}" aria-pressed="{{m.on}}" style="flex: 1; justify-content: center; min-height: 44px; font-weight: 600; border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>`)}
</div>`, true)}
${IF('tk.slotsOn', `<div style="margin-top: 16px">
<div style="${SMALL}">Open intro times · free, 20 minutes</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px">
${CHIPS('tk.slots', 5)}
</div>
</div>`, true)}
<button class="cta" onClick="{{tk.next}}" style="margin-top: 16px; ${ACC_CTA}">{{tk.cta}}</button>
<p style="margin: 12px 0 0; ${SMALL}; line-height: 1.5">{{tk.fine}}</p>
</div>`, true)}
${IF('tk.confirm', `<div>
<div style="${SMALL}">Check and confirm</div>
<h2 style="margin: 4px 0 12px; font-size: 18px; font-weight: 600; line-height: 1.3">{{tk.confirmTitle}}</h2>
${KV('tk.lines')}
<label style="display: block; padding-top: 14px; border-top: 1px solid var(--rule)">
<span style="${SMALL}">What do you want help with?</span>
<textarea placeholder="A line or two is plenty" style="display: block; width: 100%; box-sizing: border-box; height: 76px; margin-top: 6px; padding: 10px 12px; border: 1px solid var(--rule); border-radius: 6px; background: var(--panel2); resize: none"></textarea>
</label>
<button class="cta" onClick="{{tk.confirmGo}}" style="margin-top: 14px; ${ACC_CTA}">{{tk.confirmCta}}</button>
<p style="margin: 12px 0 0; ${SMALL}; line-height: 1.5">No account yet? This is the moment Shape asks for one. <a href="Join.dc.html" style="color: var(--teal); text-decoration: underline; text-underline-offset: 3px">Join free</a>: three steps, no card, and you land back here.</p>
<button class="c" onClick="{{tk.back}}" style="width: 100%; justify-content: center; min-height: 44px; margin-top: 12px">Change something</button>
</div>`)}
${IF('tk.done', `<div>
<div style="font-weight: 600; color: var(--teal)">✓ {{tk.doneTag}}</div>
<h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 600; line-height: 1.3">{{tk.doneTitle}}</h2>
<p style="margin: 8px 0 0; line-height: 1.55; color: var(--ink2)">{{tk.doneText}}</p>
<button class="c" onClick="{{tk.cancel}}" style="width: 100%; justify-content: center; min-height: 44px; margin-top: 16px; color: var(--ink2)">{{tk.cancelLabel}}</button>
</div>`)}
</section>

<a class="c" href="Compare.dc.html" style="justify-content: center; min-height: 44px">Compare with another coach</a>
<button class="c" onClick="{{pf.toggleAlert}}" aria-pressed="{{pf.alertOn}}" style="justify-content: center; min-height: 44px; color: {{pf.alertTone}}">{{pf.alertLabel}}</button>

</aside>
</div>
</main>

${FOOT}

</div>`,
  logic: LIB + SET + DATA + `
    const cur = byId('${id}');
    const first = cur.first;
    const accent = this.props.accent ?? '${accent}';
    const cover = this.props.cover ?? true;
    const full = left(cur) <= 0;
    const times = slotsOf(cur);
    const mornings = /am$/.test(cur.next);
    const myCat = 'strength';
    const saved = st.saved === undefined ? ${id === 'maya'} : st.saved;
    const alertOn = !!st.alert;
    const slotIx = Math.min(st.slot || 0, Math.max(0, times.length - 1));
    const mode = full ? 'wait' : st.mode || 'intro';
    const stage = st.stage || 'pick';
    const results = cur.fresh ? [] : RES[cur.goal].map(([a, b, c]) => ({ a, b, c }));
    return {
      acc: accent, cover: !!cover,
      pf: {
        name: cur.name, role: cur.role + ' · ' + cur.city, fit: cur.fit + '% fit', why: WHY[cur.id],
        heroMin: cover ? '240px' : '0px',
        save: () => set({ saved: !saved }), saved: saved ? 'true' : 'false',
        saveLabel: saved ? '★ Saved' : '☆ Save', saveTone: saved ? T : I, saveBd: saved ? T : R, saveAria: (saved ? 'Remove ' : 'Save ') + cur.name,
        hasOffer: !!cur.offer, offer: offerLine(cur),
        stats: facts(cur, ALL_ON),
        fitBig: cur.fit + '%',
        fitRows: [
          [cur.goal === myCat, cur.goal === myCat ? 'Coaches ' + myCat + ', your goal' : 'Coaches ' + cur.goal + ', not ' + myCat],
          [true, cur.per === 'month' ? '$' + priceOf(cur) + ' a month' : '$' + cur.price + ' a session, inside your $150'],
          [!full && mornings, full ? 'No intro times while full' : mornings ? 'Free in the mornings' : 'Evenings only this week'],
          [!full, full ? 'Full right now' : left(cur) + ' spots open'],
        ].map(([ok, t]) => ({ mark: ok ? '✓' : '–', tone: ok ? T : G, t })),
        results, noResults: results.length === 0,
        alertLabel: alertOn ? '✓ Alert on' : full ? 'Tell me when a spot opens' : 'Tell me if spots run low', alertTone: alertOn ? T : I, alertOn: alertOn ? 'true' : 'false',
        toggleAlert: () => set({ alert: !alertOn }),
      },
      tk: {
        pick: stage === 'pick', confirm: stage === 'confirm', done: stage === 'done',
        price: '$' + priceOf(cur), per: 'per ' + cur.per + (cur.offer ? ' · launch offer' : ''),
        spots: full ? 'Full · ' + cur.waiting + ' on the waiting list' : left(cur) + ' spots left of ' + cur.cap, spotTone: full ? C : left(cur) <= 4 ? A : I2,
        modesOn: !full,
        modes: [['intro', 'Free intro'], ['start', 'Start coaching']].map(([m, label]) => chip(label, m === mode, () => set({ mode: m }))),
        slotsOn: mode === 'intro',
        slots: times.map((t, i) => chip(t, i === slotIx, () => set({ slot: i }))),
        cta: mode === 'wait' ? 'Join the waiting list' : mode === 'intro' ? 'Book free intro · ' + times[slotIx] : 'Start coaching · $' + priceOf(cur) + ' a ' + cur.per,
        fine: mode === 'wait' ? first + ' is not taking new clients right now. Joining the list costs nothing.'
          : mode === 'intro' ? 'A free call to see if you fit, before you pay anything.'
          : 'The price is the coach’s own, not a Shape markup. Cancel any time.',
        next: () => set({ stage: 'confirm' }), back: () => set({ stage: 'pick' }),
        lines: mode === 'wait' ? [kv('Status', 'Full'), kv('Waiting list', cur.waiting + ' people'), kv('When a spot opens', 'You hear first')]
          : mode === 'intro' ? [kv('Call', 'Free · 20 minutes'), kv('Time', times[slotIx]), kv('You pay', 'Nothing')]
          : [kv(cur.per === 'month' ? 'Monthly coaching' : '1:1 session', '$' + priceOf(cur) + ' per ' + cur.per), kv('Shape account', 'Free'), kv('Membership', 'Included while coached')],
        confirmTitle: mode === 'wait' ? 'Join ' + first + '’s waiting list' : mode === 'intro' ? 'Free intro with ' + first + ', ' + times[slotIx] : 'Start coaching with ' + first,
        confirmCta: mode === 'wait' ? 'Join the list' : mode === 'intro' ? 'Confirm intro' : 'Pay $' + priceOf(cur) + ' and start',
        confirmGo: () => set({ stage: 'done' }),
        doneTag: mode === 'wait' ? 'On the list' : mode === 'intro' ? 'Intro booked' : 'You are in',
        doneTitle: mode === 'wait' ? 'You are number ' + (cur.waiting + 1) + ' on ' + first + '’s list' : mode === 'intro' ? times[slotIx] + ' with ' + first : first + ' is your coach',
        doneText: mode === 'wait' ? 'We tell you the day a spot opens. Nothing to pay until then.'
          : mode === 'intro' ? 'It is in your Shape calendar and ' + first + ' has your note. Nothing to pay.'
          : 'On the real site you pay by card at this step. ' + first + ' writes your first week within a day.',
        cancel: () => set({ stage: 'pick' }),
        cancelLabel: mode === 'wait' ? 'Leave the list' : mode === 'intro' ? 'Cancel the intro' : 'Undo, this is only a preview',
      },
    };`,
});
export const PROFILE_H = 1265;
export const PROFILE_NEW_H = 1180;
export const profile = coachPage('maya', 'A coach’s page', PROFILE_H, '#e07a5f');
export const profileNew = coachPage('nadia', 'The page of a coach who just listed', PROFILE_NEW_H, '#d8b25a');

// ───────────────────────── Compare ─────────────────────────
// Two coaches and one table. ✓ marks the better of the two on each line.
export const COMPARE_H = 1080;
const OPEN = (file) => `<a class="c" href="${file}" style="width: 100%; justify-content: center; min-height: 44px">See {{s.first}}’s page</a>`;
export const compare = page({
  title: 'Compare two coaches',
  css: CSS,
  props: { $preview: { width: 1440, height: COMPARE_H } },
  root: `<div id="top" ${C_ROOT(COMPARE_H)}>

${webHeader('compare')}

<main style="${NARROW}">
<a href="Coaches.dc.html" style="align-self: flex-start; display: inline-flex; align-items: center; min-height: 44px; margin-bottom: -20px; color: var(--ink2)">← All coaches</a>
${TITLE('Compare', 'Two coaches, side by side.')}

<div>
<div style="color: var(--ink2)">Pick a coach to swap them in</div>
<div role="group" aria-label="Pick a coach to swap them in" style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px">
${CHIPS('picks', 9)}
</div>
</div>

<section class="p" style="overflow: hidden">
<div class="g" style="min-height: 60px"><span style="${SMALL}">Side by side</span><span style="font-weight: 600">{{a.name}}</span><span style="font-weight: 600">{{b.name}}</span></div>
${FOR('rows', 'r', 9, `<div class="g" style="min-height: 52px; border-top: 1px solid var(--rule)">
<span style="color: var(--ink2)">{{r.k}}</span>
<span style="color: {{r.aTone}}">{{r.a}}</span>
<span style="color: {{r.bTone}}">{{r.b}}</span>
</div>`)}
<p style="margin: 0; padding: 12px 20px; border-top: 1px solid var(--rule); ${SMALL}">✓ marks the better of the two.</p>
</section>

<div style="display: flex; flex-wrap: wrap; gap: 12px">
${FOR('sides', 's', 2, `<div style="flex: 1 1 240px; min-width: 0">
${IF('s.toMaya', OPEN('Profile.dc.html'), true)}
${IF('s.toNadia', OPEN('ProfileNew.dc.html'))}
${IF('s.noPage', `<div style="display: flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 12px; border: 1px dashed var(--rule); border-radius: 6px; ${SMALL}; text-align: center">{{s.first}}’s page is not drawn in this preview</div>`)}
</div>`)}
</div>
</main>

${FOOT}

</div>`,
  logic: LIB + SET + `
    const a = byId(st.a || 'maya');
    const b = byId(st.b && st.b !== a.id ? st.b : a.id === 'leo' ? 'maya' : 'leo');
    const better = (x, y, higher) => (x == null || y == null || x === y ? [false, false] : (x > y) === higher ? [true, false] : [false, true]);
    const crow = (k, at, bt, x, y, higher) => { const m = better(x, y, higher); return { k, a: at + (m[0] ? ' ✓' : ''), b: bt + (m[1] ? ' ✓' : ''), aTone: m[0] ? T : I, bTone: m[1] ? T : I }; };
    const samePer = a.per === b.per;
    const side = (c) => ({ first: c.first, name: c.name, toMaya: c.id === 'maya', toNadia: c.id === 'nadia', noPage: c.id !== 'maya' && c.id !== 'nadia' });
    return {
      // One row of names, as on the phone: the two compared are lit, and a third one picked takes the place of the first.
      picks: COACHES.map((c) => chip(c.first, c.id === a.id || c.id === b.id, () => { if (c.id !== a.id && c.id !== b.id) set({ a: b.id, b: c.id }); })),
      a: side(a), b: side(b), sides: [side(a), side(b)],
      rows: [
        crow('Fit for you', a.fit + '%', b.fit + '%', a.fit, b.fit, true),
        crow('Price', '$' + priceOf(a) + '/' + a.per, '$' + priceOf(b) + '/' + b.per, samePer ? priceOf(a) : null, samePer ? priceOf(b) : null, false),
        crow('Clients', a.clients + ' of ' + a.cap, b.clients + ' of ' + b.cap),
        crow('New this week', String(a.wk), String(b.wk), a.wk, b.wk, true),
        crow('Spots left', left(a) <= 0 ? 'Full' : String(left(a)), left(b) <= 0 ? 'Full' : String(left(b)), left(a), left(b), true),
        crow('Rating', a.rating == null ? 'New' : a.rating + '/10', b.rating == null ? 'New' : b.rating + '/10', a.rating, b.rating, true),
        crow('Replies in', a.reply, b.reply, a.replyH, b.replyH, false),
        crow('Clients stay', a.stay, b.stay, a.stayM, b.stayM, true),
        crow('Shape Score', fmt(a.score), fmt(b.score), a.score, b.score, true),
      ],
    };`,
});

// ───────────────────────── Make it yours ─────────────────────────
// The coach's side of her page: a photo, a colour, and five switches for what members see.
export const CUSTOMIZE_H = 995;
const THUMB = (k, label) => `<button onClick="{{my.set.${k}}}" aria-label="${label}" aria-pressed="{{my.on.${k}}}" style="flex: 1; min-width: 0; height: 64px; padding: 0; overflow: hidden; border: 2px solid {{my.bd.${k}}}; border-radius: 8px; background: var(--panel2)"><img src="${IMG[k]}" alt="" style="display: block; width: 100%; height: 100%; object-fit: cover"></button>`;
export const customize = page({
  title: 'Make it yours',
  css: CSS,
  props: { $preview: { width: 1440, height: CUSTOMIZE_H } },
  root: `<div id="top" ${ROOT(CUSTOMIZE_H)}>

${coachHeader('page', { page: '#top' }, WRAP)}

<main style="${MAIN}">
${TITLE('Make it yours', 'How your page looks to members, and what it shows.', `<button class="c" onClick="{{my.save}}" style="flex: none; min-height: 44px; font-weight: 600; border-color: {{my.saveBd}}; color: {{my.saveTone}}">{{my.saveLabel}}</button>`)}

<div style="${COLS}">

<div style="${COL}">
<section class="p" style="overflow: hidden; border-top: 3px solid var(--acc)">
<div style="position: relative; overflow: hidden">
${IF('my.cov.a', `<img src="${IMG.a}" alt="" style="${COVER}">`, true)}
${IF('my.cov.b', `<img src="${IMG.b}" alt="" style="${COVER}">`)}
${IF('my.cov.c', `<img src="${IMG.c}" alt="" style="${COVER}">`)}
${IF('my.cov.any', SHADE, true)}
<div style="position: relative; display: flex; flex-wrap: wrap; align-items: flex-end; gap: 16px; min-height: {{my.heroMin}}; box-sizing: border-box; padding: 20px">
<img src="${IMG.maya}" alt="" style="flex: none; width: 72px; height: 72px; object-fit: cover; border-radius: 10px">
<div style="flex: 1 1 240px; min-width: 0">
<div style="${SMALL}">How members see you</div>
<div style="margin-top: 2px; font-size: 24px; font-weight: 600; line-height: 1.2">Maya Okafor</div>
<div style="margin-top: 2px; color: var(--ink2)">Strength & Hypertrophy · Brooklyn, NY</div>
<div style="margin-top: 6px; font-size: 13.5px; color: var(--teal)">✓ Verified</div>
</div>
</div>
</div>
<div style="padding: 20px; border-top: 1px solid var(--rule)">
${FACTS('my.stats')}
</div>
${IF('my.resultsOn', `<div style="padding: 14px 20px; border-top: 1px solid var(--rule)">
<div style="font-weight: 600">Client results</div>
<div class="t2">A client squatted 100 kg for the first time, and two more</div>
</div>`, true)}
<div style="padding: 16px 20px 20px; border-top: 1px solid var(--rule)">
<div aria-hidden="true" style="display: flex; align-items: center; justify-content: center; min-height: 44px; border-radius: 8px; ${ACC_CTA}; font-weight: 600">Book free intro</div>
</div>
</section>
<a href="Profile.dc.html" style="align-self: flex-start; display: inline-flex; align-items: center; min-height: 44px; color: var(--teal)">See my page as a member</a>
</div>

<aside style="${SIDE}">

<section class="p" style="padding: 16px 20px 20px">
<h2 style="${H2}">Background photo</h2>
<div style="display: flex; gap: 8px; margin-top: 12px">
${THUMB('a', 'Studio photo')}
${THUMB('b', 'Gym photo')}
${THUMB('c', 'Training photo')}
<button onClick="{{my.set.none}}" aria-pressed="{{my.on.none}}" style="flex: 1; min-width: 0; height: 64px; padding: 0; border: 2px solid {{my.bd.none}}; border-radius: 8px; background: var(--panel2); font-size: 12.5px">None</button>
</div>
</section>

<section class="p" style="padding: 16px 20px 20px">
<h2 style="${H2}">Your colour</h2>
<div style="display: flex; gap: 12px; margin-top: 12px">
${FOR('my.swatches', 's', 4, `<button onClick="{{s.pick}}" aria-label="{{s.name}}" aria-pressed="{{s.on}}" style="width: 48px; height: 48px; padding: 0; border-radius: 50%; border: 3px solid {{s.bd}}; background: {{s.hex}}"></button>`)}
</div>
</section>

${LIST('What members see', '', `${FOR('my.toggles', 'g', 5, `<button class="rw" onClick="{{g.flip}}" role="switch" aria-checked="{{g.on}}">
${TWO('{{g.label}}', '{{g.sub}}')}
<span aria-hidden="true" style="flex: none; position: relative; width: 44px; height: 26px; border-radius: 13px; background: {{g.track}}"><span style="position: absolute; top: 3px; left: {{g.x}}; width: 20px; height: 20px; border-radius: 50%; background: {{g.knob}}"></span></span>
</button>`)}
<p style="margin: 0; padding: 12px 20px; border-top: 1px solid var(--rule); ${SMALL}; line-height: 1.5">Price, rating and open spots always show.</p>`)}

</aside>
</div>
</main>

${FOOT}

</div>`,
  logic: LIB + SET + DATA + `
    const me = byId('maya');
    const myAccent = st.accent || '#e07a5f';
    const myCover = st.cover === undefined ? 'a' : st.cover;
    const myShow = Object.assign({}, ALL_ON, st.show || {});
    const touch = (o) => set(Object.assign({ saved: false }, o));
    const saved = !!st.saved;
    const sel = (on) => (on ? 'var(--acc)' : R);
    const pressed = (on) => (on ? 'true' : 'false');
    return {
      acc: myAccent,
      my: {
        cov: { a: myCover === 'a', b: myCover === 'b', c: myCover === 'c', any: !!myCover }, heroMin: myCover ? '200px' : '0px',
        stats: facts(me, myShow), resultsOn: myShow.results,
        set: { a: () => touch({ cover: 'a' }), b: () => touch({ cover: 'b' }), c: () => touch({ cover: 'c' }), none: () => touch({ cover: '' }) },
        bd: { a: sel(myCover === 'a'), b: sel(myCover === 'b'), c: sel(myCover === 'c'), none: sel(!myCover) },
        on: { a: pressed(myCover === 'a'), b: pressed(myCover === 'b'), c: pressed(myCover === 'c'), none: pressed(!myCover) },
        swatches: [['#e07a5f', 'Clay'], ['#34d6c5', 'Teal'], ['#d8b25a', 'Gold'], ['#8fb8ff', 'Sky']].map(([hex, name]) => ({ hex, name, on: pressed(hex === myAccent), bd: hex === myAccent ? I : 'transparent', pick: () => touch({ accent: hex }) })),
        toggles: [['clients', 'Client count', 'How many you coach'], ['score', 'Shape Score', 'Your points and tier'], ['results', 'Client results', 'What your clients did, never their names'], ['reply', 'Reply time', 'How fast you usually answer'], ['stay', 'How long clients stay', 'Your average, in months']].map(([id, label, sub]) => {
          const on = myShow[id];
          return { label, sub, on: pressed(on), track: on ? 'var(--acc)' : 'var(--seat)', x: on ? '21px' : '3px', knob: on ? '#04211e' : I2, flip: () => touch({ show: Object.assign({}, myShow, { [id]: !on }) }) };
        }),
        save: () => set({ saved: true }), saveLabel: saved ? '✓ Saved' : 'Save', saveTone: saved ? T : I, saveBd: saved ? T : R,
      },
    };`,
});
