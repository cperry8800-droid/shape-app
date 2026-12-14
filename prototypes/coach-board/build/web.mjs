// Two website pages: the Calendar, and a program ("See the program"). Compare moved to web6.mjs.
import { page, webHeader, WEB_CSS, LIB, FOOT } from './lib.mjs';

const ROOT = (h) => `min-height: ${h}px; box-sizing: border-box; background: var(--bg); color: var(--ink); font-family: 'Saira', system-ui, sans-serif; font-size: 14px; display: flex; flex-direction: column`;
const MAIN = 'flex: 1; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 12px; padding: 16px 20px';
const COL = 'flex: 999 1 620px; min-width: 0; display: flex; flex-direction: column; gap: 12px';
const RAIL = 'flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 12px';

// ───────────────────────── Calendar ─────────────────────────
export const calendar = page({
  title: 'Coach calendar',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 1250 } },
  root: `<div id="top" class="bd" style="${ROOT(1250)}">

${webHeader('calendar')}

<main style="${MAIN}">

<section style="${COL}">

<div>
<h1 style="margin: 0; font-size: 26px; font-weight: 600; line-height: 1.2">Calendar</h1>
<p style="margin: 4px 0 0; color: var(--ink2)">Program launches, live sessions and challenge starts, from every coach.</p>
</div>

<div class="p">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 10px 12px">
<sc-for list="{{filters}}" as="f" hint-placeholder-count="5">
<button class="c" onClick="{{f.pick}}" style="min-height: 36px; border-color: {{f.bd}}; color: {{f.ink}}; background: {{f.bg}}">{{f.label}}</button>
</sc-for>
<span class="l" style="margin-left: auto">{{showing}}</span>
</div>
<sc-for list="{{events}}" as="e" hint-placeholder-count="8">
<div>
<sc-if value="{{e.hasHead}}" hint-placeholder-val="{{ true }}">
<div class="l" style="padding: 14px 16px 8px; border-top: 1px solid var(--rule); color: {{e.headTone}}">{{e.head}}</div>
</sc-if>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; padding: 12px 16px; border-top: 1px solid var(--rule)">
<span class="n" style="flex: none; width: 76px; font-size: 13px; color: var(--ink2)">{{e.time}}</span>
<div style="flex: 1 1 320px; min-width: 0">
<div class="l" style="color: {{e.tone}}">{{e.kind}}</div>
<div style="margin-top: 4px; font-weight: 600; font-size: 15px">{{e.title}}</div>
<div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{e.coach}} · {{e.note}}</div>
</div>
<sc-if value="{{e.toMaya}}" hint-placeholder-val="{{ false }}">
<a class="c" href="Profile.dc.html">Maya’s page →</a>
</sc-if>
<sc-if value="{{e.toNadia}}" hint-placeholder-val="{{ false }}">
<a class="c" href="ProfileNew.dc.html">Nadia’s page →</a>
</sc-if>
<button class="c" onClick="{{e.remind}}" style="color: {{e.remTone}}; border-color: {{e.remBd}}">{{e.remLabel}}</button>
</div>
</div>
</sc-for>
<sc-if value="{{none}}" hint-placeholder-val="{{ false }}">
<p style="margin: 0; padding: 16px; border-top: 1px solid var(--rule); color: var(--ink2)">Nothing of that kind in the next two weeks.</p>
</sc-if>
</div>

</section>

<aside style="${RAIL}">

<section class="p" style="padding: 14px">
<div style="display: flex; align-items: baseline; gap: 8px">
<h2 class="h" style="font-size: 15px">December 2026</h2>
<span class="l" style="margin-left: auto">8 dates</span>
</div>
<div class="l" style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; margin-top: 12px; text-align: center"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; margin-top: 6px">
<sc-for list="{{cells}}" as="d" hint-placeholder-count="35">
<div style="height: 40px; border-radius: 6px; border: 1px solid {{d.bd}}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px">
<span class="n" style="font-size: 12px; color: {{d.ink}}">{{d.n}}</span>
<span aria-hidden="true" style="width: 5px; height: 5px; border-radius: 50%; background: {{d.dot}}"></span>
</div>
</sc-for>
</div>
<div class="l" style="display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: 12px">
<span style="display: inline-flex; align-items: center; gap: 6px"><span aria-hidden="true" style="width: 5px; height: 5px; border-radius: 50%; background: var(--teal)"></span>Something on</span>
<span style="display: inline-flex; align-items: center; gap: 6px"><span aria-hidden="true" style="width: 10px; height: 10px; border-radius: 3px; border: 1px solid var(--teal)"></span>Today</span>
</div>
</section>

<section class="p">
<div style="display: flex; align-items: baseline; gap: 8px; padding: 12px 14px">
<h2 class="h" style="font-size: 15px">Your reminders</h2>
<span class="l" style="margin-left: auto">{{remCount}}</span>
</div>
<sc-for list="{{reminders}}" as="r" hint-placeholder-count="2">
<div style="padding: 10px 14px; border-top: 1px solid var(--rule)">
<div style="font-weight: 600">{{r.title}}</div>
<div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{r.when}} · {{r.coach}}</div>
</div>
</sc-for>
<sc-if value="{{noRem}}" hint-placeholder-val="{{ false }}">
<p style="margin: 0; padding: 14px; border-top: 1px solid var(--rule); color: var(--ink2); line-height: 1.5">None yet. Press Remind me on anything you want to catch.</p>
</sc-if>
<p style="margin: 0; padding: 12px 14px; border-top: 1px solid var(--rule); font-size: 12.5px; line-height: 1.5; color: var(--ink3)">A reminder arrives in the Shape app an hour before.</p>
</section>

</aside>
</main>

${FOOT}

</div>`,
  logic: `${LIB}
    const WATCHED = { maya: true, rae: true, priya: true };
    const filter = st.filter || 'all';
    const FILTERS = [['all', 'Everything'], ['launch', 'Program launches'], ['live', 'Live sessions'], ['challenge', 'Challenges'], ['watch', 'Coaches you watch']];
    const filters = FILTERS.map(([id, label]) => ({ label, bd: id === filter ? T : R, ink: id === filter ? T : I2, bg: id === filter ? 'var(--wash)' : 'transparent', pick: () => this.setState({ filter: id }) }));
    const remind = st.remind || { e1: true };
    const shown = EVENTS.filter((e) => filter === 'all' || (filter === 'watch' ? WATCHED[e.coach] : e.type === filter));
    let lastDay = 0;
    const events = shown.map((e) => {
      const head = e.day !== lastDay ? e.dow + ' ' + e.day + ' Dec' + (e.day === 5 ? ' · tomorrow' : '') : '';
      lastDay = e.day;
      const on = !!remind[e.id];
      return {
        head, hasHead: !!head, headTone: I, time: e.time, kind: KIND[e.type][0], tone: KIND[e.type][1], title: e.title, coach: byId(e.coach).name, note: e.note,
        toMaya: e.coach === 'maya', toNadia: e.coach === 'nadia',
        remLabel: on ? '✓ Reminder set' : 'Remind me', remTone: on ? T : I, remBd: on ? T : R,
        remind: () => this.setState({ remind: Object.assign({}, remind, { [e.id]: !on }) }),
      };
    });
    const has = {};
    EVENTS.forEach((e) => { has[e.day] = true; });
    const lead = (new Date(2026, 11, 1).getDay() + 6) % 7;
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push({ n: '', bd: 'transparent', ink: G, dot: 'transparent' });
    for (let d = 1; d <= 31; d++) cells.push({ n: String(d), bd: d === 4 ? T : R, ink: d < 4 ? G : I, dot: has[d] ? T : 'transparent' });
    const reminders = EVENTS.filter((e) => remind[e.id]).map((e) => ({ title: e.title, when: e.dow + ' ' + e.day + ' Dec, ' + e.time, coach: byId(e.coach).name }));
    return {
      filters, events, cells, reminders,
      none: events.length === 0,
      showing: events.length + (events.length === 1 ? ' date' : ' dates') + ' · next two weeks',
      noRem: reminders.length === 0,
      remCount: reminders.length + ' set',
    };`,
});

// ───────────────────────── A program ─────────────────────────
export const program = page({
  title: 'Strength Block 3, a program by Maya Okafor',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 1370 } },
  root: `<div id="top" class="bd" style="${ROOT(1370)}">

${webHeader('coaches')}

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; padding: 0 20px; border-bottom: 1px solid var(--rule)">
<a class="k" href="Profile.dc.html" style="padding-left: 0">← Maya Okafor</a>
<span class="l">Studio / Programs / Strength Block 3</span>
</div>

<main style="${MAIN}">

<div style="${COL}">

<section class="p" style="position: relative; overflow: hidden">
<img src="/_blob/dc09ac7feabb8bbca99de524c8fb841f" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(7,13,16,.96) 0%, rgba(7,13,16,.82) 55%, rgba(7,13,16,.4) 100%)"></div>
<div style="position: relative; display: flex; flex-direction: column; justify-content: flex-end; min-height: 210px; box-sizing: border-box; padding: 22px 18px">
<div class="l" style="color: var(--teal)">Program · 2 weeks · 2 days a week</div>
<h1 style="margin: 8px 0 0; font-size: 30px; font-weight: 600; line-height: 1.15">Strength Block 3</h1>
<div style="margin-top: 4px; font-size: 15px; color: var(--ink2)">By <a href="Profile.dc.html" style="color: var(--ink); font-weight: 600">Maya Okafor</a> · Barbells, machines, cables</div>
</div>
</section>

<section class="p" style="border-color: var(--teal)">
<div style="padding: 14px 16px">
<div class="l" style="color: var(--teal)">What clients did on this program</div>
</div>
<div class="row"><div style="flex: 1; min-width: 0"><div style="font-weight: 600">A client squatted 100 kg for the first time</div><div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">Second round of the block</div></div><span class="n" style="flex: none; font-size: 12px; color: var(--ink2)">This week</span></div>
<div class="row"><div style="flex: 1; min-width: 0"><div style="font-weight: 600">A client added 15 kg to their deadlift</div><div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">Two rounds, back to back</div></div><span class="n" style="flex: none; font-size: 12px; color: var(--ink2)">Last week</span></div>
<div class="row"><div style="flex: 1; min-width: 0"><div style="font-weight: 600">A client logged 24 sessions in a row</div><div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">No missed weeks</div></div><span class="n" style="flex: none; font-size: 12px; color: var(--ink2)">Last week</span></div>
<p style="margin: 0; padding: 12px 16px; border-top: 1px solid var(--rule); color: var(--ink2); line-height: 1.5">Clients are never named here unless they choose to be.</p>
</section>

<div class="p" style="display: flex; flex-wrap: wrap; overflow: hidden">
<sc-for list="{{facts}}" as="s" hint-placeholder-count="4">
<div style="flex: 1 1 150px; padding: 12px 14px; margin-left: -1px; border-left: 1px solid var(--rule)">
<div class="l">{{s.k}}</div>
<div class="n" style="margin-top: 6px; font-size: 18px; font-weight: 600">{{s.v}}</div>
<div style="margin-top: 2px; font-size: 12px; color: var(--ink3)">{{s.sub}}</div>
</div>
</sc-for>
</div>

<section class="p">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 4px; padding: 0 8px">
<sc-for list="{{weeks}}" as="t" hint-placeholder-count="2">
<button onClick="{{t.pick}}" style="min-height: 44px; padding: 0 10px; border: 0; background: none; font-weight: 600; color: {{t.ink}}; box-shadow: inset 0 -2px 0 {{t.line}}">{{t.label}}</button>
</sc-for>
<span class="l" style="margin-left: auto; padding-right: 8px">What is in it</span>
</div>
<sc-for list="{{moves}}" as="x" hint-placeholder-count="10">
<div>
<sc-if value="{{x.hasHead}}" hint-placeholder-val="{{ false }}">
<div class="l" style="padding: 14px 16px 8px; border-top: 1px solid var(--rule); color: var(--ink)">{{x.head}}</div>
</sc-if>
<div class="row"><div style="flex: 1; min-width: 0; font-weight: 500">{{x.name}}</div><span style="flex: none; font-size: 12.5px; color: var(--ink3)">{{x.note}}</span><span class="n" style="flex: none; width: 70px; text-align: right; font-size: 13px">{{x.sets}}</span></div>
</div>
</sc-for>
</section>

</div>

<aside style="${RAIL}">

<section class="p" style="padding: 14px">
<div style="display: flex; gap: 6px">
<sc-for list="{{modes}}" as="m" hint-placeholder-count="2">
<button class="c" onClick="{{m.pick}}" style="flex: 1; justify-content: center; min-height: 44px; font-weight: 600; border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>
</sc-for>
</div>
<div style="margin-top: 12px">
<sc-for list="{{lines}}" as="x" hint-placeholder-count="3">
<div style="display: flex; justify-content: space-between; gap: 12px; padding: 6px 0"><span style="color: var(--ink2)">{{x.k}}</span><span class="n" style="font-size: 13px; text-align: right">{{x.v}}</span></div>
</sc-for>
</div>
<sc-if value="{{solo}}" hint-placeholder-val="{{ true }}">
<button class="cta" onClick="{{buy}}" style="margin-top: 10px">{{buyLabel}}</button>
</sc-if>
<sc-if value="{{coached}}" hint-placeholder-val="{{ false }}">
<a class="cta" href="Profile.dc.html" style="margin-top: 10px">See Maya’s open intro times →</a>
</sc-if>
<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">{{fine}}</p>
</section>

<section class="p">
<div style="padding: 12px 14px"><h2 class="h" style="font-size: 15px">More from Maya</h2></div>
<div class="row" style="padding: 11px 14px"><div style="flex: 1; min-width: 0"><div style="font-weight: 600">Hypertrophy 8</div><div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">1 day a week · launches Mon 7 Dec</div></div><span class="n" style="flex: none; font-size: 13px">$49</span></div>
<div class="row" style="padding: 11px 14px"><div style="flex: 1; min-width: 0"><div style="font-weight: 600">1:1 session</div><div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">60 minutes, in Brooklyn or on video</div></div><span class="n" style="flex: none; font-size: 13px">$120</span></div>
<div style="padding: 12px 14px; border-top: 1px solid var(--rule)">
<a class="c" href="Calendar.dc.html" style="width: 100%; justify-content: center; min-height: 44px">See what is launching →</a>
</div>
</section>

</aside>
</main>

${FOOT}

</div>`,
  logic: `${LIB}
    const wk = st.wk || 1;
    const weeks = [1, 2].map((n) => ({ label: 'Week ' + n, ink: n === wk ? I : I2, line: n === wk ? T : 'transparent', pick: () => this.setState({ wk: n }) }));
    const PLAN = {
      1: [['Day A · Lower', [['Back squat', '5 × 5', 'Tempo 3-1-1'], ['Romanian deadlift', '3 × 8', 'Slow down'], ['Split squat', '3 × 10', 'Each side'], ['Leg curl', '3 × 12', ''], ['Plank', '3 × 40 s', '']]],
          ['Day B · Upper', [['Bench press', '5 × 5', 'Tempo 3-1-1'], ['Seated cable row', '4 × 8', ''], ['Overhead press', '3 × 8', ''], ['Lat pulldown', '3 × 10', ''], ['Face pull', '3 × 15', '']]]],
      2: [['Day A · Lower', [['Back squat', '5 × 5', 'Add 2.5 kg'], ['Deadlift', '3 × 5', 'From the floor'], ['Split squat', '3 × 10', 'Each side'], ['Leg curl', '3 × 12', ''], ['Side plank', '3 × 30 s', 'Each side']]],
          ['Day B · Upper', [['Bench press', '5 × 5', 'Add 2.5 kg'], ['Chest-supported row', '4 × 8', ''], ['Overhead press', '3 × 8', 'Add 1 kg'], ['Chin-up', '3 × 6', 'Band if needed'], ['Face pull', '3 × 15', '']]]],
    };
    const moves = [];
    PLAN[wk].forEach(([head, list]) => list.forEach(([name, sets, note], i) => moves.push({ hasHead: i === 0, head, name, sets, note })));
    const mode = st.mode || 'solo';
    const modes = [['solo', 'Program only'], ['coached', 'With Maya']].map(([id, label]) => ({ label, bd: id === mode ? T : R, ink: id === mode ? T : I2, bg: id === mode ? 'var(--wash)' : 'transparent', pick: () => this.setState({ mode: id }) }));
    const kv = (k, v) => ({ k, v });
    const bought = !!st.bought;
    return {
      weeks, moves, modes,
      facts: [
        { k: 'Run by', v: '41', sub: 'people so far' },
        { k: 'Finished', v: '87%', sub: 'of those who started' },
        { k: 'A session', v: '55 min', sub: 'typically' },
        { k: 'Made for', v: 'Year 1+', sub: 'some lifting behind you' },
      ],
      solo: mode === 'solo', coached: mode === 'coached',
      lines: mode === 'solo'
        ? [kv('Strength Block 3', '$59, once'), kv('Yours to keep', 'Yes'), kv('Runs in', 'The Shape app')]
        : [kv('Monthly coaching', '$180 per month'), kv('This program', 'Included'), kv('A note after every session', 'Yes')],
      buy: () => this.setState({ bought: !bought }),
      buyLabel: bought ? '✓ It is in your Train tab' : 'Buy the program · $59',
      fine: mode === 'solo' ? 'You run it yourself. Maya’s notes on each lift come with it.' : 'Maya writes the block around your week and replies after every session. Start with a free 20-minute call.',
    };`,
});
