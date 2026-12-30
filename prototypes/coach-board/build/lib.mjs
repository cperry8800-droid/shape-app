// Shared pieces for the Coach Board preview: one head, one stylesheet per surface, the
// site and coach headers, and the example data every new screen reads.

export const FONT = '<link href="https://fonts.googleapis.com/css2?family=Saira:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">';

const LOGO = '<svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true"><path d="M2 1l9 5-9 5z" style="fill: currentColor"></path><path d="M20 8l-8 4.5 8 4.5z" style="fill: var(--teal)"></path></svg>SHAPE';
const LOGO_STYLE = 'display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 600; font-size: 15px; letter-spacing: .34em';
const HEADER_STYLE = 'display: flex; flex-wrap: wrap; align-items: center; gap: 4px 24px; padding: 6px 20px; border-bottom: 1px solid var(--rule)';
const ON = ' style="color: var(--ink); box-shadow: inset 0 -2px 0 var(--teal)"';

// The visitor's header: the four places in the coaches area, and the way into the coach's side.
export const webHeader = (active) => {
  const item = (id, label, href) => `<a class="k" href="${href}"${id === active ? ON : ''}>${label}</a>`;
  return `<header style="${HEADER_STYLE}">
<a href="Main.dc.html" style="${LOGO_STYLE}">
${LOGO}</a>
<nav aria-label="Coaches" style="display: flex; flex-wrap: wrap">
${item('board', 'Find a coach', 'Main.dc.html')}
${item('coaches', 'All coaches', 'Coaches.dc.html')}
${item('leaderboard', 'Leaderboard', 'Leaderboard.dc.html')}
${item('challenges', 'Challenges', 'Challenges.dc.html')}
${item('calendar', 'Calendar', 'Calendar.dc.html')}
${item('compare', 'Compare', 'Compare.dc.html')}
${item('watchlist', 'Watchlist', 'Watchlist.dc.html')}
</nav>
<div style="margin-left: auto; display: flex; align-items: center; gap: 8px">
<a class="c" href="Earn.dc.html" style="min-height: 40px${active === 'earn' ? '; border-color: var(--teal); color: var(--teal)' : ''}">For coaches</a>
<a class="c" href="Login.dc.html" style="min-height: 40px${active === 'login' ? '; border-color: var(--teal); color: var(--teal)' : ''}">Log in</a>
<a class="c" href="Join.dc.html" style="min-height: 40px; font-weight: 600; border-color: var(--teal); color: var(--teal); background: var(--wash)">Join free</a>
</div>
</header>`;
};

// The coach's header. Four tabs are drawn; the rest of the coach area stays as it is today and
// sits behind More. `here` maps a tab to an anchor; `wrap` centres the row over a page's column.
export const coachHeader = (active, here = {}, wrap = '') => {
  const item = (id, label, href) => `<a class="k" href="${here[id] || href}"${id === active ? ON : ''}>${label}</a>`;
  const inner = `<a href="Dashboard.dc.html" style="${LOGO_STYLE}">
${LOGO}</a>
<span class="l">Coach</span>
<nav aria-label="Coach" style="display: flex; flex-wrap: wrap">
${item('today', 'Today', 'Dashboard.dc.html')}
${item('clients', 'Clients', 'Clients.dc.html')}
${item('business', 'Business', 'Business.dc.html')}
${item('page', 'My page', 'Customize.dc.html')}
<span class="k" title="Week, Schedule, Programs, Playlists, Goal, Score and Settings stay as they are today. Not drawn in this preview" style="color: var(--ink3); opacity: .6">More</span>
</nav>
<div style="margin-left: auto; display: flex; flex-wrap: wrap; gap: 8px">
<a class="c" href="Profile.dc.html" style="min-height: 40px">See my page</a>
<a class="c" href="Main.dc.html" style="min-height: 40px">Visitor view</a>
</div>`;
  return wrap
    ? `<header style="border-bottom: 1px solid var(--rule)">
<div style="${wrap}; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 24px; padding-top: 6px; padding-bottom: 6px">
${inner}
</div>
</header>`
    : `<header style="${HEADER_STYLE}">
${inner}
</header>`;
};

export const WEB_CSS = `body{margin:0}
a{color:inherit;text-decoration:none}a:hover{color:var(--teal)}
button{font:inherit;color:inherit;cursor:pointer}
textarea{font:inherit;color:inherit}
a:focus-visible,button:focus-visible,textarea:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.bd{--bg:#070d10;--panel:#0d161a;--panel2:#15242a;--rule:#213339;--ink:#eaf3f2;--ink2:#a9bcbb;--ink3:#8399a0;--teal:#34d6c5;--wash:rgba(52,214,197,.13);--amber:#e3a94a;--coral:#f0806e;--on:#04211e;--seat:#2b4047}
.p{background:var(--panel);border:1px solid var(--rule);border-radius:8px}
.l{font:500 10.5px/1.3 'JetBrains Mono',monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--ink3)}
.n{font-family:'JetBrains Mono',monospace;font-variant-numeric:tabular-nums}
.c{border:1px solid var(--rule);background:transparent;border-radius:6px;min-height:40px;padding:0 12px;display:inline-flex;align-items:center;gap:8px;box-sizing:border-box}
.c:hover{border-color:var(--teal)}
.k{min-height:44px;display:inline-flex;align-items:center;padding:0 12px;font-weight:500;color:var(--ink2)}
.h{margin:0;font-size:16px;font-weight:600}
.row{display:flex;align-items:center;gap:12px;padding:11px 16px;border-top:1px solid var(--rule)}
.cta{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:48px;border:0;border-radius:6px;background:var(--teal);color:var(--on);font-weight:600;font-size:15px}
a.cta:hover{color:var(--on)}`;

export const PHONE_CSS = `body{margin:0}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;cursor:pointer}
textarea{font:inherit;color:inherit}
a:focus-visible,button:focus-visible,textarea:focus-visible{outline:2px solid var(--teal);outline-offset:-2px}
.ph{--bg:#070d10;--panel:#0d161a;--panel2:#15242a;--rule:#213339;--ink:#eaf3f2;--ink2:#a9bcbb;--ink3:#8399a0;--teal:#34d6c5;--wash:rgba(52,214,197,.13);--amber:#e3a94a;--coral:#f0806e;--on:#04211e;--seat:#2b4047;--acc:#34d6c5}
.scr{height:844px;display:flex;flex-direction:column}
.sc{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none}
.sc::-webkit-scrollbar{display:none}
.hs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 16px}
.hs::-webkit-scrollbar{display:none}
.p{background:var(--panel);border:1px solid var(--rule);border-radius:10px}
.l{font-size:12.5px;line-height:1.35;color:var(--ink3)}
.n{font-variant-numeric:tabular-nums}
.c{flex:none;border:1px solid var(--rule);background:transparent;border-radius:8px;min-height:44px;padding:0 12px;display:inline-flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;white-space:nowrap}
.cta{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:50px;border:0;border-radius:10px;background:var(--acc);color:#04211e;font-weight:600;font-size:16px}
.bk{flex:none;width:44px;height:44px;background:none;border:0;font-size:20px}
.h2{margin:0;font-size:16px;font-weight:600}
.rw{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:10px 16px;text-align:left;background:none;border:0;border-top:1px solid var(--rule)}
.scr{position:relative}
.scr:has(.tb) .sc{padding-bottom:88px;box-sizing:border-box}
.tb{position:absolute;left:24px;right:24px;bottom:18px;z-index:5;display:flex;height:52px;padding:0 6px;box-sizing:border-box;border-radius:999px;border:1px solid rgba(234,243,242,.16);background:rgba(7,13,16,.95);box-shadow:0 8px 26px rgba(0,0,0,.5)}
.tb>*{position:relative;flex:1;min-width:44px;display:grid;place-items:center;padding:0;background:none;border:0;color:var(--ink2)}
.tb svg{position:relative;display:block}
.tb [aria-current]{color:var(--bg)}
.tb [aria-current]::before{content:"";position:absolute;left:50%;top:50%;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:27%;background:var(--ink);transform:rotate(45deg)}
.tb [aria-disabled]{opacity:.45}
.tb .bdg{position:absolute;top:8px;left:calc(50% + 5px);width:9px;height:9px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 2px var(--bg)}
.tl{flex:none;display:flex;align-items:center;gap:2px;margin-left:auto}
.tl>*{display:grid;place-items:center;width:40px;height:44px;font-size:17px;color:var(--ink2)}`;

// The example coaches and the helpers that read them. Pasted into each new screen's logic.
export const LIB = `
    const T = 'var(--teal)', A = 'var(--amber)', C = 'var(--coral)', G = 'var(--ink3)', R = 'var(--rule)', I = 'var(--ink)', I2 = 'var(--ink2)';
    const fmt = (n) => Number(n).toLocaleString('en-US');
    const seed = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
    const rng = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    const inits = (n) => n.split(' ').map((w) => w[0]).join('').slice(0, 2);
    const mk = (id, name, role, city, kind, goal, price, per, clients, cap, wk, rating, reviews, tier, score, reply, replyH, stay, stayM, fit, next, more) =>
      Object.assign({ id, name, first: name.split(' ')[0], role, city, kind, goal, price, per, clients, cap, wk, rating, reviews, tier, score, reply, replyH, stay, stayM, fit, next, weeks: 12, waiting: 0, fresh: false, offer: null }, more || {});
    const COACHES = [
      mk('maya', 'Maya Okafor', 'Strength & Hypertrophy', 'Brooklyn, NY', 'Trainer', 'strength', 120, 'session', 38, 42, 3, 9.9, 284, 'Elite', 2480, '~2 h', 2, '7 mo', 7, 94, 'Sat 9:00 am'),
      mk('leo', 'Leo Martins', 'Powerlifting', 'Lisbon', 'Trainer', 'strength', 105, 'session', 33, 35, 1, 9.7, 164, 'Pro', 1890, '~4 h', 4, '8 mo', 8, 88, 'Mon 7:30 am'),
      mk('tomas', 'Tomás Reyes', 'CrossFit · Olympic lifts', 'Miami', 'Trainer', 'strength', 130, 'session', 44, 50, 0, 9.8, 442, 'Master', 7980, '~6 h', 6, '12 mo', 12, 81, 'Wed 6:00 pm'),
      mk('diego', 'Diego Alvarez', 'Endurance · Marathon', 'Austin, TX', 'Trainer', 'endurance', 95, 'session', 26, 32, 2, 9.8, 201, 'Pro', 1640, '~3 h', 3, '9 mo', 9, 62, 'Sat 11:30 am'),
      mk('rae', 'Rae Lindqvist', 'Sports nutrition & hydration', 'Stockholm', 'Nutritionist', 'nutrition', 140, 'month', 31, 33, 2, 10, 141, 'Elite', 3120, '~1 h', 1, '11 mo', 11, 58, 'Mon 7:30 am'),
      mk('cal', 'Cal Redmond', '5K to marathon', 'Boulder, CO', 'Trainer', 'endurance', 90, 'session', 29, 36, 1, 9.9, 229, 'Elite', 2790, '~2 h', 2, '10 mo', 10, 55, 'Thu 7:00 am'),
      mk('kenji', 'Kenji Watanabe', 'Triathlon coaching', 'San Francisco', 'Trainer', 'endurance', 150, 'session', 19, 24, 1, 9.8, 130, 'Pro', 1210, '~5 h', 5, '8 mo', 8, 51, 'Wed 6:00 pm'),
      mk('priya', 'Priya Natarajan', 'Yoga & mobility', 'Brooklyn, NY', 'Trainer', 'mobility', 90, 'session', 40, 40, 0, 9.9, 370, 'Master', 6450, '~4 h', 4, '14 mo', 14, 47, 'Waiting list', { waiting: 5 }),
      mk('nadia', 'Nadia Chen', 'Gut health & functional nutrition', 'Toronto', 'Nutritionist', 'nutrition', 125, 'month', 2, 10, 2, null, 0, 'Certified', 120, '~1 h', 1, '—', null, 44, 'Sat 9:00 am', { fresh: true, weeks: 2, offer: { now: 95, was: 125, total: 5, left: 3 } }),
    ];
    // Three more, so the leaderboard has some depth. They rank; they are not on the other pages' lists.
    const EXTRA = [
      mk('sofia', 'Sofia Marques', 'Plant-based performance', 'Porto', 'Nutritionist', 'nutrition', 110, 'month', 27, 30, 1, 9.8, 118, 'Pro', 1420, '~2 h', 2, '9 mo', 9, 39, 'Thu 5:30 pm'),
      mk('imani', 'Imani Brooks', 'Pilates & core', 'Atlanta', 'Trainer', 'mobility', 85, 'session', 22, 28, 2, 9.7, 96, 'Pro', 980, '~3 h', 3, '6 mo', 6, 41, 'Tue 12:15 pm'),
      mk('jonas', 'Jonas Weber', 'Kettlebells & conditioning', 'Berlin', 'Trainer', 'strength', 80, 'session', 17, 25, 3, 9.6, 74, 'Certified', 610, '~5 h', 5, '5 mo', 5, 66, 'Mon 6:00 pm'),
    ];
    const RANKED = COACHES.concat(EXTRA);
    const byId = (id) => RANKED.find((c) => c.id === id) || COACHES[0];
    const left = (c) => c.cap - c.clients;
    const move = (c) => (c.fresh ? 'New' : left(c) <= 0 ? 'Full' : c.wk ? '▲ ' + c.wk : '—');
    const tone = (c) => (c.fresh ? A : left(c) <= 0 ? C : c.wk ? T : G);
    const priceOf = (c) => (c.offer ? c.offer.now : c.price);
    const offerLine = (c) => (c.offer ? '$' + c.offer.now + ' a ' + c.per + ' for ' + c.first + '’s first ' + c.offer.total + ' clients, then $' + c.offer.was + '. ' + c.offer.left + ' of ' + c.offer.total + ' left.' : '');
    const series = (c, key) => {
      const r = rng(seed(c.id + key));
      const end = key === 'clients' ? c.clients : c.score;
      const step = key === 'clients' ? Math.max(0.6, c.clients / 16) : Math.max(4, c.score / 38);
      const out = new Array(12).fill(null);
      let v = end;
      for (let i = 11; i >= 12 - c.weeks; i--) {
        out[i] = Math.round(v);
        v = Math.max(0, v - (i === 11 && key === 'clients' ? c.wk : step * (0.35 + r() * 1.1)));
      }
      return out;
    };
    // The leaderboard. A window ranks by what was gained inside it; all time ranks by the total.
    const gain = (c, period) => { if (period === 'all') return c.score; const s = series(c, 'score'); const from = s[period === 'week' ? 10 : 7]; return s[11] - (from == null ? 0 : from); };
    const newIn = (c, period) => { if (period === 'all') return c.clients; if (period === 'week') return c.wk; const s = series(c, 'clients'); return s[11] - (s[7] == null ? 0 : s[7]); };
    const kept = (c) => (c.fresh ? null : 84 + (seed(c.id + 'kept') % 15));
    const streak = (c) => (c.fresh ? c.weeks : 1 + (seed(c.id + 'streak') % 14));
    // The same ranking a week earlier, so "places moved" is worked out and never contradicts the order.
    const gainWas = (c, period) => { if (c.fresh) return -1; const s = series(c, 'score'); const z = (i) => (s[i] == null ? 0 : s[i]); return period === 'all' ? z(10) : period === 'week' ? z(10) - z(9) : z(10) - z(6); };
    const board = (period, metric, role) => {
      const pool = RANKED.filter((c) => role === 'all' || (role === 'trainer') === (c.kind === 'Trainer'));
      const order = (val) => pool.map((c) => ({ c, v: val(c) })).sort((x, y) => y.v - x.v || y.c.score - x.c.score);
      const was = {};
      if (metric === 'score') order((c) => gainWas(c, period)).forEach((x, i) => { was[x.c.id] = i + 1; });
      return order((c) => (metric === 'clients' ? newIn(c, period) : metric === 'kept' ? (kept(c) == null ? -1 : kept(c)) : gain(c, period)))
        .map((x, i) => ({ c: x.c, v: x.v, rank: i + 1, mv: x.c.fresh || !was[x.c.id] ? 0 : was[x.c.id] - (i + 1) }));
    };
    const showVal = (v, period, metric) => (metric === 'kept' ? (v < 0 ? '—' : v + '%') : (period === 'all' ? '' : '+') + fmt(v) + (metric === 'score' ? ' pts' : ''));
    const MEDAL = [A, I2, '#c98a5b'];
    const span = (vals) => { const live = vals.filter((v) => v != null); return [Math.min.apply(null, live), Math.max.apply(null, live)]; };
    const plot = (vals, lo, hi, w, h, pad) => {
      const out = [];
      vals.forEach((v, i) => {
        if (v == null) return;
        const x = pad + (i * (w - 2 * pad)) / (vals.length - 1);
        const y = hi === lo ? h / 2 : h - pad - ((v - lo) / (hi - lo)) * (h - 2 * pad);
        out.push(Math.round(x * 10) / 10 + ',' + Math.round(y * 10) / 10);
      });
      return out.join(' ');
    };
    const fill = (line, h) => { const p = line.split(' '); return p.length > 1 ? line + ' ' + p[p.length - 1].split(',')[0] + ',' + h + ' ' + p[0].split(',')[0] + ',' + h : ''; };
    const slotsOf = (c) => {
      if (left(c) <= 0) return [];
      const ALL = ['Sat 9:00 am', 'Sat 11:30 am', 'Mon 7:30 am', 'Mon 6:00 pm', 'Tue 12:15 pm', 'Wed 6:00 pm', 'Thu 7:00 am', 'Thu 5:30 pm'];
      const rs = rng(seed(c.id + 'slots'));
      const got = ALL.filter(() => rs() < 0.66).slice(0, 5);
      return got.length < 3 ? ALL.slice(1, 5) : got;
    };
    const GOAL = { strength: 'strength', endurance: 'endurance', nutrition: 'nutrition', mobility: 'mobility' };
    const fitWhy = (c) => [
      c.goal === 'strength' ? 'Coaches strength' : 'Coaches ' + GOAL[c.goal] + ', not strength',
      c.per === 'month' ? '$' + priceOf(c) + ' a month' : c.price <= 150 ? 'In your budget' : 'Over your budget',
      left(c) <= 0 ? 'Full right now' : /am$/.test(c.next) ? 'Free in the mornings' : 'Evenings only this week',
    ].join(' · ');
    const EVENTS = [
      { id: 'e1', day: 5, dow: 'Sat', time: '9:00 am', type: 'live', title: 'Squat clinic, live', coach: 'maya', note: '45 minutes · free to watch' },
      { id: 'e2', day: 6, dow: 'Sun', time: 'All day', type: 'challenge', title: 'December 10K build starts', coach: 'cal', note: '4 weeks · 212 joined' },
      { id: 'e3', day: 7, dow: 'Mon', time: '8:00 am', type: 'launch', title: 'Hypertrophy 8', coach: 'maya', note: 'New program · $49' },
      { id: 'e4', day: 8, dow: 'Tue', time: '6:00 pm', type: 'live', title: 'Race-week fueling, your questions', coach: 'rae', note: '30 minutes · free to watch' },
      { id: 'e5', day: 9, dow: 'Wed', time: '8:00 am', type: 'launch', title: 'Two-week gut reset', coach: 'nadia', note: 'New meal plan · $60' },
      { id: 'e6', day: 10, dow: 'Thu', time: '7:00 am', type: 'live', title: 'Mobility for desk backs', coach: 'priya', note: '20 minutes · free to watch' },
      { id: 'e7', day: 14, dow: 'Mon', time: 'All day', type: 'challenge', title: 'Pull-up ladder starts', coach: 'tomas', note: '3 weeks · 88 joined' },
      { id: 'e8', day: 18, dow: 'Fri', time: '8:00 am', type: 'launch', title: 'First Marathon 16', coach: 'diego', note: 'New program · $69' },
    ];
    // Challenges a coach runs. Something you do with a group; nobody stakes anything on it.
    const CHALLENGES = [
      { id: 'c6', cat: 'mobility', coach: 'priya', title: 'Desk-back 14', what: 'Ten minutes of mobility a day, for 14 days', unit: 'sessions', target: 3000, live: 2870, joined: 233, clock: 'Ends in', time: '1 day 6 h', soon: true, len: '14 days' },
      { id: 'c2', cat: 'endurance', coach: 'cal', title: 'December 10K build', what: 'Four weeks from wherever you are to a strong 10K', unit: 'km', target: 8000, live: 0, joined: 212, clock: 'Starts in', time: '2 days', soon: true, len: '4 weeks' },
      { id: 'c1', cat: 'strength', coach: 'maya', title: 'Squat a little more, every week', what: 'Two squat sessions a week for six weeks', unit: 'sessions', target: 1000, live: 642, joined: 148, clock: 'Ends in', time: '19 days', soon: false, len: '6 weeks' },
      { id: 'c4', cat: 'nutrition', coach: 'rae', title: '28 days of protein', what: 'Hit your protein target every day for four weeks', unit: 'days hit', target: 5000, live: 3180, joined: 201, clock: 'Ends in', time: '9 days', soon: false, len: '28 days' },
      { id: 'c3', cat: 'strength', coach: 'tomas', title: 'Pull-up ladder', what: 'One more pull-up every session, for three weeks', unit: 'pull-ups', target: 20000, live: 0, joined: 88, clock: 'Starts in', time: '10 days', soon: false, len: '3 weeks' },
      { id: 'c7', cat: 'endurance', coach: 'diego', title: 'Sunday long run club', what: 'One long run every Sunday in December', unit: 'km', target: 2500, live: 1120, joined: 97, clock: 'Ends in', time: '23 days', soon: false, len: '4 Sundays' },
      { id: 'c5', cat: 'nutrition', coach: 'nadia', title: 'Two-week gut reset, together', what: 'Cook from the plan five nights a week', unit: 'plan days', target: 1000, live: 310, joined: 64, clock: 'Ends in', time: '11 days', soon: false, len: '2 weeks' },
      { id: 'c8', cat: 'strength', coach: 'leo', title: 'Deadlift December', what: 'Pull once a week, and add a little each time', unit: 'sessions', target: 600, live: 214, joined: 71, clock: 'Ends in', time: '27 days', soon: false, len: '4 weeks' },
    ];
    const CATS = [['all', 'Trending'], ['strength', 'Strength'], ['endurance', 'Endurance'], ['nutrition', 'Nutrition'], ['mobility', 'Mobility']];
    const pct = (ch) => Math.round((ch.live / ch.target) * 100);
    const climb = (ch, w, h, pad) => {
      const r = rng(seed(ch.id + 'climb'));
      const steps = []; let sum = 0;
      for (let i = 0; i < 12; i++) { const d = 0.4 + r(); steps.push(d); sum += d; }
      let v = 0; const top = ch.live / ch.target;
      return [0].concat(steps.map((d) => (v += (d / sum) * top))).map((y, i) => Math.round((pad + (i * (w - 2 * pad)) / 12) * 10) / 10 + ',' + Math.round((h - pad - y * (h - 2 * pad)) * 10) / 10).join(' ');
    };
    const KIND = { live: ['Live session', T], launch: ['Program launch', A], challenge: ['Challenge starts', I] };
`;

// A page's title and the line under it.
export const pTitle = (h1, sub, right = '') => `<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px 16px">
<div style="flex: 1 1 320px; min-width: 0">
<h1 style="margin: 0; font-size: 32px; font-weight: 600; line-height: 1.15">${h1}</h1>
<p style="margin: 6px 0 0; font-size: 15px; color: var(--ink2)">${sub}</p>
</div>
${right}
</div>`;

// The simpler look (owner, 2026-12-14: the phone became "a Strava for the gym", then "simplify
// website so data matches"). A page is a short column of cards and lists, as on the phone:
// plain sentence-case labels, at most three numbers together, no ticker, no chart wall. The
// figures are the phone's own (app.mjs, app2.mjs, app3.mjs): change one there, change it here.
export const CALM_CSS = `
input{font:inherit;color:inherit}
input:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.p{border-radius:10px}
.ring{border-color:var(--teal);box-shadow:0 0 0 4px var(--wash)}
.rw{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;min-height:60px;padding:10px 20px;border:0;border-top:1px solid var(--rule);background:none;text-align:left}
button.rw:hover,a.rw:hover{background:var(--panel2);color:inherit}
.t2{display:block;font-size:12.5px;color:var(--ink3)}
.ell{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.in{display:block;width:100%;box-sizing:border-box;min-height:44px;padding:0 12px;border:1px solid var(--rule);border-radius:6px;background:var(--panel2)}
.in::placeholder{color:var(--ink3)}`;
export const C_ROOT = (h, cls = '') => `class="bd${cls ? ' ' + cls : ''}" style="min-height: ${h}px; box-sizing: border-box; background: var(--bg); color: var(--ink); font-family: 'Saira', system-ui, sans-serif; font-size: 15px; display: flex; flex-direction: column"`;
export const C_COLS = 'display: flex; flex-wrap: wrap; align-items: flex-start; gap: 24px';
export const C_COL = 'flex: 2 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 16px';
export const C_SIDE = 'flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 16px';
export const cIf = (value, body, on = false) => `<sc-if value="{{${value}}}" hint-placeholder-val="{{ ${on} }}">
${body}
</sc-if>`;
export const cFor = (list, as, n, body) => `<sc-for list="{{${list}}}" as="${as}" hint-placeholder-count="${n}">
${body}
</sc-for>`;
export const cStat = (k, v, size = 20) => `<div><div style="font-size: 12.5px; color: var(--ink3)">${k}</div><div style="margin-top: 2px; font-size: ${size}px; font-weight: 600">${v}</div></div>`;
// Three numbers together, never more.
export const cStats = (list, n = 3, size = 20) => `<div style="display: grid; grid-template-columns: repeat(${n}, minmax(0, 1fr)); gap: 12px">
${cFor(list, 's', n, cStat('{{s.k}}', '{{s.v}}', size))}
</div>`;
export const cFace = (text, size = 40, tint = '') => `<span aria-hidden="true" style="flex: none; display: grid; place-items: center; width: ${size}px; height: ${size}px; border-radius: 50%; background: var(--panel2); color: var(--ink); font-weight: 600; font-size: ${Math.round(size * 0.36)}px${tint ? '; ' + tint : ''}">${text}</span>`;
export const C_TEAL = 'background: var(--wash); color: var(--teal)';
// A card that is a list: its name, then rows.
export const cList = (title, right, body) => `<section class="p" style="overflow: hidden">
<div style="display: flex; align-items: baseline; gap: 12px; padding: 16px 20px 12px"><h2 style="margin: 0; font-size: 16px; font-weight: 600">${title}</h2>${right ? `<span class="t2" style="margin-left: auto">${right}</span>` : ''}</div>
${body}
</section>`;
export const cTwo = (a, b, clip = false) => `<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">${a}</span><span class="t2${clip ? ' ell' : ''}">${b}</span></span>`;
export const C_GO = '<span aria-hidden="true" style="flex: none; color: var(--teal)">›</span>';

// One artboard file. `root` is the markup inside <x-dc>, after <helmet>.
export const page = ({ title, css, root, props, logic }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONT}
<style>
${css}
</style>
</helmet>
${root}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='${JSON.stringify(props)}'>
class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
${logic}
  }
}
</script>
</body>
</html>
`;

export const FOOT = `<footer style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 10px 20px; border-top: 1px solid var(--rule)">
<span class="l" style="margin-left: auto">Example data · numbers made up for the mockup</span>
</footer>`;
