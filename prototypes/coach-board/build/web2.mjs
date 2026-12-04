// Four more website pages, one for each page of the trading site that had no Shape page yet:
// Leaderboard, Challenges, Watchlist, and what a coach would earn.
import { page, webHeader, WEB_CSS, LIB, FOOT } from './lib.mjs';

const ROOT = (h) => `min-height: ${h}px; box-sizing: border-box; background: var(--bg); color: var(--ink); font-family: 'Saira', system-ui, sans-serif; font-size: 14px; display: flex; flex-direction: column`;
const WIDE = 'flex: 1; display: flex; flex-direction: column; gap: 12px; padding: 16px 20px';
const MAIN = 'flex: 1; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 12px; padding: 16px 20px';
const COL = 'flex: 999 1 620px; min-width: 0; display: flex; flex-direction: column; gap: 12px';
const RAIL = 'flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 12px';
const HEAD = (h, sub) => `<div>
<h1 style="margin: 0; font-size: 26px; font-weight: 600; line-height: 1.2">${h}</h1>
<p style="margin: 4px 0 0; color: var(--ink2)">${sub}</p>
</div>`;
const AVATAR = (size, font) => `flex: none; width: ${size}px; height: ${size}px; border-radius: 8px; background: var(--panel2); display: grid; place-items: center; font-weight: 700; font-size: ${font}px`;
const CLIP = 'white-space: nowrap; overflow: hidden; text-overflow: ellipsis';
// A segmented control: one choice of a few, the chosen one filled.
const SEG = (list, n, label) => `<div role="group" aria-label="${label}" style="display: inline-flex; padding: 3px; border: 1px solid var(--rule); border-radius: 8px; background: var(--panel)">
<sc-for list="{{${list}}}" as="s" hint-placeholder-count="${n}">
<button onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="min-height: 36px; padding: 0 12px; border: 0; border-radius: 6px; font-weight: 500; background: {{s.bg}}; color: {{s.ink}}">{{s.label}}</button>
</sc-for>
</div>`;
const SEG_LOGIC = `
    const seg = (cur, key, list, more) => list.map(([id, label]) => ({ label, on: id === cur ? 'true' : 'false', bg: id === cur ? 'var(--panel2)' : 'transparent', ink: id === cur ? I : I2, pick: () => this.setState(Object.assign({ [key]: id }, more || {})) }));`;
const TO_PROFILE = (k) => `<sc-if value="{{${k}.toMaya}}" hint-placeholder-val="{{ false }}">
<a class="c" href="Profile.dc.html">Profile →</a>
</sc-if>
<sc-if value="{{${k}.toNadia}}" hint-placeholder-val="{{ false }}">
<a class="c" href="ProfileNew.dc.html">Profile →</a>
</sc-if>`;

// ───────────────────────── Leaderboard ─────────────────────────
const STAT = (k, v, tone) => `<div><div class="l">${k}</div><div class="n" style="margin-top: 5px; font-size: 18px; font-weight: 600${tone ? '; color: var(--teal)' : ''}">${v}</div></div>`;

export const leaderboard = page({
  title: 'Coach leaderboard',
  css: WEB_CSS + `
.lg{display:grid;grid-template-columns:70px minmax(210px,1.7fr) minmax(120px,1fr) minmax(120px,1fr) minmax(120px,1fr) minmax(70px,.6fr) minmax(64px,.5fr) minmax(56px,.5fr) 170px;gap:10px;align-items:center;padding:0 16px}`,
  props: { $preview: { width: 1440, height: 1260 } },
  root: `<div id="top" class="bd" style="${ROOT(1260)}">

${webHeader('leaderboard')}

<main style="${WIDE}">

${HEAD('Leaderboard', 'Every coach on Shape, ranked by what their Shape Score did.')}

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px">
${SEG('views', 2, 'Which coaches')}
${SEG('periods', 3, 'Window')}
${SEG('roles', 3, 'Kind of coach')}
<span class="l" style="margin-left: auto">Rank by</span>
${SEG('metrics', 3, 'Rank by')}
</div>

<div style="display: flex; flex-wrap: wrap; gap: 12px">
<sc-for list="{{podium}}" as="p" hint-placeholder-count="3">
<section class="p" style="flex: 1 1 280px; min-width: 0; padding: 16px; position: relative; overflow: hidden">
<span aria-hidden="true" class="n" style="position: absolute; right: 14px; bottom: -38px; font-size: 160px; font-weight: 600; line-height: 1; color: {{p.tone}}; opacity: .1">{{p.rank}}</span>
<div style="position: relative; display: flex; align-items: center; gap: 14px">
<span aria-hidden="true" style="flex: none; width: 32px; height: 32px; margin: 0 4px; transform: rotate(45deg); border-radius: 7px; border: 1px solid {{p.tone}}; display: grid; place-items: center"><span class="n" style="transform: rotate(-45deg); font-weight: 600; color: {{p.tone}}">{{p.rank}}</span></span>
<div style="flex: 1; min-width: 0"><h2 class="h" style="font-size: 17px; ${CLIP}">{{p.name}}</h2><div style="margin-top: 2px; font-size: 13px; color: var(--ink2)">{{p.line}}</div></div>
</div>
<div style="position: relative; display: flex; flex-wrap: wrap; gap: 8px 26px; margin-top: 18px">
${STAT('{{p.k1}}', '{{p.v1}}', true)}
${STAT('{{p.k2}}', '{{p.v2}}')}
${STAT('Climbing', '{{p.v3}}')}
</div>
</section>
</sc-for>
<section class="p" style="flex: 1 1 240px; min-width: 0; padding: 14px 16px; display: flex; flex-direction: column">
<div class="l">Coaches you watch</div>
<sc-for list="{{mine}}" as="m" hint-placeholder-count="3">
<div style="display: flex; align-items: center; gap: 10px; padding-top: 10px">
<span class="n" style="flex: none; width: 30px; color: var(--ink2)">#{{m.rank}}</span>
<span style="flex: 1; min-width: 0; font-weight: 600; ${CLIP}">{{m.name}}</span>
<span class="n" style="flex: none; font-size: 12.5px; color: var(--teal)">{{m.val}}</span>
</div>
</sc-for>
<sc-if value="{{noMine}}" hint-placeholder-val="{{ false }}">
<p style="margin: 10px 0 0; line-height: 1.5; color: var(--ink2)">Nobody yet. Press ☆ on a row to follow a coach’s climb.</p>
</sc-if>
<div style="margin-top: auto; padding-top: 12px">
<a class="c" href="Watchlist.dc.html" style="width: 100%; justify-content: center">Open your watchlist →</a>
</div>
</section>
</div>

<div class="p" style="overflow-x: auto">
<div style="min-width: 1080px">
<div class="lg l" style="min-height: 44px"><span>#</span><span>Coach</span><span style="color: var(--teal)">{{valHead}}</span><span>Tier</span><span>Clients</span><span>Kept</span><span>Rating</span><span>Fit</span><span style="text-align: right">{{count}}</span></div>
<sc-for list="{{rows}}" as="r" hint-placeholder-count="12">
<div class="lg" style="min-height: 58px; border-top: 1px solid var(--rule)">
<span style="display: flex; align-items: baseline; gap: 8px"><span class="n" style="font-size: 15px; font-weight: 600; color: {{r.rankTone}}">{{r.rank}}</span><span class="n" style="font-size: 11.5px; color: {{r.mvTone}}">{{r.mv}}</span></span>
<span style="display: flex; align-items: center; gap: 10px; min-width: 0">
<span aria-hidden="true" style="${AVATAR(34, 12)}">{{r.ini}}</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600; ${CLIP}">{{r.name}}</span><span style="display: block; font-size: 12px; color: var(--ink3); ${CLIP}">{{r.sub}}</span></span>
</span>
<span class="n" style="font-size: 14px; font-weight: 600; color: var(--teal)">{{r.val}}</span>
<span><span style="display: block; font-weight: 600">{{r.tier}}</span><span class="n" style="display: block; margin-top: 1px; font-size: 12px; color: var(--ink3)">{{r.total}}</span></span>
<span><span class="n" style="font-size: 13px">{{r.clients}}</span><span aria-hidden="true" style="display: block; height: 4px; max-width: 96px; margin-top: 5px; border-radius: 2px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: {{r.fillW}}; background: {{r.fillTone}}"></span></span></span>
<span class="n" style="font-size: 13px">{{r.kept}}</span>
<span class="n" style="font-size: 13px">{{r.rating}}</span>
<span class="n" style="font-size: 13px; color: {{r.fitTone}}">{{r.fit}}</span>
<span style="display: flex; justify-content: flex-end; gap: 6px">
${TO_PROFILE('r')}
<button class="c" onClick="{{r.watch}}" aria-label="{{r.watchAria}}" style="width: 40px; padding: 0; justify-content: center; color: {{r.watchTone}}">{{r.star}}</button>
</span>
</div>
</sc-for>
<sc-if value="{{none}}" hint-placeholder-val="{{ false }}">
<p style="margin: 0; padding: 16px; border-top: 1px solid var(--rule); color: var(--ink2)">None of the coaches you watch are on this board. Switch to Show all, or press ☆ on a coach.</p>
</sc-if>
</div>
</div>

<p style="margin: 0; max-width: 900px; font-size: 12.5px; line-height: 1.6; color: var(--ink3)">Shape Score counts a coach’s active clients, the sessions they kept over 90 days and the programs they published. 7 days and Month rank by what was gained inside that window; All time ranks by the total. ▲ ▼ are places moved since a week ago. Kept is the share of booked sessions that happened.</p>

</main>

${FOOT}

</div>`,
  logic: `${LIB}${SEG_LOGIC}
    const period = st.period || 'week', metric = st.metric || 'score', role = st.role || 'all', only = !!st.only;
    const watch = st.watch || { maya: true, rae: true, priya: true };
    const ranked = board(period, metric, role);
    const NOUN = { score: 'Shape Score', clients: 'new clients', kept: 'sessions kept' };
    const WIN = { week: '7 days', month: 'month', all: '' };
    const k1 = metric === 'kept' ? 'Kept' : metric === 'clients' ? (period === 'all' ? 'Clients' : 'New clients') : period === 'all' ? 'Shape Score' : 'Gained';
    const second = (c) => (metric === 'score' ? ['Clients', c.clients + ' of ' + c.cap] : ['Shape Score', fmt(c.score)]);
    const podium = ranked.slice(0, 3).map((x, i) => ({
      rank: x.rank, tone: MEDAL[i], name: x.c.name, line: '#' + x.rank + ' in ' + NOUN[metric],
      k1, v1: showVal(x.v, period, metric), k2: second(x.c)[0], v2: second(x.c)[1], v3: streak(x.c) + ' wk',
    }));
    const mine = ranked.filter((x) => watch[x.c.id]).slice(0, 4).map((x) => ({ rank: x.rank, name: x.c.name, val: showVal(x.v, period, metric) }));
    const rows = ranked.filter((x) => !only || watch[x.c.id]).map((x) => {
      const c = x.c, mv = x.mv, k = kept(c), on = !!watch[c.id];
      return {
        rank: x.rank, rankTone: x.rank <= 3 ? MEDAL[x.rank - 1] : I,
        mv: c.fresh ? 'New' : mv > 0 ? '▲ ' + mv : mv < 0 ? '▼ ' + -mv : '—', mvTone: c.fresh ? A : mv > 0 ? T : mv < 0 ? C : G,
        ini: inits(c.name), name: c.name, sub: c.role + ' · ' + c.city,
        val: showVal(x.v, period, metric), tier: c.tier, total: fmt(c.score) + ' pts',
        clients: c.clients + ' of ' + c.cap, fillW: Math.round((c.clients / c.cap) * 100) + '%', fillTone: left(c) <= 0 ? C : T,
        kept: k == null ? '—' : k + '%', rating: c.rating == null ? 'New' : String(c.rating),
        fit: c.fit + '%', fitTone: c.fit >= 80 ? T : c.fit >= 60 ? I : I2,
        toMaya: c.id === 'maya', toNadia: c.id === 'nadia',
        star: on ? '★' : '☆', watchTone: on ? T : I2, watchAria: (on ? 'Stop watching ' : 'Watch ') + c.name,
        watch: () => this.setState({ watch: Object.assign({}, watch, { [c.id]: !on }) }),
      };
    });
    const TOTAL = { all: 43, trainer: 21, nutritionist: 22 };
    return {
      views: [[false, 'Show all'], [true, 'Watching only']].map(([v, label]) => ({ label, on: v === only ? 'true' : 'false', bg: v === only ? 'var(--panel2)' : 'transparent', ink: v === only ? I : I2, pick: () => this.setState({ only: v }) })),
      periods: seg(period, 'period', [['week', '7 days'], ['month', 'Month'], ['all', 'All time']]),
      roles: seg(role, 'role', [['all', 'Everyone'], ['trainer', 'Trainers'], ['nutritionist', 'Nutritionists']]),
      metrics: seg(metric, 'metric', [['score', 'Shape Score'], ['clients', 'New clients'], ['kept', 'Sessions kept']]),
      podium, mine, noMine: mine.length === 0, rows, none: rows.length === 0,
      valHead: metric === 'kept' ? 'Kept · 90 days' : k1 + (WIN[period] ? ' · ' + WIN[period] : ''),
      count: rows.length + ' of ' + TOTAL[role],
    };`,
});

// ───────────────────────── Challenges ─────────────────────────
const JOIN = (k, h) => `<button onClick="{{${k}.join}}" style="flex: 1; min-height: ${h}px; border: 1px solid var(--teal); border-radius: 6px; font-weight: 600; background: {{${k}.joinBg}}; color: {{${k}.joinInk}}">{{${k}.joinLabel}}</button>
<button onClick="{{${k}.rem}}" style="flex: 1; min-height: ${h}px; border: 1px solid {{${k}.remBd}}; border-radius: 6px; font-weight: 600; background: transparent; color: {{${k}.remInk}}">{{${k}.remLabel}}</button>`;

export const challenges = page({
  title: 'Challenges',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 1180 } },
  root: `<div id="top" class="bd" style="${ROOT(1180)}">

${webHeader('challenges')}

<div style="display: flex; flex-wrap: wrap; gap: 0 4px; padding: 0 20px; border-bottom: 1px solid var(--rule)">
<sc-for list="{{tabs}}" as="t" hint-placeholder-count="5">
<button onClick="{{t.pick}}" style="min-height: 44px; padding: 0 12px; border: 0; background: none; font-weight: 500; color: {{t.ink}}; box-shadow: inset 0 -2px 0 {{t.line}}">{{t.label}}</button>
</sc-for>
</div>

<main style="${WIDE}">

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px">
<h1 style="margin: 0; font-size: 26px; font-weight: 600; line-height: 1.2">Challenges <span style="color: var(--ink3)">run by coaches, open to everyone</span></h1>
<span style="margin-left: auto; display: inline-flex; align-items: center; gap: 8px">
<button class="c" onClick="{{prev}}" aria-label="Previous challenge" style="width: 40px; padding: 0; justify-content: center">‹</button>
<span class="n" style="min-width: 54px; text-align: center; font-size: 13px; color: var(--ink2)">{{pager}}</span>
<button class="c" onClick="{{next}}" aria-label="Next challenge" style="width: 40px; padding: 0; justify-content: center">›</button>
</span>
</div>

<section class="p" style="padding: 20px; display: flex; flex-wrap: wrap; gap: 20px 28px">
<div style="flex: 1 1 380px; min-width: 0; display: flex; flex-direction: column">
<div style="display: flex; align-items: center; gap: 14px">
<span aria-hidden="true" style="${AVATAR(56, 17)}">{{f.ini}}</span>
<div style="flex: 1; min-width: 0"><h2 style="margin: 0; font-size: 24px; font-weight: 600; line-height: 1.2">{{f.title}}</h2><div style="margin-top: 3px; color: var(--ink2)">By {{f.coach}} · {{f.len}}</div></div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px 44px; margin-top: 20px">
<div><div class="l">Target, together</div><div class="n" style="margin-top: 6px; font-size: 22px; font-weight: 600">{{f.target}}</div><div style="margin-top: 2px; font-size: 12px; color: var(--ink3)">{{f.unit}}</div></div>
<div><div class="l">So far</div><div class="n" style="margin-top: 6px; font-size: 22px; font-weight: 600; color: {{f.liveTone}}">{{f.live}}</div><div style="margin-top: 2px; font-size: 12px; color: var(--ink3)">{{f.pct}}</div></div>
</div>
<div style="display: flex; gap: 8px; margin-top: 18px">
${JOIN('f', 52)}
</div>
<div class="l" style="margin-top: 20px">What you do</div>
<p style="margin: 6px 0 0; line-height: 1.55; color: var(--ink2)">{{f.what}}. Free to join, and you do it in the Shape app.</p>
<div style="margin-top: auto; padding-top: 16px; font-size: 13px; color: var(--ink3)">{{f.people}} · {{f.clock}}</div>
</div>
<div style="flex: 1.7 1 460px; min-width: 0; display: flex; flex-direction: column">
<div style="display: flex; align-items: baseline; gap: 12px">
<span class="l" style="margin-left: auto">{{f.clockK}}</span>
<span class="n" style="font-size: 26px; font-weight: 500; color: var(--amber)">{{f.time}}</span>
</div>
<div style="position: relative; flex: 1; min-height: 250px; margin-top: 10px; border: 1px solid var(--rule); border-radius: 8px; overflow: hidden">
<svg viewBox="0 0 600 200" preserveAspectRatio="none" role="img" aria-label="{{f.chartLabel}}" style="position: absolute; inset: 0; width: 100%; height: 100%">
<line x1="30" y1="30" x2="570" y2="30" style="stroke: var(--ink3); stroke-width: 1.5; vector-effect: non-scaling-stroke"></line>
<line x1="30" y1="170" x2="570" y2="170" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<polygon points="{{f.area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{f.line}}" style="fill: none; stroke: var(--teal); stroke-width: 2.5; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<span class="l" style="position: absolute; top: 15%; left: 50%; transform: translate(-50%, -50%); padding: 0 10px; background: var(--panel); color: var(--ink)">{{f.targetLabel}}</span>
</div>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>Day 1</span><span>{{f.axis}}</span><span>Today</span></div>
</div>
</section>

<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px">
<h2 style="margin: 0; font-size: 20px; font-weight: 600">{{gridHead}}</h2>
<span class="l">{{gridCount}}</span>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px">
<sc-for list="{{cards}}" as="k" hint-placeholder-count="8">
<section class="p" style="padding: 16px; display: flex; flex-direction: column">
<div style="display: flex; align-items: center; gap: 12px">
<span aria-hidden="true" style="${AVATAR(44, 14)}">{{k.ini}}</span>
<div style="flex: 1; min-width: 0"><h3 class="h" style="line-height: 1.25">{{k.title}}</h3><div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{k.coach}} · {{k.len}}</div></div>
</div>
<div style="display: flex; gap: 28px; margin-top: 14px">
<div><div class="l">Target</div><div class="n" style="margin-top: 4px; font-size: 15px">{{k.target}}</div></div>
<div><div class="l">So far</div><div class="n" style="margin-top: 4px; font-size: 15px; color: {{k.liveTone}}">{{k.live}}</div></div>
<div style="margin-left: auto; text-align: right"><div class="l">{{k.unit}}</div><div class="n" style="margin-top: 4px; font-size: 15px">{{k.pct}}</div></div>
</div>
<span aria-hidden="true" style="display: block; height: 4px; margin-top: 10px; border-radius: 2px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: {{k.barW}}; background: var(--teal)"></span></span>
<div style="display: flex; gap: 8px; margin-top: 14px">
${JOIN('k', 44)}
</div>
<div style="display: flex; justify-content: space-between; gap: 10px; margin-top: 12px; font-size: 12.5px"><span style="color: var(--ink3)">{{k.people}}</span><span style="color: {{k.clockTone}}">{{k.clock}}</span></div>
</section>
</sc-for>
</div>

</main>

${FOOT}

</div>`,
  logic: `${LIB}
    const cat = st.cat || 'all';
    const joined = st.joined || {}, remind = st.remind || {};
    const list = CHALLENGES.filter((ch) => cat === 'all' || ch.cat === cat);
    const n = Math.min(3, list.length);
    const hi = (st.hi || 0) % n;
    const card = (ch) => {
      const co = byId(ch.coach), on = !!joined[ch.id], rem = !!remind[ch.id], line = climb(ch, 600, 200, 30);
      return {
        ini: inits(co.name), title: ch.title, coach: co.name, len: ch.len, what: ch.what, unit: ch.unit,
        target: fmt(ch.target), live: fmt(ch.live), liveTone: ch.live ? T : G,
        pct: ch.live ? pct(ch) + '% there' : 'Not started yet', barW: pct(ch) + '%',
        joinLabel: on ? '✓ You’re in' : 'Join · free', joinBg: on ? T : 'var(--wash)', joinInk: on ? 'var(--on)' : T,
        join: () => this.setState({ joined: Object.assign({}, joined, { [ch.id]: !on }) }),
        remLabel: rem ? '✓ Reminder set' : 'Remind me', remBd: rem ? T : R, remInk: rem ? T : I,
        rem: () => this.setState({ remind: Object.assign({}, remind, { [ch.id]: !rem }) }),
        people: fmt(ch.joined + (on ? 1 : 0)) + ' joined', clock: ch.clock + ' ' + ch.time, clockTone: ch.soon ? A : I2,
        clockK: ch.clock === 'Ends in' ? 'Time remaining' : 'Starts in', time: ch.time,
        line, area: fill(line, 170), targetLabel: 'Target · ' + fmt(ch.target) + ' ' + ch.unit,
        axis: ch.live ? fmt(ch.live) + ' ' + ch.unit + ' so far' : 'Nothing logged yet',
        chartLabel: ch.title + ': ' + (ch.live ? pct(ch) + '% of the way to ' + fmt(ch.target) + ' ' + ch.unit : 'not started yet'),
      };
    };
    const label = CATS.find((c) => c[0] === cat)[1];
    return {
      tabs: CATS.map(([id, l]) => ({ label: l, ink: id === cat ? I : I2, line: id === cat ? T : 'transparent', pick: () => this.setState({ cat: id, hi: 0 }) })),
      f: card(list[hi]), cards: list.map(card),
      pager: hi + 1 + ' of ' + n,
      prev: () => this.setState({ hi: (hi + n - 1) % n }), next: () => this.setState({ hi: (hi + 1) % n }),
      gridHead: cat === 'all' ? 'All challenges' : label,
      gridCount: list.length + (list.length === 1 ? ' challenge' : ' challenges'),
    };`,
});

// ───────────────────────── Watchlist ─────────────────────────
export const watchlist = page({
  title: 'Your watchlist',
  css: WEB_CSS + `
.wg{display:grid;grid-template-columns:52px minmax(220px,2.6fr) 140px minmax(110px,1fr) minmax(110px,1fr) minmax(110px,1fr) 190px;gap:12px;align-items:center;padding:0 16px}`,
  props: { $preview: { width: 1440, height: 940 } },
  root: `<div id="top" class="bd" style="${ROOT(940)}">

${webHeader('watchlist')}

<main style="${MAIN}">

<section style="${COL}">

${HEAD('Watchlist', 'The coaches you are keeping an eye on, and what changed.')}

<div class="p" style="overflow-x: auto">
<div style="min-width: 900px">
<div class="wg l" style="min-height: 44px"><span>Rank</span><span>Coach</span><span>12 weeks</span><span>Shape Score</span><span>Spots</span><span>Next intro</span><span style="text-align: right">{{count}}</span></div>
<sc-for list="{{rows}}" as="w" hint-placeholder-count="3">
<div class="wg" style="min-height: 68px; border-top: 1px solid var(--rule)">
<span class="n" style="font-size: 15px; font-weight: 600">#{{w.rank}}</span>
<span style="display: flex; align-items: center; gap: 10px; min-width: 0">
<span aria-hidden="true" style="${AVATAR(38, 13)}">{{w.ini}}</span>
<span style="min-width: 0"><span style="display: block; font-weight: 600; ${CLIP}">{{w.name}}</span><span style="display: block; font-size: 12px; color: var(--ink3); ${CLIP}">{{w.sub}}</span></span>
</span>
<svg viewBox="0 0 120 32" preserveAspectRatio="none" role="img" aria-label="{{w.chartLabel}}" style="display: block; width: 100%; height: 32px"><polyline points="{{w.line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline></svg>
<span><span class="n" style="display: block; font-size: 13px">{{w.score}}</span><span class="n" style="display: block; margin-top: 1px; font-size: 12px; color: var(--teal)">{{w.gain}}</span></span>
<span class="n" style="font-size: 13px; color: {{w.spotTone}}">{{w.spots}}</span>
<span class="n" style="font-size: 13px; color: var(--ink2)">{{w.next}}</span>
<span style="display: flex; justify-content: flex-end; gap: 6px">
<button class="c" onClick="{{w.alert}}" style="color: {{w.alertTone}}; border-color: {{w.alertBd}}">{{w.alertLabel}}</button>
<button class="c" onClick="{{w.drop}}" aria-label="{{w.dropAria}}" style="width: 40px; padding: 0; justify-content: center; color: var(--teal)">★</button>
</span>
</div>
</sc-for>
<sc-if value="{{none}}" hint-placeholder-val="{{ false }}">
<p style="margin: 0; padding: 16px; border-top: 1px solid var(--rule); line-height: 1.5; color: var(--ink2)">Nobody here yet. Add a coach below, or press ☆ on the board or the leaderboard.</p>
</sc-if>
</div>
</div>

<div class="p" style="padding: 14px 16px">
<div class="l">Add a coach</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px">
<sc-for list="{{add}}" as="c" hint-placeholder-count="6">
<button class="c" onClick="{{c.pick}}">☆ {{c.label}}</button>
</sc-for>
<a class="c" href="Leaderboard.dc.html" style="margin-left: auto">Find more on the leaderboard →</a>
</div>
</div>

<div class="p" style="padding: 14px 16px">
<div class="l">What an alert tells you</div>
<p style="margin: 8px 0 0; max-width: 760px; line-height: 1.55; color: var(--ink2)">When a full coach has a spot again, when a coach you watch is down to their last two spots, and when they launch a program or go live. It arrives in the Shape app.</p>
</div>

</section>

<aside style="${RAIL}">

<section class="p">
<div style="display: flex; align-items: baseline; gap: 8px; padding: 12px 14px">
<h2 class="h" style="font-size: 15px">From coaches you watch</h2>
<span class="l" style="margin-left: auto">Today</span>
</div>
<sc-for list="{{feed}}" as="e" hint-placeholder-count="4">
<div style="padding: 10px 14px; border-top: 1px solid var(--rule)">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: {{e.tone}}">{{e.tag}}</span><span class="n" style="margin-left: auto; font-size: 12px; color: var(--ink3)">{{e.ago}}</span></div>
<div style="margin-top: 4px; line-height: 1.4"><span style="font-weight: 600">{{e.who}}</span> {{e.what}}</div>
</div>
</sc-for>
<sc-if value="{{noFeed}}" hint-placeholder-val="{{ false }}">
<p style="margin: 0; padding: 14px; border-top: 1px solid var(--rule); line-height: 1.5; color: var(--ink2)">Quiet so far today.</p>
</sc-if>
</section>

<section class="p">
<div style="display: flex; align-items: baseline; gap: 8px; padding: 12px 14px">
<h2 class="h" style="font-size: 15px">Coming up</h2>
</div>
<sc-for list="{{soon}}" as="e" hint-placeholder-count="3">
<div style="padding: 10px 14px; border-top: 1px solid var(--rule)">
<div class="l" style="color: {{e.tone}}">{{e.kind}} · {{e.when}}</div>
<div style="margin-top: 4px; font-weight: 600">{{e.title}}</div>
<div style="margin-top: 1px; font-size: 12.5px; color: var(--ink3)">{{e.coach}}</div>
</div>
</sc-for>
<sc-if value="{{noSoon}}" hint-placeholder-val="{{ false }}">
<p style="margin: 0; padding: 14px; border-top: 1px solid var(--rule); line-height: 1.5; color: var(--ink2)">Nothing in the next two weeks.</p>
</sc-if>
<div style="padding: 12px 14px; border-top: 1px solid var(--rule)">
<a class="c" href="Calendar.dc.html" style="width: 100%; justify-content: center; min-height: 44px">Open the calendar →</a>
</div>
</section>

</aside>
</main>

${FOOT}

</div>`,
  logic: `${LIB}
    const watch = st.watch || { maya: true, rae: true, priya: true };
    const alerts = st.alerts || { priya: true };
    const ranks = {};
    board('week', 'score', 'all').forEach((x) => { ranks[x.c.id] = x; });
    const flip = (id) => () => this.setState({ watch: Object.assign({}, watch, { [id]: !watch[id] }) });
    const rows = RANKED.filter((c) => watch[c.id]).map((c) => {
      const s = series(c, 'score'), rg = span(s), on = !!alerts[c.id], full = left(c) <= 0;
      return {
        rank: ranks[c.id].rank, ini: inits(c.name), name: c.name, sub: c.role,
        line: plot(s, rg[0], rg[1], 120, 32, 3), chartLabel: 'Shape Score over 12 weeks for ' + c.name,
        score: fmt(c.score) + ' pts', gain: '+' + fmt(ranks[c.id].v) + ' this week',
        spots: full ? 'Full · ' + c.waiting + ' waiting' : left(c) + ' of ' + c.cap + ' open', spotTone: full ? C : left(c) <= 2 ? A : I,
        next: c.next,
        alertLabel: on ? '✓ Alert on' : 'Alert me', alertTone: on ? T : I, alertBd: on ? T : R,
        alert: () => this.setState({ alerts: Object.assign({}, alerts, { [c.id]: !on }) }),
        drop: flip(c.id), dropAria: 'Stop watching ' + c.name,
      };
    });
    const add = RANKED.filter((c) => !watch[c.id]).slice(0, 6).map((c) => ({ label: c.name, pick: flip(c.id) }));
    const FEED = [
      ['maya', 'Maya Okafor', 'took on a new client', 'New client', T, '2 min'],
      ['rae', 'Rae Lindqvist', 'got a 10/10 review', 'Review', G, '14 min'],
      ['diego', 'A client of Diego Alvarez', 'ran a 3:04 marathon', 'Client result', T, '31 min'],
      ['priya', 'Priya Natarajan', 'is full, with 5 on the waiting list', 'Full', C, '1 h'],
      ['maya', 'A client of Maya Okafor', 'squatted 100 kg', 'Client result', T, '2 h'],
      ['nadia', 'Nadia Chen', 'just listed, with a launch offer', 'Just listed', A, '3 h'],
      ['leo', 'Leo Martins', 'opened 4 intro times', 'Intros', T, '5 h'],
      ['cal', 'Cal Redmond', 'starts the December 10K build on Sunday', 'Challenge', A, '6 h'],
      ['tomas', 'Tomás Reyes', 'passed 7,900 points', 'Shape Score', T, '8 h'],
    ];
    const feed = FEED.filter((e) => watch[e[0]]).map(([, who, what, tag, tone, ago]) => ({ who, what, tag, tone, ago: ago + ' ago' }));
    const soon = EVENTS.filter((e) => watch[e.coach]).slice(0, 4).map((e) => ({ kind: KIND[e.type][0], tone: KIND[e.type][1], when: e.dow + ' ' + e.day + ' Dec, ' + e.time, title: e.title, coach: byId(e.coach).name }));
    return {
      rows, none: rows.length === 0, add, feed, noFeed: feed.length === 0, soon, noSoon: soon.length === 0,
      count: rows.length + ' watched',
    };`,
});

// ───────────────────────── What a coach would earn ─────────────────────────
const PRESET = (label, list, n) => `<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 12px">
<span style="flex: 1 1 150px; color: var(--ink2)">${label}</span>
${SEG(list, n, label)}
</div>`;
const RULE = (big, head, text, tone) => `<div style="flex: 1 1 240px; padding: 16px; margin-left: -1px; border-left: 1px solid var(--rule)">
<div class="n" style="font-size: 26px; font-weight: 600; color: var(--${tone})">${big}</div>
<div style="margin-top: 6px; font-weight: 600">${head}</div>
<p style="margin: 4px 0 0; font-size: 13px; line-height: 1.5; color: var(--ink2)">${text}</p>
</div>`;

export const earn = page({
  title: 'Coach on Shape: what you would earn',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 1020 } },
  root: `<div id="top" class="bd" style="${ROOT(1020)}">

${webHeader('earn')}

<main style="flex: 1; display: flex; flex-direction: column; gap: 16px; padding: 28px 20px 16px">

<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 24px 48px; max-width: 1240px; width: 100%; box-sizing: border-box; margin: 0 auto">

<section style="flex: 1 1 400px; min-width: 0; padding-top: 14px">
<span class="l" style="display: inline-block; padding: 6px 10px; border: 1px solid var(--rule); border-radius: 20px; color: var(--teal)">For coaches</span>
<h1 style="margin: 18px 0 0; font-size: 56px; font-weight: 600; line-height: 1.02; letter-spacing: -.01em">Coach on <span style="color: var(--teal)">Shape.</span><br>Keep what you earn.</h1>
<p style="margin: 18px 0 0; max-width: 520px; font-size: 17px; line-height: 1.5; color: var(--ink2)">Bring the clients you already have and Shape takes nothing on them. A client who finds you on Shape costs 15%, and that is the whole fee.</p>
<p style="margin: 10px 0 0; max-width: 520px; font-size: 13px; line-height: 1.5; color: var(--ink3)">You add your own clients to your list in your first 60 days.</p>
<div class="p" style="max-width: 520px; box-sizing: border-box; margin-top: 22px; padding: 16px">
<div style="font-weight: 600; font-size: 16px">You stay in charge</div>
<p style="margin: 6px 0 0; line-height: 1.55; color: var(--ink2)">You set your price, how many clients you take, and how your page looks. Your Shape Score and your place on the leaderboard come from the work you do, not from what you pay.</p>
</div>
<p style="margin: 18px 0 0; color: var(--ink2)">Already coaching here? <a href="Login.dc.html" style="color: var(--ink); font-weight: 600; text-decoration: underline; text-underline-offset: 3px">Log in</a>.</p>
</section>

<section class="p" style="flex: 1.25 1 520px; min-width: 0; padding: 20px">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px">
<span class="l">Preview your earnings</span>
<span style="margin-left: auto">${SEG('horizons', 3, 'How far ahead')}</span>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 6px 20px; margin-top: 14px">
<div><div class="l">{{bigLabel}}</div><div class="n" style="margin-top: 6px; font-size: 44px; font-weight: 600; line-height: 1">{{big}}</div></div>
<div class="n" style="margin-left: auto; padding-bottom: 5px; font-size: 16px; font-weight: 600; color: var(--teal)">{{earned}}</div>
</div>
<div role="img" aria-label="{{chartLabel}}" style="display: flex; align-items: flex-end; gap: 6px; height: 160px; margin-top: 16px; padding-top: 4px; border-bottom: 1px solid var(--rule)">
<sc-for list="{{bars}}" as="b" hint-placeholder-count="12">
<span style="flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end">
<span style="display: block; height: {{b.f}}; background: var(--seat); border-radius: 3px 3px 0 0"></span>
<span style="display: block; height: {{b.h}}; background: linear-gradient(180deg, var(--teal), rgba(52,214,197,.25))"></span>
</span>
</sc-for>
</div>
<div class="l" style="display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: 8px">
<span>Month 1</span>
<span style="margin-left: auto; display: inline-flex; align-items: center; gap: 6px"><span aria-hidden="true" style="width: 10px; height: 10px; border-radius: 2px; background: var(--teal)"></span>You keep</span>
<span style="display: inline-flex; align-items: center; gap: 6px"><span aria-hidden="true" style="width: 10px; height: 10px; border-radius: 2px; background: var(--seat)"></span>Shape’s fee</span>
<span>{{lastLabel}}</span>
</div>
${PRESET('What a client pays you a month', 'prices', 3)}
${PRESET('Clients you bring with you', 'brings', 4)}
${PRESET('New clients a month from Shape', 'addsList', 3)}
<p style="margin: 14px 0 0; line-height: 1.55; color: var(--ink2)">{{feeLine}}</p>
<p style="margin: 6px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">An illustration: it assumes every client stays and pays monthly, and it is before card processing.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px">
<a class="cta" href="Apply.dc.html" style="flex: 1 1 220px; width: auto">Apply to coach →</a>
<a class="c" href="Dashboard.dc.html" style="flex: 1 1 220px; justify-content: center; min-height: 48px; font-weight: 600">See the coach dashboard →</a>
</div>
</section>

</div>

<div class="p" style="display: flex; flex-wrap: wrap; overflow: hidden; max-width: 1240px; width: 100%; box-sizing: border-box; margin: 4px auto 0">
${RULE('0%', 'On the clients you bring', 'Your own list, added in your first 60 days. They pay you, and Shape takes nothing.', 'teal')}
${RULE('15%', 'On clients Shape finds you', 'Anyone who signs up with you through Shape. No listing fee and no monthly charge.', 'ink')}
${RULE('5', 'Launch-offer spots', 'A lower price for your first clients, so a new page fills faster. You pick the price.', 'amber')}
<a href="Leaderboard.dc.html" style="flex: 1 1 240px; padding: 16px; margin-left: -1px; border-left: 1px solid var(--rule)">
<div class="n" style="font-size: 26px; font-weight: 600">#1</div>
<div style="margin-top: 6px; font-weight: 600">The top spot is open</div>
<p style="margin: 4px 0 0; font-size: 13px; line-height: 1.5; color: var(--ink2)">Every client you keep, session you run and program you publish moves you up the leaderboard. See it →</p>
</a>
</div>

</main>

${FOOT}

</div>`,
  logic: `${LIB}${SEG_LOGIC}
    const price = st.price || 150, bring = st.bring === undefined ? 10 : st.bring, adds = st.adds || 2, months = st.months || 12;
    const FEE = 0.15;
    const keep = (m) => price * bring + price * adds * m * (1 - FEE);
    const fee = (m) => price * adds * m * FEE;
    let total = 0, fees = 0;
    for (let m = 1; m <= months; m++) { total += keep(m); fees += fee(m); }
    const top = keep(months) + fee(months);
    const stepN = months > 12 ? 2 : 1;
    const bars = [];
    for (let m = stepN; m <= months; m += stepN) bars.push({ h: Math.round((keep(m) / top) * 1000) / 10 + '%', f: Math.round((fee(m) / top) * 1000) / 10 + '%' });
    const HL = { 6: '6 months', 12: 'the first year', 24: 'two years' };
    const found = adds * months;
    return {
      horizons: seg(months, 'months', [[6, '6 months'], [12, '1 year'], [24, '2 years']]),
      prices: seg(price, 'price', [[95, '$95'], [150, '$150'], [250, '$250']]),
      brings: seg(bring, 'bring', [[0, 'None'], [5, '5'], [10, '10'], [20, '20']]),
      addsList: seg(adds, 'adds', [[1, '1'], [2, '2'], [3, '3']]),
      bars,
      bigLabel: 'You keep, in month ' + months, big: '$' + fmt(Math.round(keep(months))),
      earned: '+$' + fmt(Math.round(total)) + ' over ' + HL[months],
      lastLabel: 'Month ' + months,
      feeLine: 'By then you coach ' + (bring + found) + ' clients. Shape’s fee over ' + HL[months] + ' comes to $' + fmt(Math.round(fees)) + ', all of it on the ' + found + ' who found you on Shape' + (bring ? ', and nothing on the ' + bring + ' you brought.' : '.'),
      chartLabel: 'What you keep each month, rising to $' + fmt(Math.round(keep(months))) + ' in month ' + months,
    };`,
});
