// The one website page still built from its first hand-made file (orig/Coaches.dc.html): the
// table of every coach, wired into the click-through with the shared header, the fit column
// and links to the two coaches whose pages are drawn.
import { readFileSync } from 'node:fs';
import { webHeader } from './lib.mjs';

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
<p style="margin: 6px 0 0; font-size: 13px; line-height: 1.5; color: var(--ink2)">Two coaches, side by side.</p>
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
