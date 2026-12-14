// The Coaches page and the coach's own Today, Clients and Business, made simple (owner,
// 2026-12-14: "simplify website so data matches"). Each is the phone's screen set out for a wide
// screen, with the phone's own figures (app.mjs, app2.mjs): change one there, change it here.
// Coaches leads with the best fit and a short list by fit. A coach's Today is what to do next,
// three numbers and who needs them. Clients is a list with one line of why. Business is what
// she keeps and when it lands.
import { page, webHeader, coachHeader, WEB_CSS, CALM_CSS, LIB, FOOT, C_ROOT as ROOT, C_COLS as COLS, C_COL as COL, C_SIDE as SIDE, C_TEAL as TEAL, C_GO as GO, pTitle as TITLE, cIf as IF, cFor as FOR, cStats as STATS, cFace as FACE, cList as LIST, cTwo as TWO } from './lib.mjs';

const LIGHT = '\n.bd.lt{--bg:#eef2f2;--panel:#fff;--panel2:#f1f5f5;--rule:#d6e0e0;--ink:#0c1a1d;--ink2:#3d5055;--ink3:#5a6e73;--teal:#087a73;--wash:rgba(8,122,115,.1);--amber:#8a5a00;--coral:#b93a27;--on:#fff;--seat:#c3d0d0}';
export const CSS = WEB_CSS + CALM_CSS + LIGHT;
export const WRAP = 'width: 100%; max-width: 1040px; box-sizing: border-box; margin: 0 auto; padding-left: 24px; padding-right: 24px';
export const MAIN = `flex: 1; ${WRAP}; padding-top: 32px; padding-bottom: 48px; display: flex; flex-direction: column; gap: 24px`;
export const NARROW = 'flex: 1; width: 100%; max-width: 760px; box-sizing: border-box; margin: 0 auto; padding: 32px 24px 48px; display: flex; flex-direction: column; gap: 24px';
export const H2 = 'margin: 0; font-size: 16px; font-weight: 600';
const KV = (list, n) => FOR(list, 'x', n, `<div style="display: flex; justify-content: space-between; gap: 12px; padding: 12px 20px; border-top: 1px solid var(--rule)"><span style="color: var(--ink2)">{{x.k}}</span><span style="text-align: right">{{x.v}}</span></div>`);

export const SET = `
    const set = (o) => this.setState(o);
    const chip = (label, on, pick) => ({ label, pick, on: on ? 'true' : 'false', bd: on ? T : R, ink: on ? T : I, bg: on ? 'var(--wash)' : 'transparent' });
    const kv = (k, v) => ({ k, v });
`;

// ───────────────────────── Coaches ─────────────────────────
// The best fit, then four more by fit. Picking one puts that coach in the card.
const BOARD_H = 1050;
const board = (light) => page({
  title: light ? 'Coaches, light' : 'Coaches',
  css: CSS,
  props: { $preview: { width: 1440, height: BOARD_H } },
  root: `<div id="top" ${ROOT(BOARD_H, light ? 'lt' : '')}>

${webHeader('board')}

<main style="${NARROW}">
${TITLE('Coaches', 'Best fit first, from the answers you gave when you joined.')}

<section class="p ring" style="padding: 20px">
<div style="font-size: 13px; color: var(--ink2)">{{f.kick}}</div>
<div style="display: flex; align-items: center; gap: 14px; margin-top: 12px">
${FACE('{{f.ini}}', 52, TEAL)}
<div style="flex: 1; min-width: 0">
<h2 style="margin: 0; font-size: 24px; font-weight: 600; line-height: 1.2">{{f.name}}</h2>
<div style="margin-top: 2px; color: var(--ink2)">{{f.role}}</div>
</div>
<button class="c" onClick="{{f.save}}" aria-pressed="{{f.saved}}" aria-label="{{f.saveAria}}" style="flex: none; border-color: {{f.saveBd}}; color: {{f.saveTone}}">{{f.saveLabel}}</button>
</div>
<p style="margin: 12px 0 16px; color: var(--ink2)">{{f.why}}</p>
${STATS('f.three')}
${IF('f.hasOffer', `<p style="margin: 14px 0 0; padding: 10px 14px; border: 1px solid var(--amber); border-radius: 8px; line-height: 1.45; color: var(--amber)">{{f.offer}}</p>`)}
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; margin-top: 18px">
<button class="cta" onClick="{{f.book}}" aria-pressed="{{f.booked}}" style="flex: 0 1 320px; border: 1px solid var(--teal); background: {{f.ctaBg}}; color: {{f.ctaInk}}">{{f.cta}}</button>
${IF('f.toMaya', `<a href="Profile.dc.html" style="display: inline-flex; align-items: center; min-height: 44px; color: var(--teal)">See Maya’s page</a>`, true)}
</div>
</section>

${LIST('More coaches for you', '', `${FOR('short', 'c', 4, `<button class="rw" onClick="{{c.pick}}" style="min-height: 76px">
${FACE('{{c.ini}}', 44)}
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{c.name}}</span><span class="t2 ell">{{c.role}}</span><span style="display: block; margin-top: 2px; font-size: 12.5px; color: {{c.factsTone}}">{{c.facts}}</span></span>
<span style="flex: none; text-align: right"><span style="display: block; font-size: 18px; font-weight: 600; color: {{c.fitTone}}">{{c.fit}}</span><span class="t2">fit</span></span>
</button>`)}
<a class="rw" href="Coaches.dc.html">${TWO('All 9 coaches', 'Sort by fit, price or open spots')}${GO}</a>`)}
</main>

${FOOT}

</div>`,
  logic: LIB + SET + `
    const order = COACHES.slice().sort((a, b) => b.fit - a.fit);
    const cur = byId(st.sel || order[0].id);
    const full = left(cur) <= 0;
    const booked = st.booked || {}, saved = st.saved || { maya: true };
    const bkd = !!booked[cur.id], svd = !!saved[cur.id];
    return {
      f: {
        kick: (cur.id === order[0].id ? 'Your best fit · ' : '') + cur.fit + '% fit for you',
        ini: inits(cur.name), name: cur.name, role: cur.role + ' · ' + cur.city, why: fitWhy(cur),
        three: [['A ' + cur.per, '$' + priceOf(cur)], ['Rating', cur.rating == null ? 'New' : cur.rating + ' / 10'], ['Spots', full ? 'Full' : left(cur) + ' left']].map(([k, v]) => kv(k, v)),
        hasOffer: !!cur.offer, offer: offerLine(cur),
        book: () => set({ booked: Object.assign({}, booked, { [cur.id]: !bkd }) }), booked: bkd ? 'true' : 'false',
        cta: full ? (bkd ? '✓ On the waiting list' : 'Join waiting list') : (bkd ? '✓ Intro booked · ' : 'Book free intro · ') + cur.next,
        ctaBg: bkd ? 'var(--wash)' : T, ctaInk: bkd ? T : 'var(--on)',
        toMaya: cur.id === 'maya',
        save: () => set({ saved: Object.assign({}, saved, { [cur.id]: !svd }) }), saved: svd ? 'true' : 'false',
        saveLabel: svd ? '★ Saved' : '☆ Save', saveTone: svd ? T : I, saveBd: svd ? T : R, saveAria: (svd ? 'Remove ' : 'Save ') + cur.name,
      },
      short: order.filter((c) => c.id !== cur.id).slice(0, 4).map((c) => ({
        ini: inits(c.name), name: c.name, role: c.role + ' · ' + c.city,
        facts: (c.offer ? 'Launch offer · $' + c.offer.now : '$' + c.price) + ' a ' + c.per + ' · ' + (left(c) <= 0 ? 'full' : left(c) + ' spots left'), factsTone: c.offer ? A : I2,
        fit: c.fit + '%', fitTone: c.fit >= 80 ? T : c.fit >= 60 ? I : I2, pick: () => set({ sel: c.id }),
      })),
    };`,
});
export const main = board(false);
export const light = board(true);

// ───────────────────────── Coach: Today ─────────────────────────
// What to do next, three numbers, who needs her, and the workouts her clients just did.
const coachPage = (title, h, active, body, logic) => page({
  title,
  css: CSS,
  props: { $preview: { width: 1440, height: h } },
  root: `<div id="top" ${ROOT(h)}>

${coachHeader(active, {}, WRAP)}

<main style="${MAIN}">
${body}
</main>

${FOOT}

</div>`,
  logic: LIB + SET + logic,
});

// Maya's clients: the eighteen the example lists, of 38. id, name, with her, sessions kept %,
// plan, last contact, a month, came from Shape, bucket, status, why in one line.
const CLIENTS = `
    const CL = [
      ['dana', 'Dana K.', '4 mo', 58, 'Monthly coaching', '6 days ago', 180, true, 'need', 'Gone quiet', 'No session logged in 6 days, and no reply to your last message.'],
      ['jo', 'Jo R.', '9 mo', 96, 'Monthly coaching', '3 hours ago', 180, false, 'need', 'Waiting on you', 'Asked about knee pain 3 hours ago. Jo squatted 100 kg this week.'],
      ['morgan', 'Morgan L.', '6 wk', 50, 'Hypertrophy 8', '9 days ago', 49, true, 'need', 'Gone quiet', 'Stopped at week 5 of 8. Nothing logged in 9 days.'],
      ['riley', 'Riley P.', '2 mo', 67, 'Monthly coaching', '4 days ago', 180, true, 'need', 'Missed 2 sessions', 'Missed both sessions this week after a good first month.'],
      ['sam', 'Sam T.', '11 mo', 91, 'Monthly coaching', 'Yesterday', 180, false, 'watch', 'Renews in 3 days', 'Renews in 3 days. On a 31-week streak.'],
      ['lena', 'Lena F.', '5 mo', 74, 'Monthly coaching', '2 days ago', 180, true, 'watch', 'Slipping', 'Sessions kept fell from 92% to 74% over three weeks.'],
      ['omar', 'Omar H.', '7 mo', 88, 'Monthly coaching', 'Yesterday', 180, true, 'watch', 'Card expires', 'The card on file expires before the next renewal.'],
      ['tess', 'Tess W.', '8 wk', 90, 'Strength Block 3', 'Today', 59, true, 'watch', 'Program ends', 'Finishes Strength Block 3 this week. Nothing lined up after it.'],
      ['ines', 'Ines G.', '1 yr', 81, '1:1 sessions', '3 days ago', 240, false, 'watch', 'Travelling', 'Away for two weeks. Asked for hotel-gym sessions.'],
      ['chris', 'Chris B.', '1 wk', 67, 'Monthly coaching', 'Yesterday', 180, true, 'fresh', 'New this week', 'Joined after an intro on Saturday. One session done of three.'],
      ['noor', 'Noor A.', '5 days', 100, 'Monthly coaching', 'Today', 180, true, 'fresh', 'New this week', 'Found you on the leaderboard. First session done.'],
      ['ben', 'Ben C.', '3 days', 0, 'Hypertrophy 8', '—', 49, true, 'fresh', 'New this week', 'Bought Hypertrophy 8 from “See the program”. Has not started.'],
      ['priya', 'Priya S.', '3 wk', 100, 'Strength Block 3', 'Today', 59, true, 'ok', 'On track', 'Every session kept since she started.'],
      ['alex', 'Alex M.', '2 yr', 94, '1:1 sessions', '2 days ago', 240, false, 'ok', 'On track', 'Two years in. A 9-week streak.'],
      ['kai', 'Kai D.', '14 mo', 92, 'Monthly coaching', 'Yesterday', 180, false, 'ok', 'On track', 'Steady. Up 5 kg on the squat this month.'],
      ['mia', 'Mia V.', '6 mo', 97, 'Monthly coaching', 'Today', 180, true, 'ok', 'On track', 'Best month so far.'],
      ['theo', 'Theo N.', '10 mo', 86, 'Monthly coaching', '2 days ago', 180, false, 'ok', 'On track', 'Steady.'],
      ['ana', 'Ana L.', '4 mo', 93, 'Monthly coaching', 'Yesterday', 180, true, 'ok', 'On track', 'Steady.'],
    ].map(([id, name, since, kept, plan, last, pay, shape, bucket, status, why]) => ({ id, name, since, kept, plan, last, pay, shape, bucket, status, why }));
    const BK = { need: ['Reach out today', A], watch: ['This week', I2], fresh: ['New clients', T], ok: ['On track', G] };
`;

export const dashboard = coachPage('Coach: Today', 950, 'today', `${TITLE('Today', 'Friday, December 4 · Maya Okafor')}

<div style="${COLS}">
<div style="${COL}">
<section class="p ring" style="overflow: hidden">
<h2 style="${H2}; padding: 16px 20px 12px">Do next</h2>
${FOR('todo', 'x', 3, `<div class="rw"><span aria-hidden="true" style="flex: none; width: 22px; height: 22px; box-sizing: border-box; border-radius: 50%; border: 1px solid var(--teal)"></span>${TWO('{{x.t}}', '{{x.s}}')}</div>`)}
</section>
<section class="p" style="padding: 20px">
${STATS('three', 3, 22)}
</section>
${LIST('Needs you', '', `${FOR('needs', 'r', 3, `<a class="rw" href="Clients.dc.html">${FACE('{{r.ini}}', 36)}${TWO('{{r.name}}', '{{r.why}}', true)}${GO}</a>`)}
<a class="rw" href="Clients.dc.html">${TWO('All clients', '38 of 42 spots filled')}${GO}</a>`)}
</div>

<aside style="${SIDE}">
${LIST('Your clients trained', '', FOR('feed', 'x', 3, `<div class="rw">${FACE('{{x.ini}}', 36)}${TWO('{{x.who}}', '{{x.what}}')}<button class="c" onClick="{{x.boost}}" aria-label="{{x.aria}}" aria-pressed="{{x.on}}" style="flex: none; width: 44px; min-height: 44px; padding: 0; justify-content: center; border: 0; font-size: 18px; color: {{x.tone}}">{{x.heart}}</button></div>`))}
<a class="p" href="Business.dc.html" style="display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 8px 20px">${TWO('Business', 'You keep $5,460 this month · next payout $1,320 on Friday')}${GO}</a>
<a class="c" href="Profile.dc.html" style="justify-content: center; min-height: 48px">See my page as a member</a>
</aside>
</div>`, CLIENTS + `
    const cboost = st.cboost || {};
    return {
      todo: [['Confirm 2 intro requests', 'Sat 9:00 am and Mon 7:30 am'], ['Write notes for 3 sessions', 'Members see how fast you reply'], ['Open more intro times', '1 left this week']].map(([t, s]) => ({ t, s })),
      three: [['Clients', '38 of 42'], ['New this week', '3'], ['Intros booked', '6']].map(([k, v]) => kv(k, v)),
      needs: CL.filter((c) => c.bucket === 'need').slice(0, 3).map((c) => ({ ini: inits(c.name), name: c.name, why: c.why })),
      feed: [['jo', 'Jo R.', 'Squatted 100 kg × 3, a new best · Monday'], ['noor', 'Noor A.', 'First session done · today'], ['kai', 'Kai D.', 'Lower body, every set done · 3 hours ago']].map(([id, who, what]) => ({ ini: inits(who), who, what, on: cboost[id] ? 'true' : 'false', heart: cboost[id] ? '♥' : '♡', tone: cboost[id] ? T : I2, aria: (cboost[id] ? 'Take back the boost for ' : 'Send a boost to ') + who, boost: () => set({ cboost: Object.assign({}, cboost, { [id]: !cboost[id] }) }) })),
    };`);

// ───────────────────────── Coach: Clients ────────────────────────
// A list with one line of why, grouped by how soon they need her. Picking one shows that client.
export const clients = coachPage('Coach: Clients', 1750, 'clients', `${TITLE('Clients', '38 of 42 spots')}

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px">
<div role="group" aria-label="Which clients" style="display: flex; flex-wrap: wrap; gap: 6px">
${FOR('views', 's', 3, `<button class="c" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="border-color: {{s.bd}}; color: {{s.ink}}; background: {{s.bg}}">{{s.label}}</button>`)}
</div>
<input class="in" type="search" placeholder="Search 38 clients" aria-label="Search clients" style="flex: 1 1 220px; max-width: 320px; margin-left: auto">
<span class="c" style="color: var(--teal); border-color: var(--teal)">＋ Add</span>
</div>

<div style="${COLS}">
<div style="${COL}">
<section class="p" style="overflow: hidden">
${FOR('rows', 'r', 12, `<div>
${IF('r.hasHead', `<h2 style="${H2}; padding: 18px 20px 10px">{{r.head}}</h2>`, true)}
<button class="rw" onClick="{{r.open}}" aria-pressed="{{r.on}}" style="box-shadow: inset 3px 0 0 {{r.mark}}">${FACE('{{r.ini}}', 36)}${TWO('{{r.name}}', '{{r.why}}', true)}${GO}</button>
</div>`)}
${IF('more', `<p style="margin: 0; padding: 14px 20px; border-top: 1px solid var(--rule); color: var(--ink2)">20 more on track, not listed in this example.</p>`)}
</section>
</div>

<aside style="${SIDE}">
<section class="p" style="overflow: hidden">
<div style="padding: 20px">
<div style="display: flex; align-items: center; gap: 14px">
${FACE('{{cx.ini}}', 48)}
<div style="flex: 1; min-width: 0"><h2 style="margin: 0; font-size: 20px; font-weight: 600; line-height: 1.2">{{cx.name}}</h2><div style="margin-top: 2px; font-size: 13px; color: {{cx.tone}}">{{cx.status}}</div></div>
</div>
<p style="margin: 12px 0 16px; line-height: 1.5; color: var(--ink2)">{{cx.why}}</p>
${STATS('cx.stats', 3, 18)}
</div>
${KV('cx.lines', 4)}
<div style="padding: 12px 20px 20px; border-top: 1px solid var(--rule)"><span class="c" style="width: 100%; justify-content: center">Message {{cx.first}}</span></div>
</section>
</aside>
</div>`, CLIENTS + `
    const cview = st.cview || 'need';
    const shown = CL.filter((c) => (cview === 'all' ? true : cview === 'ok' ? c.bucket === 'ok' : c.bucket !== 'ok'));
    const cs = CL.find((c) => c.id === st.csel) || CL[0];
    let lastB = '';
    return {
      views: [['need', 'Needs you · 12'], ['ok', 'On track · 26'], ['all', 'All · 38']].map(([id, label]) => chip(label, id === cview, () => set({ cview: id }))),
      rows: shown.map((c) => {
        const hasHead = c.bucket !== lastB; lastB = c.bucket;
        return { hasHead, head: BK[c.bucket][0], ini: inits(c.name), name: c.name, why: c.why, on: c.id === cs.id ? 'true' : 'false', mark: c.id === cs.id ? T : 'transparent', open: () => set({ csel: c.id }) };
      }),
      more: cview !== 'need',
      cx: {
        ini: inits(cs.name), name: cs.name, first: cs.name.split(' ')[0], status: cs.status, tone: BK[cs.bucket][1], why: cs.why,
        stats: [['Kept', cs.kept + '%'], ['A month', '$' + cs.pay], ['Shape fee', cs.shape ? '15%' : '0%']].map(([k, v]) => kv(k, v)),
        lines: [kv('Plan', cs.plan), kv('With you', cs.since), kv('Last contact', cs.last), kv('Came from', cs.shape ? 'Shape · 15% fee' : 'Your own list · 0% fee')],
      },
    };`);

// ───────────────────────── Coach: Business ───────────────────────
// What she keeps this month, how it adds up, and when it lands. The planner stays as it is today.
export const business = coachPage('Coach: Business', 740, 'business', `${TITLE('Business', 'What you keep, and when it lands.')}

<div style="${COLS}">
<div style="${COL}">
<section class="p" style="padding: 20px">
<div style="font-size: 13px; color: var(--ink2)">You keep this month</div>
<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px; margin-top: 6px"><span style="font-size: 44px; font-weight: 600; line-height: 1">$5,460</span><span style="color: var(--teal)">▲ $380 on last month</span></div>
</section>
${LIST('How it adds up', '', `${KV('lines', 3)}
<div style="display: flex; justify-content: space-between; gap: 12px; padding: 14px 20px; border-top: 1px solid var(--rule); font-weight: 600"><span>You keep</span><span>$5,460</span></div>`)}
</div>

<aside style="${SIDE}">
<section class="p" style="padding: 20px">
<div style="font-size: 17px; line-height: 1.4">The next payout, <b style="font-weight: 600">$1,320</b>, lands Friday.</div>
<span class="c" style="width: 100%; justify-content: center; margin-top: 14px; color: var(--ink2)">Open your Stripe ↗</span>
</section>
${LIST('Paid out', '', KV('payouts', 4))}
<p style="margin: 0; padding: 0 4px; line-height: 1.5; color: var(--ink2)">The planner, with new clients a month, churn and your rate, stays as it is today.</p>
</aside>
</div>`, `
    return {
      lines: [kv('Billed to 22 clients from Shape', '$4,080'), kv('Shape’s fee · 15%', '−$612'), kv('Billed to 16 on your own list · 0%', '$1,992')],
      payouts: [['Last Friday', '$1,290'], ['Two Fridays ago', '$1,410'], ['Three Fridays ago', '$1,180'], ['Four Fridays ago', '$1,580']].map(([k, v]) => kv(k, v)),
    };`);
