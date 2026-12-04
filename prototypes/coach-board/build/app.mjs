// The app: one phone, every screen, one state. The coach you pick, who you watch, what you
// booked and how the coach set up their page carry from screen to screen.
import { page, PHONE_CSS, LIB } from './lib.mjs';
import { SCREENS3, LOGIC3, RETURN3, more3 } from './app3.mjs';
import { SCREENS2, CSS2, PRE2, LOGIC2, RETURN2, more } from './app2.mjs';

export const SCREENS = ['board', 'coaches', 'coach', 'book', 'program', 'leaderboard', 'challenges', 'compare', 'calendar', 'watch', 'dash', 'mypage'].concat(SCREENS2, SCREENS3);

const IMG = {
  maya: '/_blob/cb080c4294d7003fe30d4b82c959c7cf',
  nadia: '/_blob/38ef34563c353344d84b7659a58efd16',
  lift: '/_blob/dc09ac7feabb8bbca99de524c8fb841f',
  a: '/_blob/a0372b30c148125401a6a09829dd145a',
  b: '/_blob/a380613e29ca6ee584e3c320b40225d2',
  c: '/_blob/2bf2a32de33d1b79fc6c154567eef63a',
  n: '/_blob/0fedee57bdb05c1b6af118037658ea8a',
};
const COVER = 'position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover';
const SHADE = '<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(7,13,16,.35) 0%, rgba(7,13,16,.9) 70%, rgba(7,13,16,.97) 100%)"></div>';
const ON = 'border-color: var(--teal); color: var(--teal); background: var(--wash)';
const AVATAR = (size, font) => `flex: none; width: ${size}px; height: ${size}px; border-radius: 8px; background: var(--panel2); display: grid; place-items: center; font-weight: 600; font-size: ${font}px`;
const IF = (flag, inner, hint = false) => `<sc-if value="{{${flag}}}" hint-placeholder-val="{{ ${hint} }}">
${inner}
</sc-if>`;
const FOR = (list, as, n, inner) => `<sc-for list="{{${list}}}" as="${as}" hint-placeholder-count="${n}">
${inner}
</sc-for>`;

const title = (t, note) => `<div style="flex: none; display: flex; align-items: center; gap: 8px; min-height: 52px; padding: 4px 16px 0">
${IF('canBack', `<button class="bk" onClick="{{back}}" aria-label="Back" style="margin: 0 -4px 0 -12px">←</button>`)}
<h1 style="margin: 0; font-size: 24px; font-weight: 600">${t}<span aria-hidden="true" style="color: var(--teal)">.</span></h1>
<span class="l" style="margin-left: auto">${note}</span>
</div>`;

const AREA = [['board', 'Board'], ['coaches', 'All coaches'], ['leaderboard', 'Leaderboard'], ['challenges', 'Challenges'], ['compare', 'Compare'], ['calendar', 'Calendar'], ['watch', 'Watching · {{watchN}}']];
const areaNav = (active) => `<nav aria-label="Coaches" class="hs" style="flex: none; padding-bottom: 10px">
${AREA.map(([id, label]) => `<button class="c" onClick="{{nav.${id}}}"${id === active ? ` style="${ON}"` : ''}>${label}</button>`).join('\n')}
</nav>`;

const TAB_ON = ' style="color: var(--teal); box-shadow: inset 0 2px 0 var(--teal)"';
const mTabs = (active) => `<nav aria-label="Shape" class="tb">
<button onClick="{{nav.home}}"${active === 'home' ? TAB_ON : ''}>Home</button>
<button onClick="{{nav.train}}"${active === 'train' ? TAB_ON : ''}>Train</button>
<button onClick="{{nav.eat}}"${active === 'eat' ? TAB_ON : ''}>Eat</button>
<button onClick="{{nav.board}}"${active === 'coaches' ? TAB_ON : ''}>Coaches</button>
<button onClick="{{nav.chat}}"${active === 'chat' ? TAB_ON : ''}>Chat</button>
<button onClick="{{nav.me}}"${active === 'me' ? TAB_ON : ''}>Me</button>
</nav>`;
const memberTabs = mTabs('coaches');
const coachTabs = (active) => `<nav aria-label="Shape for coaches" class="tb">
<button onClick="{{nav.dash}}"${active === 'today' ? TAB_ON : ''}>Today</button>
<button onClick="{{nav.clients}}"${active === 'clients' ? TAB_ON : ''}>Clients</button>
<button aria-disabled="true">Plans</button>
<button aria-disabled="true">Chat</button>
<button onClick="{{nav.mypage}}"${active === 'me' ? TAB_ON : ''}>Me</button>
</nav>`;

const backBar = (label, right = '') => `<div style="flex: none; display: flex; align-items: center; gap: 4px; min-height: 52px; padding: 0 12px 0 4px; border-bottom: 1px solid var(--rule)">
<button class="bk" onClick="{{back}}" aria-label="Back">←</button>
<span style="flex: 1; min-width: 0; font-weight: 600; font-size: 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${label}</span>
${right}
</div>`;

const OFFER = (text) => `<div style="padding: 10px 12px; border: 1px solid var(--amber); border-radius: 8px">
<div class="l" style="color: var(--amber)">Launch offer</div>
<div style="margin-top: 4px; line-height: 1.45">${text}</div>
</div>`;
const CHIP = (text, teal) => `<span class="l" style="padding: 5px 8px; border: 1px solid var(--${teal ? 'teal' : 'rule'}); border-radius: 4px${teal ? '; color: var(--teal)' : ''}">${text}</span>`;
const SECTION = 'padding: 14px 16px; border-bottom: 1px solid var(--rule)';
const NOTE = (text) => `<p style="margin: 0; padding: 14px 16px; line-height: 1.5; color: var(--ink2)">${text}</p>`;
const EXAMPLE = '<p class="l" style="margin: 0; padding: 16px; text-align: center">Example data · numbers made up</p>';
const KV = (list) => FOR(list, 'x', 3, `<div style="display: flex; justify-content: space-between; gap: 12px; padding: 8px 0"><span style="color: var(--ink2)">{{x.k}}</span><span class="n" style="font-size: 13px; text-align: right">{{x.v}}</span></div>`);
const CHIPS = (list, n) => FOR(list, 'm', n, `<button class="c" onClick="{{m.pick}}" style="border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>`);
const SEATS = (list) => `<div aria-hidden="true" style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 12px">
${FOR(list, 'q', 40, '<span style="width: 11px; height: 11px; border-radius: 3px; background: {{q.bg}}"></span>')}
</div>`;

// ───────────────────────── Member screens ─────────────────────────
const board = `${title('Coaches', 'Trending this week')}
${areaNav('board')}
<div class="sc">
<div class="hs" style="padding-bottom: 12px">
${FOR('ticker', 'c', 9, `<button class="c" onClick="{{c.pick}}" style="border-color: {{c.bd}}"><span style="font-weight: 600; letter-spacing: .06em">{{c.sym}}</span><span class="n" style="font-size: 12px; color: {{c.tone}}">{{c.move}}</span></button>`)}
</div>
<section class="p" style="margin: 0 16px; padding: 14px">
<div style="display: flex; align-items: center; gap: 12px">
<span aria-hidden="true" style="${AVATAR(44, 16)}; background: var(--wash); color: var(--teal)">{{f.ini}}</span>
<div style="flex: 1; min-width: 0">
<h2 class="h2" style="font-size: 18px; line-height: 1.2">{{f.name}}</h2>
<div style="margin-top: 2px; font-size: 13px; color: var(--ink2)">{{f.role}}</div>
</div>
<button class="c" onClick="{{f.watch}}" aria-label="{{f.watchAria}}" style="width: 44px; padding: 0; color: {{f.watchTone}}">{{f.watchMark}}</button>
</div>
<div style="display: flex; align-items: baseline; gap: 8px; margin-top: 14px">
<span class="n" style="font-size: 26px; font-weight: 600; line-height: 1">{{f.price}}</span>
<span style="color: var(--ink2)">{{f.per}}</span>
<span class="n" style="margin-left: auto; font-size: 12px; color: {{f.tone}}">{{f.week}}</span>
</div>
<svg viewBox="0 0 330 72" preserveAspectRatio="none" role="img" aria-label="{{f.chartLabel}}" style="display: block; width: 100%; height: 80px; margin-top: 12px">
<polygon points="{{f.area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{f.line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 6px"><span>Shape Score · 12 weeks</span><span style="color: var(--ink)">{{f.score}}</span></div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px">
${CHIP('{{f.fit}}', true)}
${CHIP('{{f.spots}}')}
${CHIP('{{f.rating}}')}
</div>
${IF('f.hasOffer', `<div style="margin-top: 12px">
${OFFER('{{f.offer}}')}
</div>`)}
<div style="display: flex; gap: 8px; margin-top: 14px">
<button class="c" onClick="{{f.open}}" style="flex: 1">Open profile</button>
<button class="cta" onClick="{{f.book}}" style="flex: 1.3; width: auto; min-height: 44px; font-size: 14px">{{f.cta}}</button>
</div>
</section>
<section style="margin-top: 18px">
<div class="l" style="display: flex; align-items: center; gap: 6px; padding: 0 16px 8px">Live<span aria-hidden="true" style="width: 6px; height: 6px; border-radius: 50%; background: var(--teal)"></span></div>
${FOR('tape', 'e', 7, `<div>
<button class="rw" onClick="{{e.open}}">
<span aria-hidden="true" style="${AVATAR(32, 12)}">{{e.ini}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; line-height: 1.35"><b style="font-weight: 600">{{e.who}}</b> {{e.what}}</span><span class="l" style="display: block; margin-top: 4px; color: {{e.tone}}">{{e.tag}}</span></span>
<span class="n" style="flex: none; font-size: 11px; color: var(--ink3)">{{e.ago}}</span>
</button>
${IF('e.prog', `<button onClick="{{e.toProg}}" style="display: flex; align-items: center; width: 100%; min-height: 44px; padding: 0 16px 0 58px; background: none; border: 0; text-align: left; font-weight: 600; color: var(--teal)">See the program →</button>`)}
</div>`)}
</section>
${EXAMPLE}
</div>
${memberTabs}`;

const coaches = `${title('Coaches', 'Nine of them')}
${areaNav('coaches')}
<div class="sc">
${IF('landing.on', `<div class="p" style="display: flex; align-items: flex-start; gap: 8px; margin: 0 16px 12px; padding: 12px 4px 12px 14px; border-color: var(--teal)">
<div style="flex: 1; min-width: 0">
<div style="font-weight: 600; color: var(--teal)">{{landing.title}}</div>
<div style="margin-top: 2px; font-size: 12.5px; line-height: 1.45; color: var(--ink2)">{{landing.sub}}</div>
</div>
<button class="bk" onClick="{{landing.dismiss}}" aria-label="Close" style="margin-top: -10px">×</button>
</div>`)}
<div class="hs" style="padding-bottom: 10px">
${CHIPS('sorts', 4)}
</div>
<p style="margin: 0; padding: 0 16px 12px; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">{{fitNote}}</p>
${FOR('list', 'c', 9, `<button class="rw" onClick="{{c.open}}" style="min-height: 64px">
<span aria-hidden="true" style="${AVATAR(36, 13)}">{{c.ini}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{c.name}}</span><span style="display: block; font-size: 12px; color: {{c.subTone}}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{c.sub}}</span></span>
<svg viewBox="0 0 56 24" preserveAspectRatio="none" aria-hidden="true" style="flex: none; width: 56px; height: 24px"><polyline points="{{c.spark}}" style="fill: none; stroke: {{c.stroke}}; stroke-width: 1.6; vector-effect: non-scaling-stroke"></polyline></svg>
<span style="flex: none; width: 58px; text-align: right"><span class="n" style="display: block; font-size: 14px; font-weight: 600; color: {{c.fitTone}}">{{c.fit}}</span><span class="n" style="display: block; margin-top: 2px; font-size: 11px; color: {{c.tone}}">{{c.move}}</span></span>
</button>`)}
<p class="l" style="margin: 0; padding: 16px; border-top: 1px solid var(--rule); text-align: center">Right column: fit for you, then new clients this week</p>
</div>
${memberTabs}`;

const coach = `${backBar('{{pf.name}}', `<button class="c" onClick="{{pf.watch}}" aria-label="{{pf.watchAria}}" style="width: 44px; padding: 0; color: {{pf.watchTone}}">{{pf.watchMark}}</button>`)}
<div class="sc">
<div style="position: relative; overflow: hidden; border-top: 3px solid var(--acc); border-bottom: 1px solid var(--rule)">
${IF('cov.a', `<img src="${IMG.a}" alt="" style="${COVER}">`, true)}
${IF('cov.b', `<img src="${IMG.b}" alt="" style="${COVER}">`)}
${IF('cov.c', `<img src="${IMG.c}" alt="" style="${COVER}">`)}
${IF('cov.n', `<img src="${IMG.n}" alt="" style="${COVER}">`)}
${IF('cov.any', SHADE, true)}
<div style="position: relative; padding: {{pf.pad}} 16px 14px">
<div style="display: flex; align-items: flex-end; gap: 12px">
${IF('por.maya', `<img src="${IMG.maya}" alt="" style="flex: none; width: 64px; height: 64px; object-fit: cover; border-radius: 10px">`, true)}
${IF('por.nadia', `<img src="${IMG.nadia}" alt="" style="flex: none; width: 64px; height: 64px; object-fit: cover; border-radius: 10px">`)}
${IF('por.none', `<span aria-hidden="true" style="${AVATAR(64, 20)}">{{pf.ini}}</span>`)}
<div style="flex: 1; min-width: 0">
<h2 class="h2" style="font-size: 22px; line-height: 1.15">{{pf.name}}</h2>
<div style="margin-top: 3px; font-size: 13px; color: var(--ink2)">{{pf.role}}</div>
</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px">
<span class="l" style="padding: 5px 0; color: var(--teal)">✓ Verified</span>
${CHIP('{{pf.tier}}')}
${CHIP('{{pf.fit}}', true)}
</div>
<p style="margin: 10px 0 0; line-height: 1.5; color: var(--ink2)">{{pf.why}}</p>
</div>
</div>
${IF('pf.hasOffer', `<div style="${SECTION}">
${OFFER('{{pf.offer}}')}
</div>`)}
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px 10px; ${SECTION}">
${FOR('pf.stats', 's', 6, `<div>
<div class="l">{{s.k}}</div>
<div class="n" style="margin-top: 5px; font-size: 17px; font-weight: 600; color: {{s.tone}}">{{s.v}}</div>
<div style="margin-top: 1px; font-size: 11.5px; color: var(--ink3)">{{s.sub}}</div>
</div>`)}
</div>
${IF('pf.chartOn', `<div style="${SECTION}">
<div style="display: flex; align-items: center; gap: 6px">
${CHIPS('pf.metrics', 2)}
<span style="margin-left: auto; text-align: right"><span class="n" style="display: block; font-size: 17px; font-weight: 600">{{pf.big}}</span><span class="n" style="display: block; font-size: 11px; color: {{pf.deltaTone}}">{{pf.delta}}</span></span>
</div>
<svg viewBox="0 0 358 120" preserveAspectRatio="none" role="img" aria-label="{{pf.chartLabel}}" style="display: block; width: 100%; height: 120px; margin-top: 12px">
<line x1="0" y1="20" x2="358" y2="20" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="100" x2="358" y2="100" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<polygon points="{{pf.area}}" style="fill: color-mix(in srgb, var(--acc) 15%, transparent)"></polygon>
<polyline points="{{pf.line}}" style="fill: none; stroke: var(--acc); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 6px"><span>12 weeks ago</span><span>This week</span></div>
${IF('pf.fresh', `<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink2)">{{pf.first}} just listed. The line fills in week by week.</p>`)}
</div>`, true)}
<div style="${SECTION}">
<div style="display: flex; align-items: baseline; gap: 10px">
<span class="n" style="font-size: 28px; font-weight: 600; line-height: 1; color: {{pf.spotTone}}">{{pf.spotBig}}</span>
<span style="color: var(--ink2)">{{pf.spotLabel}}</span>
</div>
${IF('pf.seatsOn', SEATS('pf.seats'), true)}
${IF('pf.slotsOn', `<div>
<div class="l" style="margin-top: 16px">Open intro times · free, 20 minutes</div>
<div class="hs" style="margin: 8px -16px 0">
${FOR('pf.slots', 's', 5, `<button class="c" onClick="{{s.pick}}">{{s.label}}</button>`)}
</div>
</div>`, true)}
</div>
<div style="${SECTION}">
<div style="display: flex; align-items: baseline; gap: 10px">
<h3 class="h2" style="font-size: 15px">Your fit</h3>
<span class="n" style="margin-left: auto; font-size: 18px; font-weight: 600; color: var(--teal)">{{pf.fitBig}}</span>
</div>
${FOR('pf.fitRows', 'r', 4, `<div style="display: flex; gap: 10px; padding-top: 8px">
<span class="n" aria-hidden="true" style="flex: none; width: 14px; color: {{r.tone}}">{{r.mark}}</span>
<span style="flex: 1; min-width: 0">{{r.t}}</span>
</div>`)}
</div>
${IF('pf.resultsOn', `<div style="border-bottom: 1px solid var(--rule)">
<h3 class="h2" style="padding: 14px 16px 10px; font-size: 15px">Client results</h3>
${FOR('pf.results', 'x', 3, `<div style="padding: 10px 16px 4px; border-top: 1px solid var(--rule)">
<div style="font-weight: 600; line-height: 1.35">{{x.a}}</div>
<div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{x.b}} · {{x.c}}</div>
<button onClick="{{x.toProg}}" style="display: flex; align-items: center; min-height: 44px; padding: 0; background: none; border: 0; font-weight: 600; color: var(--teal)">See the program →</button>
</div>`)}
${IF('pf.noResults', NOTE('No results logged yet. They show up here when a client logs one.'))}
</div>`, true)}
<div style="display: flex; flex-direction: column; gap: 8px; padding: 14px 16px">
<button class="c" onClick="{{pf.toCompare}}" style="width: 100%">Compare with another coach</button>
<button class="c" onClick="{{pf.toggleAlert}}" style="width: 100%; color: {{pf.alertTone}}">{{pf.alertLabel}}</button>
</div>
${EXAMPLE}
</div>
<div style="flex: none; display: flex; align-items: center; gap: 12px; padding: 10px 16px 14px; border-top: 1px solid var(--rule); background: var(--panel)">
<div style="flex: none">
<div class="n" style="font-size: 18px; font-weight: 600">{{pf.dockPrice}}</div>
<div style="font-size: 11.5px; color: var(--ink3)">{{pf.dockPer}}</div>
</div>
<button class="cta" onClick="{{pf.toBook}}" style="flex: 1; width: auto; font-size: 15px">{{pf.dockCta}}</button>
</div>`;

const book = `${backBar('{{bk.title}}')}
<div class="sc" style="box-sizing: border-box; padding: 16px">
${IF('bk.offer', `<div style="margin-bottom: 16px">
${OFFER('{{bk.offerText}}')}
</div>`)}
${IF('bk.pick', `<div>
${IF('bk.modesOn', `<div style="display: flex; gap: 6px">
${FOR('bk.modes', 'm', 2, `<button class="c" onClick="{{m.pick}}" style="flex: 1; font-weight: 600; border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>`)}
</div>`, true)}
${IF('bk.slotsOn', `<div style="margin-top: 16px">
<div class="l">Pick a time · 20 minutes, free</div>
<div class="p" style="margin-top: 8px; overflow: hidden">
${FOR('bk.slots', 's', 5, `<button class="rw" onClick="{{s.pick}}" style="min-height: 48px; background: {{s.bg}}">
<span style="width: 44px; font-weight: 600">{{s.day}}</span>
<span class="n" style="flex: 1">{{s.time}}</span>
<span class="l" style="color: {{s.tone}}">{{s.note}}</span>
</button>`)}
</div>
</div>`, true)}
<div class="p" style="margin-top: 16px; padding: 6px 14px">
${KV('bk.lines')}
</div>
<button class="cta" onClick="{{bk.next}}" style="margin-top: 16px">{{bk.cta}}</button>
<p style="margin: 12px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">{{bk.fine}}</p>
</div>`, true)}
${IF('bk.confirm', `<div>
<div class="l">Check and confirm</div>
<h2 class="h2" style="margin-top: 6px; font-size: 20px; line-height: 1.25">{{bk.confirmTitle}}</h2>
<div class="p" style="margin-top: 14px; padding: 6px 14px">
${KV('bk.lines')}
</div>
<label style="display: block; margin-top: 16px">
<span class="l">What do you want help with?</span>
<textarea placeholder="A line or two is plenty" style="display: block; width: 100%; box-sizing: border-box; height: 88px; margin-top: 8px; padding: 12px; border: 1px solid var(--rule); border-radius: 10px; background: var(--panel); font-size: 16px; resize: none"></textarea>
</label>
<button class="cta" onClick="{{bk.confirmGo}}" style="margin-top: 16px">{{bk.confirmCta}}</button>
<button class="c" onClick="{{bk.toPick}}" style="width: 100%; margin-top: 8px">Change something</button>
</div>`)}
${IF('bk.done', `<div style="padding-top: 28px; text-align: center">
<div aria-hidden="true" style="width: 64px; height: 64px; margin: 0 auto; border-radius: 50%; background: var(--wash); color: var(--teal); display: grid; place-items: center; font-size: 28px">✓</div>
<div class="l" style="margin-top: 16px; color: var(--teal)">{{bk.doneTag}}</div>
<h2 class="h2" style="margin-top: 6px; font-size: 22px; line-height: 1.25">{{bk.doneTitle}}</h2>
<p style="margin: 10px auto 0; max-width: 32ch; line-height: 1.55; color: var(--ink2)">{{bk.doneText}}</p>
<button class="cta" onClick="{{back}}" style="margin-top: 24px">Done</button>
<button class="c" onClick="{{nav.watch}}" style="width: 100%; margin-top: 8px">See it under Watching</button>
<button class="c" onClick="{{bk.cancel}}" style="width: 100%; margin-top: 8px; color: var(--ink2)">{{bk.cancelLabel}}</button>
</div>`)}
</div>`;

const program = `${backBar('{{pg.name}}')}
<div class="sc">
<div style="position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; min-height: 160px; box-sizing: border-box; padding: 16px; background: var(--panel); border-bottom: 1px solid var(--rule)">
${IF('pg.img', `<img src="${IMG.lift}" alt="" style="${COVER}">`, true)}
${IF('pg.img', SHADE, true)}
<div style="position: relative">
<div class="l" style="color: var(--teal)">{{pg.meta}}</div>
<h2 class="h2" style="margin-top: 6px; font-size: 24px; line-height: 1.15">{{pg.name}}</h2>
<div style="margin-top: 3px; color: var(--ink2)">{{pg.by}}</div>
</div>
</div>
<section class="p" style="margin: 16px 16px 0; border-color: var(--teal)">
<div class="l" style="padding: 12px 14px; color: var(--teal)">What clients did on this program</div>
${FOR('pg.results', 'x', 3, `<div style="padding: 10px 14px; border-top: 1px solid var(--rule)">
<div style="font-weight: 600; line-height: 1.35">{{x.a}}</div>
<div style="margin-top: 2px; font-size: 12.5px; color: var(--ink3)">{{x.b}} · {{x.c}}</div>
</div>`)}
${IF('pg.noResults', `<p style="margin: 0; padding: 12px 14px; border-top: 1px solid var(--rule); line-height: 1.5; color: var(--ink2)">Nothing logged yet. The first client result shows here.</p>`)}
</section>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 10px; padding: 16px">
${FOR('pg.facts', 's', 4, `<div>
<div class="l">{{s.k}}</div>
<div class="n" style="margin-top: 5px; font-size: 16px; font-weight: 600">{{s.v}}</div>
</div>`)}
</div>
<section style="border-top: 1px solid var(--rule)">
<h3 class="h2" style="padding: 14px 16px 4px; font-size: 15px">What is in it</h3>
${FOR('pg.moves', 'x', 6, `<div>
${IF('x.hasHead', `<div class="l" style="padding: 12px 16px 8px; color: var(--ink)">{{x.head}}</div>`)}
<div style="display: flex; align-items: center; gap: 12px; padding: 10px 16px; border-top: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0">{{x.name}}</span>
<span class="n" style="flex: none; font-size: 13px; color: var(--ink2)">{{x.sets}}</span>
</div>
</div>`)}
</section>
${EXAMPLE}
</div>
<div style="flex: none; display: flex; flex-direction: column; gap: 8px; padding: 10px 16px 14px; border-top: 1px solid var(--rule); background: var(--panel)">
<button class="cta" onClick="{{pg.buy}}">{{pg.buyLabel}}</button>
<button class="c" onClick="{{pg.toCoach}}" style="width: 100%">{{pg.coachLabel}}</button>
</div>`;

const LEG = (dash, k) => `<div style="display: flex; align-items: center; gap: 8px; padding-top: 6px">
<span aria-hidden="true" style="flex: none; width: 18px; height: 0; border-top: 3px ${dash ? 'dashed var(--amber)' : 'solid var(--teal)'}"></span>
<span style="flex: 1; min-width: 0; font-weight: 600">{{cp.${k}.name}}</span>
<span class="n" style="font-size: 13px">{{cp.${k}.val}}</span>
</div>`;
const compare = `${title('Coaches', 'Two on one chart')}
${areaNav('compare')}
<div class="sc">
<div class="l" style="padding: 0 16px 6px">First · solid line</div>
<div class="hs">
${CHIPS('cp.pickA', 9)}
</div>
<div class="l" style="padding: 12px 16px 6px">Second · dashed line</div>
<div class="hs">
${CHIPS('cp.pickB', 9)}
</div>
<section class="p" style="margin: 14px 16px 0; padding: 14px">
<div style="display: flex; gap: 6px">
${CHIPS('cp.metrics', 2)}
</div>
<svg viewBox="0 0 330 150" preserveAspectRatio="none" role="img" aria-label="{{cp.chartLabel}}" style="display: block; width: 100%; height: 150px; margin-top: 12px">
<line x1="0" y1="10" x2="330" y2="10" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="75" x2="330" y2="75" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<line x1="0" y1="140" x2="330" y2="140" style="stroke: var(--rule); stroke-width: 1; vector-effect: non-scaling-stroke"></line>
<polyline points="{{cp.lineA}}" style="fill: none; stroke: var(--teal); stroke-width: 2.5; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
<polyline points="{{cp.lineB}}" style="fill: none; stroke: var(--amber); stroke-width: 2.5; stroke-dasharray: 7 5; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 6px"><span>12 weeks ago</span><span>This week</span></div>
${LEG(false, 'a')}
${LEG(true, 'b')}
${IF('cp.hasShort', `<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink2)">{{cp.shortNote}}</p>`)}
</section>
<section class="p" style="margin: 12px 16px 0">
<div class="l" style="display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1fr) minmax(0, 1fr); gap: 8px; padding: 12px 14px"><span>Side by side</span><span>{{cp.a.first}}</span><span>{{cp.b.first}}</span></div>
${FOR('cp.rows', 'r', 9, `<div style="display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1fr) minmax(0, 1fr); gap: 8px; align-items: center; min-height: 44px; padding: 0 14px; border-top: 1px solid var(--rule)">
<span style="font-size: 13px; color: var(--ink2)">{{r.k}}</span>
<span class="n" style="font-size: 12.5px; color: {{r.aTone}}">{{r.a}}</span>
<span class="n" style="font-size: 12.5px; color: {{r.bTone}}">{{r.b}}</span>
</div>`)}
<p class="l" style="margin: 0; padding: 12px 14px; border-top: 1px solid var(--rule)">✓ marks the better of the two</p>
</section>
<div style="display: flex; gap: 8px; padding: 14px 16px 0">
<button class="c" onClick="{{cp.openA}}" style="flex: 1; min-width: 0">Open {{cp.a.first}}</button>
<button class="c" onClick="{{cp.openB}}" style="flex: 1; min-width: 0">Open {{cp.b.first}}</button>
</div>
${EXAMPLE}
</div>
${memberTabs}`;

const calendar = `${title('Coaches', 'December 2026')}
${areaNav('calendar')}
<div class="sc">
<div class="hs" style="padding-bottom: 4px">
${CHIPS('cal.filters', 5)}
</div>
${FOR('cal.events', 'e', 8, `<div>
${IF('e.hasHead', `<div class="l" style="padding: 16px 16px 8px; color: var(--ink)">{{e.head}}</div>`, true)}
<div style="display: flex; align-items: center; gap: 10px; padding: 8px 16px; border-top: 1px solid var(--rule)">
<button onClick="{{e.open}}" style="flex: 1; min-width: 0; min-height: 56px; padding: 0; background: none; border: 0; text-align: left">
<span class="l" style="display: block; color: {{e.tone}}">{{e.kind}} · {{e.time}}</span>
<span style="display: block; margin-top: 3px; font-weight: 600; line-height: 1.3">{{e.title}}</span>
<span style="display: block; margin-top: 1px; font-size: 12px; color: var(--ink3)">{{e.coach}} · {{e.note}}</span>
</button>
<button class="c" onClick="{{e.remind}}" aria-label="{{e.remAria}}" style="color: {{e.remTone}}; border-color: {{e.remBd}}">{{e.remLabel}}</button>
</div>
</div>`)}
${IF('cal.none', NOTE('Nothing of that kind in the next two weeks.'))}
${EXAMPLE}
</div>
${memberTabs}`;

const watch = `${title('Coaches', 'Yours')}
${areaNav('watch')}
<div class="sc">
<div class="l" style="padding: 0 16px 8px">Your watchlist</div>
${FOR('wt.coaches', 'w', 3, `<div style="display: flex; align-items: center; border-top: 1px solid var(--rule)">
<button onClick="{{w.open}}" style="flex: 1; min-width: 0; min-height: 60px; display: flex; align-items: center; gap: 10px; padding: 0 0 0 16px; background: none; border: 0; text-align: left">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{w.name}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{w.sub}}</span></span>
<span class="n" style="flex: none; font-size: 13px; color: {{w.tone}}">{{w.move}}</span>
</button>
<button class="bk" onClick="{{w.drop}}" aria-label="{{w.dropAria}}" style="width: 52px; color: var(--teal)">★</button>
</div>`)}
${IF('wt.noCoaches', NOTE('Nothing watched yet. Press ☆ on a coach to keep an eye on them.'))}
<div class="l" style="padding: 20px 16px 8px; border-top: 1px solid var(--rule)">Booked, alerts and reminders</div>
${FOR('wt.notes', 'a', 3, `<div style="display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-top: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{a.title}}</span><span style="display: block; font-size: 12.5px; color: var(--ink2)">{{a.sub}}</span></span>
<span class="l" style="flex: none; color: {{a.tone}}">{{a.tag}}</span>
</div>`)}
${IF('wt.noNotes', NOTE('Nothing yet. Book an intro, set an alert on a coach, or press Remind me in the calendar.'))}
${EXAMPLE}
</div>
${memberTabs}`;

// ───────────────────────── Coach screens ─────────────────────────
const dash = `${title('Today', 'Maya Okafor · Coach')}
<div class="sc">
<div class="l" style="padding: 6px 16px 8px">Your page this week</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; padding: 0 16px">
${FOR('ds.tiles', 's', 4, `<div class="p" style="padding: 12px">
<div class="l">{{s.k}}</div>
<div class="n" style="margin-top: 6px; font-size: 22px; font-weight: 600">{{s.v}}</div>
<div class="n" style="margin-top: 2px; font-size: 11.5px; color: {{s.tone}}">{{s.sub}}</div>
</div>`)}
</div>
<section class="p" style="margin: 12px 16px 0; padding: 14px">
<div class="hs" style="margin: 0 -14px; padding: 0 14px">
${CHIPS('ds.metrics', 3)}
</div>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 12px">
<span class="n" style="font-size: 24px; font-weight: 600; line-height: 1">{{ds.big}}</span>
<span class="n" style="font-size: 12px; color: {{ds.deltaTone}}">{{ds.delta}}</span>
</div>
<svg viewBox="0 0 330 96" preserveAspectRatio="none" role="img" aria-label="{{ds.chartLabel}}" style="display: block; width: 100%; height: 96px; margin-top: 10px">
<polygon points="{{ds.area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{ds.line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 6px"><span>12 weeks ago</span><span>This week</span></div>
<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink2)">{{ds.note}}</p>
</section>
<section class="p" style="margin: 12px 16px 0; padding: 14px">
<div class="l" style="color: var(--teal)">On the board</div>
<div style="margin-top: 6px; font-weight: 600; font-size: 16px; line-height: 1.3">No. 1 trending in Strength this week</div>
<div aria-hidden="true" style="height: 6px; margin-top: 12px; border-radius: 3px; background: var(--rule); overflow: hidden"><div style="height: 100%; width: {{ds.ladderW}}; background: var(--teal)"></div></div>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 8px"><span>Elite</span><span>{{ds.ladder}}</span></div>
</section>
<div class="l" style="padding: 18px 16px 8px">Do next</div>
${FOR('ds.todo', 'x', 3, `<div style="display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-top: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{x.t}}</span><span style="display: block; font-size: 12.5px; color: var(--ink2)">{{x.s}}</span></span>
<span class="l" style="flex: none">{{x.tag}}</span>
</div>`)}
<section class="p" style="margin: 16px 16px 0; padding: 14px">
<div style="display: flex; align-items: baseline; gap: 10px">
<span class="n" style="font-size: 28px; font-weight: 600; line-height: 1; color: var(--amber)">{{ds.spots}}</span>
<span style="color: var(--ink2)">{{ds.spotsLabel}}</span>
</div>
${SEATS('ds.seats')}
</section>
<div style="display: flex; flex-direction: column; gap: 8px; padding: 16px">
<button class="cta" onClick="{{nav.mypage}}">Make it yours</button>
<button class="c" onClick="{{ds.asMember}}" style="width: 100%">See my page as a member</button>
</div>
${EXAMPLE}
</div>
${coachTabs('today')}`;

const thumb = (k, label) => `<button onClick="{{my.set.${k}}}" aria-label="${label}" style="flex: 1; min-width: 0; height: 64px; padding: 0; border: 2px solid {{my.bd.${k}}}; border-radius: 8px; overflow: hidden; background: none"><img src="${IMG[k]}" alt="" style="display: block; width: 100%; height: 100%; object-fit: cover"></button>`;
const mypage = `${backBar('Make it yours', `<button class="c" onClick="{{my.save}}" style="color: {{my.saveTone}}; border-color: {{my.saveBd}}">{{my.saveLabel}}</button>`)}
<div class="sc">
<button class="rw" onClick="{{nav.business}}" style="min-height: 60px; border-top: 0; border-bottom: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">Business</span><span style="display: block; font-size: 12.5px; color: var(--ink2)">You keep $5,460 this month · next payout $1,320 on Friday</span></span>
<span aria-hidden="true" style="flex: none; font-size: 18px; color: var(--teal)">›</span>
</button>
<div style="position: relative; overflow: hidden; margin: 14px 16px 0; border: 1px solid var(--rule); border-top: 3px solid var(--acc); border-radius: 10px; background: var(--panel)">
${IF('my.cov.a', `<img src="${IMG.a}" alt="" style="${COVER}">`, true)}
${IF('my.cov.b', `<img src="${IMG.b}" alt="" style="${COVER}">`)}
${IF('my.cov.c', `<img src="${IMG.c}" alt="" style="${COVER}">`)}
${IF('my.cov.any', SHADE, true)}
<div style="position: relative; padding: {{my.pad}} 14px 14px">
<div class="l">How members see you</div>
<div style="margin-top: 6px; font-size: 20px; font-weight: 600; line-height: 1.2">Maya Okafor</div>
<div style="margin-top: 2px; font-size: 13px; color: var(--ink2)">Strength & Hypertrophy · Brooklyn, NY</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px">
${FOR('my.chips', 'x', 5, CHIP('{{x.t}}'))}
</div>
<div aria-hidden="true" style="display: flex; align-items: center; justify-content: center; min-height: 40px; margin-top: 12px; border-radius: 8px; background: var(--acc); color: #04211e; font-weight: 600">Book free intro</div>
</div>
</div>
<div class="l" style="padding: 18px 16px 8px">Background photo</div>
<div style="display: flex; gap: 8px; padding: 0 16px">
${thumb('a', 'Studio photo')}
${thumb('b', 'Gym photo')}
${thumb('c', 'Training photo')}
<button onClick="{{my.set.none}}" style="flex: 1; min-width: 0; height: 64px; padding: 0; border: 2px solid {{my.bd.none}}; border-radius: 8px; background: var(--panel2); font-size: 12px">None</button>
</div>
<div class="l" style="padding: 18px 16px 8px">Your colour</div>
<div style="display: flex; gap: 12px; padding: 0 16px">
${FOR('my.swatches', 's', 4, `<button onClick="{{s.pick}}" aria-label="{{s.name}}" style="width: 48px; height: 48px; padding: 0; border-radius: 50%; border: 3px solid {{s.bd}}; background: {{s.hex}}"></button>`)}
</div>
<div class="l" style="padding: 18px 16px 8px">What members see</div>
${FOR('my.toggles', 'g', 5, `<button class="rw" onClick="{{g.flip}}" role="switch" aria-checked="{{g.on}}" style="min-height: 56px">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{g.label}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{g.sub}}</span></span>
<span aria-hidden="true" style="flex: none; position: relative; width: 44px; height: 26px; border-radius: 13px; background: {{g.track}}"><span style="position: absolute; top: 3px; left: {{g.x}}; width: 20px; height: 20px; border-radius: 50%; background: {{g.knob}}"></span></span>
</button>`)}
<p style="margin: 0; padding: 12px 16px; border-top: 1px solid var(--rule); font-size: 12.5px; line-height: 1.5; color: var(--ink3)">Price, rating and open spots always show.</p>
<div class="p" style="margin: 4px 16px 0; padding: 12px 14px">
<div class="l" style="color: var(--amber)">Launch offer</div>
<div style="margin-top: 4px; line-height: 1.45; color: var(--ink2)">New coaches can set a lower price for their first 5 clients. Yours ended at client 5.</div>
</div>
<div style="padding: 16px">
<button class="cta" onClick="{{my.preview}}">See as a member</button>
</div>
</div>
${coachTabs('me')}`;

const CLIP = 'white-space: nowrap; overflow: hidden; text-overflow: ellipsis';
const leaderboard = `${title('Coaches', 'Leaderboard')}
${areaNav('leaderboard')}
<div class="sc">
<div class="hs" style="padding-bottom: 12px">
${CHIPS('lb.periods', 3)}
<button class="c" onClick="{{lb.flipOnly}}" aria-pressed="{{lb.onlyOn}}" style="margin-left: auto; border-color: {{lb.onlyBd}}; color: {{lb.onlyInk}}">★ Watching</button>
</div>
<div style="display: flex; gap: 8px; padding: 0 16px 14px">
${FOR('lb.podium', 'p', 3, `<button class="p" onClick="{{p.open}}" style="flex: 1; min-width: 0; padding: 12px 8px; text-align: center">
<span class="n" style="display: block; font-size: 20px; font-weight: 600; color: {{p.rankTone}}">{{p.rank}}</span>
<span style="display: block; margin-top: 4px; font-weight: 600; ${CLIP}">{{p.first}}</span>
<span class="n" style="display: block; margin-top: 2px; font-size: 12px; color: var(--teal)">{{p.val}}</span>
</button>`)}
</div>
<div class="l" style="display: flex; gap: 10px; padding: 0 16px 8px"><span>{{lb.head}}</span><span style="margin-left: auto">{{lb.count}}</span></div>
${FOR('lb.rows', 'r', 9, `<div style="display: flex; align-items: center; border-top: 1px solid var(--rule)">
<button onClick="{{r.open}}" style="flex: 1; min-width: 0; min-height: 60px; display: flex; align-items: center; gap: 10px; padding: 0 0 0 16px; background: none; border: 0; text-align: left">
<span class="n" style="flex: none; width: 22px; font-weight: 600; color: {{r.rankTone}}">{{r.rank}}</span>
<span aria-hidden="true" style="${AVATAR(34, 12)}">{{r.ini}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; ${CLIP}">{{r.name}}</span><span style="display: block; font-size: 12px; color: var(--ink3); ${CLIP}">{{r.sub}}</span></span>
<span style="flex: none; text-align: right"><span class="n" style="display: block; font-size: 13px; font-weight: 600; color: var(--teal)">{{r.val}}</span><span class="n" style="display: block; font-size: 11.5px; color: {{r.mvTone}}">{{r.mv}}</span></span>
</button>
<button class="bk" onClick="{{r.watch}}" aria-label="{{r.watchAria}}" style="width: 48px; color: {{r.watchTone}}">{{r.star}}</button>
</div>`)}
${IF('lb.none', NOTE('None of the coaches you watch are on this board yet.'))}
${NOTE('Ranked by Shape Score: what a coach gained in the window, or their total for All time.')}
${EXAMPLE}
</div>
${memberTabs}`;

const challenges = `${title('Coaches', 'Challenges')}
${areaNav('challenges')}
<div class="sc">
<div class="hs" style="padding-bottom: 12px">
${CHIPS('chl.tabs', 5)}
</div>
<div style="padding: 0 16px 16px">
<section class="p" style="padding: 14px">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">Featured</span><span class="n" style="margin-left: auto; font-size: 13px; color: var(--amber)">{{chl.f.clock}}</span></div>
<h2 style="margin: 8px 0 0; font-size: 20px; font-weight: 600; line-height: 1.2">{{chl.f.title}}</h2>
<div style="margin-top: 2px; font-size: 13px; color: var(--ink2)">By {{chl.f.coach}} · {{chl.f.len}}</div>
<div style="display: flex; gap: 28px; margin-top: 12px">
<div><div class="l">Target, together</div><div class="n" style="margin-top: 4px; font-size: 16px; font-weight: 600">{{chl.f.target}}</div></div>
<div><div class="l">So far</div><div class="n" style="margin-top: 4px; font-size: 16px; font-weight: 600; color: {{chl.f.liveTone}}">{{chl.f.live}}</div></div>
</div>
<span aria-hidden="true" style="display: block; height: 4px; margin-top: 10px; border-radius: 2px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: {{chl.f.barW}}; background: var(--teal)"></span></span>
<p style="margin: 10px 0 0; line-height: 1.5; color: var(--ink2)">{{chl.f.what}}.</p>
<button class="cta" onClick="{{chl.f.join}}" style="margin-top: 12px; border: 1px solid var(--teal); background: {{chl.f.joinBg}}; color: {{chl.f.joinInk}}">{{chl.f.joinLabel}}</button>
<div style="margin-top: 10px; font-size: 12.5px; color: var(--ink3)">{{chl.f.people}}</div>
</section>
</div>
<div class="l" style="padding: 0 16px 8px">{{chl.head}}</div>
${FOR('chl.rows', 'k', 7, `<div style="display: flex; align-items: center; gap: 10px; padding: 8px 16px; border-top: 1px solid var(--rule)">
<button onClick="{{k.open}}" style="flex: 1; min-width: 0; min-height: 60px; padding: 0; background: none; border: 0; text-align: left">
<span style="display: block; font-weight: 600; line-height: 1.3">{{k.title}}</span>
<span style="display: block; margin-top: 1px; font-size: 12px; color: var(--ink3)">{{k.coach}} · {{k.people}}</span>
<span style="display: block; margin-top: 1px; font-size: 12px; color: {{k.clockTone}}">{{k.clock}}</span>
</button>
<button class="c" onClick="{{k.join}}" style="border-color: {{k.joinBd}}; color: {{k.joinTone}}">{{k.joinShort}}</button>
</div>`)}
${EXAMPLE}
</div>
${memberTabs}`;

const MARKUP = Object.assign({ board, coaches, coach, book, program, leaderboard, challenges, compare, calendar, watch, dash, mypage }, more({ IF, FOR, title, backBar, CHIPS, SECTION, NOTE, EXAMPLE, KV, AVATAR, coachTabs }), more3({ IF, FOR, CHIPS, NOTE, EXAMPLE, KV, AVATAR, mTabs, backBar }));

const LOGIC = `${LIB}
    const set = (o) => this.setState(o);
    const scr = st.scr || /*S*/'board';
    const hist = st.hist || [];
    const go = (to, extra) => () => set(Object.assign({ scr: to, hist: hist.concat([scr]) }, extra || {}));
    const top = (to) => () => set({ scr: to, hist: [] });
    // Where Back goes when a screen is the one the phone opened on.
    const HOME = { dash: 'dash', mypage: 'dash', clients: 'dash', client: 'clients', addclient: 'clients', business: 'mypage', ready: 'dash', home: 'home', train: 'train', eat: 'eat', me: 'me', chat: 'chat', thread: 'chat', welcome: 'welcome', join1: 'welcome', join2: 'join1', inbox: 'join2', intent: 'intent', coaching: 'intent', health: 'coaching', login: 'welcome', coachdoor: 'join1', apply: 'coachdoor', sent: 'welcome' };
    const back = () => { if (scr === 'apply' && st.ap > 0) { set({ ap: st.ap - 1 }); return; } const h = hist.slice(); const to = h.length ? h.pop() : HOME[scr] || 'board'; set({ scr: to, hist: h }); };
    const is = {};
    /*SCREENS*/.forEach((k) => { is[k] = scr === k; });
    const nav = { board: top('board'), coaches: top('coaches'), leaderboard: top('leaderboard'), challenges: top('challenges'), compare: top('compare'), calendar: top('calendar'), watch: top('watch'), dash: top('dash'), mypage: () => set({ scr: 'mypage', hist: ['dash'] }), clients: top('clients'), home: top('home'), train: top('train'), eat: top('eat'), me: top('me'), chat: top('chat'), business: () => set({ scr: 'business', hist: ['dash', 'mypage'] }) };
    const chip = (label, on, pick) => ({ label, bd: on ? T : R, ink: on ? T : I2, bg: on ? 'var(--wash)' : 'transparent', pick });
    const kv = (k, v) => ({ k, v });
/*PRE2*/

    // How Maya set up her page. The member's view of her reads the same three things.
    const ALL_ON = { clients: true, score: true, results: true, reply: true, stay: true };
    const myAccent = st.accent || '#e07a5f';
    const myCover = st.cover === undefined ? 'a' : st.cover;
    const myShow = Object.assign({}, ALL_ON, st.show || {});
    const lookOf = (c) => (c.id === 'maya' ? { accent: myAccent, cover: myCover, show: myShow } : c.id === 'nadia' ? { accent: '#d8b25a', cover: 'n', show: ALL_ON } : { accent: '#34d6c5', cover: '', show: ALL_ON });

    const cur = byId(st.coach || 'maya');
    const first = cur.first;
    const look = lookOf(cur);
    const full = left(cur) <= 0;
    const acc = is.mypage ? myAccent : is.coach || is.book || is.program ? look.accent : '#34d6c5';
    const watch = st.watch || { maya: true, rae: true, priya: true };
    const flipWatch = (id) => () => set({ watch: Object.assign({}, watch, { [id]: !watch[id] }) });
    const alerts = st.alerts || { priya: true };
    const booked = st.booked || {};
    const remind = st.remind || { e1: true };
    const bkd = booked[cur.id];
    const bookedLabel = (b, c) => (b.mode === 'intro' ? 'Intro booked · ' + b.time : b.mode === 'wait' ? 'On the waiting list ✓' : c.first + ' is your coach ✓');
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
      sofia: 'Plant-based eating for people who train hard.', imani: 'Pilates that makes everything else you do feel easier.', jonas: 'Kettlebells and conditioning, twenty minutes at a time.',
    };

    // The board.
    const sv = series(cur, 'score');
    const sr = span(sv);
    const fLine = plot(sv, sr[0], sr[1], 330, 72, 6);
    const f = {
      ini: inits(cur.name), name: cur.name, role: cur.role + ' · ' + cur.city,
      watch: flipWatch(cur.id), watchMark: watch[cur.id] ? '★' : '☆', watchTone: watch[cur.id] ? T : I, watchAria: (watch[cur.id] ? 'Stop watching ' : 'Watch ') + cur.name,
      price: '$' + priceOf(cur), per: 'per ' + cur.per,
      week: cur.fresh ? 'Just listed' : full ? 'Full' : cur.wk ? '▲ ' + cur.wk + ' clients this week' : 'No change this week', tone: tone(cur),
      line: fLine, area: fill(fLine, 72), score: fmt(cur.score) + ' pts', chartLabel: 'Shape Score over the last 12 weeks for ' + cur.name,
      fit: cur.fit + '% fit for you',
      spots: full ? 'Full · ' + cur.waiting + ' waiting' : left(cur) + ' spots left',
      rating: cur.rating == null ? 'New · no reviews yet' : cur.rating + '/10 · ' + fmt(cur.reviews) + ' reviews',
      hasOffer: !!cur.offer, offer: offerLine(cur),
      open: go('coach'), book: go('book', { step: 'pick' }),
      cta: bkd ? 'Booked ✓' : full ? 'Join waiting list' : 'Book free intro',
    };
    const ticker = COACHES.map((c) => ({ sym: c.first.toUpperCase(), move: move(c), tone: tone(c), bd: c.id === cur.id ? T : R, pick: () => set({ coach: c.id }) }));
    const ev = (id, who, what, tag, tn, ago, prog) => ({ ini: inits(byId(id).name), who, what, tag, tone: tn, ago, prog: !!prog, open: go('coach', { coach: id }), toProg: go('program', { coach: id }) });
    const tape = [
      ev('maya', 'Maya Okafor', 'took on a new client', 'New client', T, '2 min'),
      ev('rae', 'Rae Lindqvist', 'got a 10/10 review', 'Review', G, '14 min'),
      ev('diego', 'A client of Diego Alvarez', 'ran a 3:04 marathon', 'Client result', T, '31 min', true),
      ev('priya', 'Priya Natarajan', 'is full, 5 on the waiting list', 'Full', C, '1 h'),
      ev('maya', 'A client of Maya Okafor', 'squatted 100 kg', 'Client result', T, '2 h', true),
      ev('nadia', 'Nadia Chen', 'just listed, with a launch offer', 'Just listed', A, '3 h'),
      ev('leo', 'Leo Martins', 'opened 4 intro times', 'Intros', T, '5 h'),
    ];

    // All coaches.
    const sort = st.sort || 'fit';
    const by = {
      fit: (a, b) => b.fit - a.fit,
      trending: (a, b) => b.wk - a.wk || b.clients - a.clients,
      filling: (a, b) => left(a) - left(b),
      listed: (a, b) => (b.fresh ? 1 : 0) - (a.fresh ? 1 : 0) || b.wk - a.wk,
    };
    const sorts = [['fit', 'Best fit'], ['trending', 'Trending'], ['filling', 'Filling fast'], ['listed', 'Just listed']].map(([id, label]) => chip(label, id === sort, () => set({ sort: id })));
    const list = COACHES.slice().sort(by[sort]).map((c) => {
      const cv = series(c, 'clients');
      const cr = span(cv);
      return {
        ini: inits(c.name), name: c.name,
        sub: c.offer ? 'Launch offer · $' + c.offer.now + ' a ' + c.per + ' for the first ' + c.offer.total : c.role, subTone: c.offer ? A : G,
        spark: plot(cv, cr[0], cr[1], 56, 24, 3), stroke: c.wk ? T : G,
        fit: c.fit + '%', fitTone: c.fit >= 80 ? T : c.fit >= 60 ? I : I2,
        move: move(c), tone: tone(c), open: go('coach', { coach: c.id }),
      };
    });

    // A coach's page.
    const metric = st.metric || 'score';
    const mOpts = [['score', 'Shape Score', look.show.score], ['clients', 'Clients', look.show.clients]].filter((m) => m[2]);
    const mKey = mOpts.some((m) => m[0] === metric) ? metric : mOpts.length ? mOpts[0][0] : 'score';
    const pv = series(cur, mKey);
    const pr = span(pv);
    const pLine = plot(pv, pr[0], pr[1], 358, 120, 10);
    const pDelta = pv[11] - (pv[10] == null ? pv[11] : pv[10]);
    const times = slotsOf(cur);
    const mornings = /am$/.test(cur.next);
    const seatsOf = (c) => { const out = []; for (let i = 0; i < c.cap; i++) out.push({ bg: i < c.clients ? 'var(--seat)' : T }); return out; };
    const results = cur.fresh || !look.show.results ? [] : RES[cur.goal].map(([a, b, c]) => ({ a, b, c, toProg: go('program') }));
    const pf = {
      name: cur.name, first, ini: inits(cur.name), role: cur.role + ' · ' + cur.city, tier: cur.tier, fit: cur.fit + '% fit', why: WHY[cur.id],
      pad: look.cover ? '110px' : '16px', fresh: cur.fresh,
      watch: flipWatch(cur.id), watchMark: watch[cur.id] ? '★' : '☆', watchTone: watch[cur.id] ? T : I, watchAria: (watch[cur.id] ? 'Stop watching ' : 'Watch ') + cur.name,
      hasOffer: !!cur.offer, offer: offerLine(cur),
      stats: [
        { k: 'Price', v: '$' + priceOf(cur), sub: cur.offer ? 'then $' + cur.offer.was : 'per ' + cur.per, tone: cur.offer ? A : I },
        look.show.clients ? { k: 'Clients', v: String(cur.clients), sub: 'of ' + cur.cap + ' spots', tone: I } : null,
        { k: 'Rating', v: cur.rating == null ? 'New' : cur.rating + '/10', sub: cur.reviews ? fmt(cur.reviews) + ' reviews' : 'No reviews yet', tone: I },
        { k: 'This week', v: cur.wk ? '▲ ' + cur.wk : '—', sub: cur.wk ? 'new clients' : 'no change', tone: cur.wk ? T : I },
        look.show.reply ? { k: 'Replies in', v: cur.reply, sub: 'typically', tone: I } : null,
        look.show.stay ? { k: 'Clients stay', v: cur.stay, sub: cur.stay === '—' ? 'Too early to say' : 'on average', tone: I } : null,
      ].filter(Boolean),
      chartOn: mOpts.length > 0,
      metrics: mOpts.map(([id, label]) => chip(label, id === mKey, () => set({ metric: id }))),
      big: mKey === 'score' ? fmt(cur.score) + ' pts' : cur.clients + ' clients',
      delta: pDelta > 0 ? '▲ ' + fmt(pDelta) + ' this week' : 'No change this week', deltaTone: pDelta > 0 ? T : G,
      line: pLine, area: fill(pLine, 120), chartLabel: (mKey === 'score' ? 'Shape Score' : 'Clients') + ' over the last 12 weeks for ' + cur.name,
      spotBig: full ? 'Full' : String(left(cur)), spotTone: full ? C : left(cur) <= 4 ? A : I,
      spotLabel: full ? cur.waiting + ' on the waiting list' : 'spots left' + (look.show.clients ? ' of ' + cur.cap : ''),
      seatsOn: look.show.clients, seats: seatsOf(cur),
      slotsOn: !full, slots: times.map((t, i) => ({ label: t, pick: go('book', { slot: i, mode: 'intro', step: 'pick' }) })),
      fitBig: cur.fit + '%',
      fitRows: [
        [cur.goal === myCat, cur.goal === myCat ? 'Coaches ' + myCat + ', your goal' : 'Coaches ' + cur.goal + ', not ' + myCat],
        [true, cur.per === 'month' ? '$' + priceOf(cur) + ' a month' : '$' + cur.price + ' a session, inside your $150'],
        [!full && mornings, full ? 'No intro times while full' : mornings ? 'Free in the mornings' : 'Evenings only this week'],
        [!full, full ? 'Full right now' : left(cur) + ' spots open'],
      ].map(([ok, t]) => ({ mark: ok ? '✓' : '–', tone: ok ? T : G, t })),
      resultsOn: look.show.results, results, noResults: results.length === 0,
      toCompare: go('compare'),
      alertLabel: alerts[cur.id] ? '✓ Alert on' : full ? 'Tell me when a spot opens' : 'Tell me if spots run low', alertTone: alerts[cur.id] ? T : I,
      toggleAlert: () => set({ alerts: Object.assign({}, alerts, { [cur.id]: !alerts[cur.id] }) }),
      dockPrice: '$' + priceOf(cur), dockPer: 'per ' + cur.per + (cur.offer ? ' · launch offer' : ''),
      dockCta: bkd ? bookedLabel(bkd, cur) : full ? 'Join waiting list' : 'Book free intro',
      toBook: go('book', { step: 'pick' }),
    };
    const cov = { a: look.cover === 'a', b: look.cover === 'b', c: look.cover === 'c', n: look.cover === 'n', any: !!look.cover };
    const por = { maya: cur.id === 'maya', nadia: cur.id === 'nadia', none: cur.id !== 'maya' && cur.id !== 'nadia' };

    // Booking.
    const slotIx = Math.min(st.slot || 0, Math.max(0, times.length - 1));
    const mode = full ? 'wait' : st.mode || 'intro';
    const step = bkd ? 'done' : st.step || 'pick';
    const dMode = bkd ? bkd.mode : mode;
    const bk = {
      title: full ? 'Waiting list · ' + first : 'Book with ' + first,
      offer: !!cur.offer && step !== 'done', offerText: offerLine(cur),
      pick: step === 'pick', confirm: step === 'confirm', done: step === 'done',
      modesOn: !full,
      modes: [['intro', 'Free intro'], ['start', 'Start coaching']].map(([id, label]) => chip(label, id === mode, () => set({ mode: id }))),
      slotsOn: mode === 'intro',
      slots: times.map((t, i) => {
        const sp = t.indexOf(' ');
        const on = i === slotIx;
        return { day: t.slice(0, sp), time: t.slice(sp + 1), note: on ? 'Picked ✓' : '20 min', tone: on ? T : G, bg: on ? 'var(--wash)' : 'transparent', pick: () => set({ slot: i }) };
      }),
      lines: mode === 'wait' ? [kv('Status', 'Full'), kv('Waiting list', cur.waiting + ' people'), kv('When a spot opens', 'You hear first')]
        : mode === 'intro' ? [kv('Call', 'Free · 20 minutes'), kv('Time', times[slotIx]), kv('You pay', 'Nothing')]
        : [kv(cur.per === 'month' ? 'Monthly coaching' : '1:1 session', '$' + priceOf(cur) + ' per ' + cur.per), kv('Shape account', 'Free'), kv('Membership', 'Included while coached')],
      cta: mode === 'wait' ? 'Join the waiting list' : mode === 'intro' ? 'Continue · ' + times[slotIx] : 'Continue',
      fine: mode === 'wait' ? first + ' is not taking new clients right now. Joining the list costs nothing.'
        : mode === 'intro' ? 'A free call to see if you fit, before you pay anything.'
        : 'The price is the coach’s own, not a Shape markup. Cancel any time.',
      next: () => set({ step: 'confirm' }),
      toPick: () => set({ step: 'pick' }),
      confirmTitle: mode === 'wait' ? 'Join ' + first + '’s waiting list' : mode === 'intro' ? 'Free intro with ' + first + ', ' + times[slotIx] : 'Start coaching with ' + first,
      confirmCta: mode === 'wait' ? 'Join the list' : mode === 'intro' ? 'Confirm intro' : 'Pay $' + priceOf(cur) + ' and start',
      confirmGo: () => set({ step: 'pick', booked: Object.assign({}, booked, { [cur.id]: { mode, time: times[slotIx] || '' } }) }),
      doneTag: dMode === 'wait' ? 'On the list' : dMode === 'intro' ? 'Intro booked' : 'You are in',
      doneTitle: dMode === 'wait' ? 'You are number ' + (cur.waiting + 1) + ' on ' + first + '’s list' : dMode === 'intro' ? (bkd ? bkd.time : '') + ' with ' + first : first + ' is your coach',
      doneText: dMode === 'wait' ? 'We tell you the day a spot opens. Nothing to pay until then.'
        : dMode === 'intro' ? 'It is in your Shape calendar and ' + first + ' has your note. Nothing to pay.'
        : 'In the real app you pay by card at this step. ' + first + ' writes your first week within a day.',
      cancel: () => { const b = Object.assign({}, booked); delete b[cur.id]; set({ booked: b, step: 'pick' }); },
      cancelLabel: dMode === 'wait' ? 'Leave the list' : dMode === 'intro' ? 'Cancel the intro' : 'Undo, this is only a preview',
    };

    // A program.
    const PROGS = {
      strength: { name: 'Strength Block 3', price: 59, meta: 'Program · 2 weeks · 2 days a week', img: true, facts: [['Run by', '41 people'], ['Finished', '87%'], ['A session', '55 min'], ['Made for', 'Year 1+']],
        out: [['Day A · Lower', [['Back squat', '5 × 5'], ['Romanian deadlift', '3 × 8'], ['Split squat', '3 × 10']]], ['Day B · Upper', [['Bench press', '5 × 5'], ['Seated cable row', '4 × 8'], ['Overhead press', '3 × 8']]]] },
      endurance: { name: 'Marathon Build 16', price: 69, meta: 'Program · 16 weeks · 4 runs a week', img: false, facts: [['Run by', '96 people'], ['Finished', '81%'], ['Longest run', '34 km'], ['Made for', 'A half done']],
        out: [['Week 1', [['Easy run', '6 km'], ['Tempo run', '8 km'], ['Easy run', '6 km'], ['Long run', '18 km']]], ['Week 16', [['Easy run', '5 km'], ['Strides', '6 × 100 m'], ['Race day', '42.2 km']]]] },
      nutrition: { name: 'Two-week meal plan', price: 60, meta: 'Meal plan · 2 weeks', img: false, facts: [['Used by', '58 people'], ['Finished', '90%'], ['Cooking', '25 min a day'], ['Built to', 'Your macros']],
        out: [['A day on the plan', [['Breakfast', 'Oats, yogurt, berries'], ['Lunch', 'Rice bowl, chicken'], ['Dinner', 'Salmon, potatoes'], ['Snack', 'Fruit and nuts']]]] },
      mobility: { name: 'Desk Reset', price: 29, meta: 'Program · 4 weeks · 15 minutes a day', img: false, facts: [['Run by', '133 people'], ['Finished', '84%'], ['A session', '15 min'], ['Made for', 'Anyone']],
        out: [['A day on the plan', [['Hip flexor stretch', '2 × 60 s'], ['Thoracic rotation', '2 × 10'], ['Hamstring floss', '2 × 12'], ['Dead hang', '3 × 20 s']]]] },
    };
    const P = PROGS[cur.goal];
    const bought = st.bought || {};
    const moves = [];
    P.out.forEach(([head, rows]) => rows.forEach(([name, sets], i) => moves.push({ hasHead: i === 0, head, name, sets })));
    const pg = {
      name: P.name, meta: P.meta, img: P.img, by: 'By ' + cur.name,
      results: cur.fresh ? [] : RES[cur.goal].map(([a, b, c]) => ({ a, b, c })), noResults: cur.fresh,
      facts: P.facts.map(([k, v]) => ({ k, v })), moves,
      buy: () => set({ bought: Object.assign({}, bought, { [cur.id]: !bought[cur.id] }) }),
      buyLabel: bought[cur.id] ? '✓ It is in your Train tab' : 'Buy the program · $' + P.price,
      toCoach: go('coach'), coachLabel: 'Or have ' + first + ' coach you',
    };

    // Compare. The first coach is the one you were looking at.
    const cb = byId(st.cmpB && st.cmpB !== cur.id ? st.cmpB : cur.id === 'leo' ? 'maya' : 'leo');
    const cm = st.cmetric || 'score';
    const ca = series(cur, cm), cbv = series(cb, cm);
    const cg = span(ca.concat(cbv));
    const unit = cm === 'score' ? ' pts' : ' clients';
    const better = (x, y, higher) => (x == null || y == null || x === y ? [false, false] : (x > y) === higher ? [true, false] : [false, true]);
    const crow = (k, at, bt, x, y, higher) => { const m = better(x, y, higher); return { k, a: at + (m[0] ? ' ✓' : ''), b: bt + (m[1] ? ' ✓' : ''), aTone: m[0] ? T : I, bTone: m[1] ? T : I }; };
    const samePer = cur.per === cb.per;
    const short = [cur, cb].filter((c) => c.weeks < 12)[0];
    const cp = {
      pickA: COACHES.map((c) => chip(c.first, c.id === cur.id, () => set({ coach: c.id, cmpB: c.id === cb.id ? cur.id : cb.id }))),
      pickB: COACHES.map((c) => chip(c.first, c.id === cb.id, () => set(c.id === cur.id ? { coach: cb.id, cmpB: c.id } : { cmpB: c.id }))),
      metrics: [['score', 'Shape Score'], ['clients', 'Clients']].map(([id, label]) => chip(label, id === cm, () => set({ cmetric: id }))),
      a: { name: cur.name, first: cur.first, val: fmt(ca[11]) + unit }, b: { name: cb.name, first: cb.first, val: fmt(cbv[11]) + unit },
      lineA: plot(ca, cg[0], cg[1], 330, 150, 10), lineB: plot(cbv, cg[0], cg[1], 330, 150, 10),
      chartLabel: (cm === 'score' ? 'Shape Score' : 'Clients') + ' over the last 12 weeks for ' + cur.name + ' and ' + cb.name,
      hasShort: !!short, shortNote: short ? short.first + ' listed ' + short.weeks + ' weeks ago, so that line is short.' : '',
      rows: [
        crow('Fit for you', cur.fit + '%', cb.fit + '%', cur.fit, cb.fit, true),
        crow('Price', '$' + priceOf(cur) + '/' + cur.per, '$' + priceOf(cb) + '/' + cb.per, samePer ? priceOf(cur) : null, samePer ? priceOf(cb) : null, false),
        crow('Clients', cur.clients + ' of ' + cur.cap, cb.clients + ' of ' + cb.cap),
        crow('New this week', cur.wk ? '▲ ' + cur.wk : '—', cb.wk ? '▲ ' + cb.wk : '—', cur.wk, cb.wk, true),
        crow('Spots left', left(cur) <= 0 ? 'Full' : String(left(cur)), left(cb) <= 0 ? 'Full' : String(left(cb)), left(cur), left(cb), true),
        crow('Rating', cur.rating == null ? 'New' : cur.rating + '/10', cb.rating == null ? 'New' : cb.rating + '/10', cur.rating, cb.rating, true),
        crow('Replies in', cur.reply, cb.reply, cur.replyH, cb.replyH, false),
        crow('Clients stay', cur.stay, cb.stay, cur.stayM, cb.stayM, true),
        crow('Shape Score', fmt(cur.score), fmt(cb.score), cur.score, cb.score, true),
      ],
      openA: go('coach'), openB: go('coach', { coach: cb.id, cmpB: cur.id }),
    };

    // Calendar.
    const calf = st.calf || 'all';
    const shown = EVENTS.filter((e) => calf === 'all' || (calf === 'watch' ? watch[e.coach] : e.type === calf));
    let lastDay = 0;
    const cal = {
      filters: [['all', 'Everything'], ['live', 'Live sessions'], ['launch', 'Launches'], ['challenge', 'Challenges'], ['watch', 'Coaches you watch']].map(([id, label]) => chip(label, id === calf, () => set({ calf: id }))),
      events: shown.map((e) => {
        const hasHead = e.day !== lastDay;
        lastDay = e.day;
        const on = !!remind[e.id];
        return {
          hasHead, head: e.dow + ' ' + e.day + ' Dec' + (e.day === 5 ? ' · tomorrow' : ''),
          kind: KIND[e.type][0], tone: KIND[e.type][1], time: e.time, title: e.title, coach: byId(e.coach).name, note: e.note,
          open: go('coach', { coach: e.coach }),
          remLabel: on ? '✓ Set' : 'Remind me', remTone: on ? T : I, remBd: on ? T : R, remAria: (on ? 'Remove the reminder for ' : 'Remind me about ') + e.title,
          remind: () => set({ remind: Object.assign({}, remind, { [e.id]: !on }) }),
        };
      }),
      none: shown.length === 0,
    };

    // Watching.
    // The leaderboard.
    const lbPeriod = st.lbPeriod || 'week', lbOnly = !!st.lbOnly;
    const lbRow = (x) => {
      const c = x.c, mv = x.mv, on = !!watch[c.id];
      return {
        rank: x.rank, rankTone: x.rank <= 3 ? MEDAL[x.rank - 1] : I2, ini: inits(c.name), name: c.name, first: c.first, sub: c.tier + ' · ' + c.clients + ' clients',
        val: showVal(x.v, lbPeriod, 'score'), mv: c.fresh ? 'New' : mv > 0 ? '▲ ' + mv : mv < 0 ? '▼ ' + -mv : '—', mvTone: c.fresh ? A : mv > 0 ? T : mv < 0 ? C : G,
        open: go('coach', { coach: c.id }), star: on ? '★' : '☆', watchTone: on ? T : I2, watchAria: (on ? 'Stop watching ' : 'Watch ') + c.name, watch: flipWatch(c.id),
      };
    };
    const lbRanked = board(lbPeriod, 'score', 'all');
    const lbRows = lbRanked.filter((x) => !lbOnly || watch[x.c.id]).map(lbRow);
    const lb = {
      periods: [['week', '7 days'], ['month', 'Month'], ['all', 'All time']].map(([id, label]) => chip(label, id === lbPeriod, () => set({ lbPeriod: id }))),
      flipOnly: () => set({ lbOnly: !lbOnly }), onlyOn: lbOnly ? 'true' : 'false', onlyBd: lbOnly ? T : R, onlyInk: lbOnly ? T : I2,
      podium: lbRanked.slice(0, 3).map(lbRow), rows: lbRows, none: lbRows.length === 0,
      head: lbPeriod === 'all' ? 'Shape Score, all time' : 'Points gained, ' + (lbPeriod === 'week' ? 'last 7 days' : 'this month'),
      count: lbRows.length + ' of 43',
    };

    // Challenges.
    const chCat = st.chCat || 'all';
    const joined = st.joined || {};
    const chCard = (ch) => {
      const co = byId(ch.coach), on = !!joined[ch.id];
      return {
        title: ch.title, coach: co.name, len: ch.len, what: ch.what, target: fmt(ch.target) + ' ' + ch.unit,
        live: ch.live ? fmt(ch.live) + ' · ' + pct(ch) + '%' : 'Not started', liveTone: ch.live ? T : G, barW: pct(ch) + '%',
        people: fmt(ch.joined + (on ? 1 : 0)) + ' joined', clock: ch.clock + ' ' + ch.time, clockTone: ch.soon ? A : I2,
        joinLabel: on ? '✓ You’re in' : 'Join · free', joinBg: on ? T : 'var(--wash)', joinInk: on ? '#04211e' : T,
        joinShort: on ? '✓ In' : 'Join', joinBd: on ? T : R, joinTone: on ? T : I,
        join: () => set({ joined: Object.assign({}, joined, { [ch.id]: !on }) }), open: go('coach', { coach: ch.coach }),
      };
    };
    const chList = CHALLENGES.filter((ch) => chCat === 'all' || ch.cat === chCat);
    const chl = {
      tabs: CATS.map(([id, label]) => chip(label, id === chCat, () => set({ chCat: id }))),
      f: chCard(chList[0]), rows: chList.slice(1).map(chCard),
      head: chList.length > 1 ? 'More challenges' : 'The only one in this group right now',
    };

    const watched = RANKED.filter((c) => watch[c.id]);
    const notes = [].concat(
      COACHES.filter((c) => booked[c.id]).map((c) => ({ title: c.name, sub: bookedLabel(booked[c.id], c), tag: 'Booked', tone: T })),
      COACHES.filter((c) => alerts[c.id]).map((c) => ({ title: c.name, sub: left(c) <= 0 ? 'Tell me when a spot opens' : 'Tell me if spots run low', tag: 'Alert on', tone: T })),
      EVENTS.filter((e) => remind[e.id]).map((e) => ({ title: e.title, sub: e.dow + ' ' + e.day + ' Dec, ' + e.time + ' · ' + byId(e.coach).name, tag: 'Reminder', tone: A })),
      CHALLENGES.filter((ch) => joined[ch.id]).map((ch) => ({ title: ch.title, sub: ch.clock + ' ' + ch.time + ' · ' + byId(ch.coach).name, tag: 'Joined', tone: T }))
    );
    const wt = {
      coaches: watched.map((c) => ({
        name: c.name, sub: left(c) <= 0 ? 'Full · waiting list open' : left(c) + ' spots left · next intro ' + c.next,
        move: move(c), tone: tone(c), open: go('coach', { coach: c.id }), drop: flipWatch(c.id), dropAria: 'Stop watching ' + c.name,
      })),
      noCoaches: watched.length === 0, notes, noNotes: notes.length === 0,
    };

    // The coach's Today.
    const me = byId('maya');
    const dm = st.dmetric || 'earn';
    const earn = [];
    { const r = rng(seed('maya-earn')); let v = 1710; for (let i = 11; i >= 0; i--) { earn[i] = Math.round(v); v = Math.max(600, v - 30 - r() * 80); } }
    const dv = dm === 'earn' ? earn : series(me, dm);
    const dr = span(dv);
    const dLine = plot(dv, dr[0], dr[1], 330, 96, 6);
    const dDelta = dv[11] - dv[10];
    const ds = {
      tiles: [
        { k: 'Page views', v: '412', sub: '▲ 18% on last week', tone: T },
        { k: 'Watching you', v: '37', sub: '▲ 5 this week', tone: T },
        { k: 'Intros booked', v: '6', sub: '2 to confirm', tone: A },
        { k: 'New clients', v: '3', sub: 'from 6 intros', tone: T },
      ],
      metrics: [['earn', 'Earnings'], ['clients', 'Clients'], ['score', 'Shape Score']].map(([id, label]) => chip(label, id === dm, () => set({ dmetric: id }))),
      big: dm === 'earn' ? '$' + fmt(dv[11]) : dm === 'clients' ? me.clients + ' clients' : fmt(me.score) + ' pts',
      delta: dDelta > 0 ? '▲ ' + (dm === 'earn' ? '$' : '') + fmt(dDelta) + ' on last week' : 'No change on last week', deltaTone: dDelta > 0 ? T : G,
      line: dLine, area: fill(dLine, 96),
      chartLabel: (dm === 'earn' ? 'Earnings' : dm === 'clients' ? 'Clients' : 'Shape Score') + ' over the last 12 weeks',
      note: dm === 'earn' ? 'What you earned each week, after Shape’s fee.' : dm === 'clients' ? 'The clients you coach, week by week.' : 'The same line members see on your page.',
      ladder: fmt(5000 - me.score) + ' pts to Master', ladderW: Math.round(((me.score - 2000) / 3000) * 100) + '%',
      todo: [
        { t: 'Confirm 2 intro requests', s: 'Sat 9:00 am and Mon 7:30 am', tag: 'Intros' },
        { t: 'Write notes for 3 sessions', s: 'Members see how fast you reply', tag: 'Clients' },
        { t: 'Open more intro times', s: '1 left this week', tag: 'Your page' },
      ],
      spots: String(left(me)), spotsLabel: 'spots open of ' + me.cap, seats: seatsOf(me),
      asMember: go('coach', { coach: 'maya' }),
    };

    // Make it yours.
    const touch = (o) => set(Object.assign({ saved: false }, o));
    const saved = !!st.saved;
    const sel = (on) => (on ? 'var(--acc)' : R);
    const my = {
      cov: { a: myCover === 'a', b: myCover === 'b', c: myCover === 'c', any: !!myCover }, pad: myCover ? '70px' : '14px',
      chips: ['✓ Verified', 'Elite'].concat(myShow.clients ? ['38 clients'] : [], myShow.score ? ['2,480 pts'] : [], myShow.reply ? ['Replies in ~2 h'] : [], myShow.stay ? ['Clients stay 7 mo'] : []).map((t) => ({ t })),
      set: { a: () => touch({ cover: 'a' }), b: () => touch({ cover: 'b' }), c: () => touch({ cover: 'c' }), none: () => touch({ cover: '' }) },
      bd: { a: sel(myCover === 'a'), b: sel(myCover === 'b'), c: sel(myCover === 'c'), none: sel(!myCover) },
      swatches: [['#e07a5f', 'Clay'], ['#34d6c5', 'Teal'], ['#d8b25a', 'Gold'], ['#8fb8ff', 'Sky']].map(([hex, name]) => ({ hex, name, bd: hex === myAccent ? I : 'transparent', pick: () => touch({ accent: hex }) })),
      toggles: [['clients', 'Client count', 'How many you coach, and the seat map'], ['score', 'Shape Score chart', 'Your line over 12 weeks'], ['results', 'Client results', 'What your clients did, never their names'], ['reply', 'Reply time', 'How fast you usually answer'], ['stay', 'How long clients stay', 'Your average, in months']].map(([id, label, sub]) => {
        const on = myShow[id];
        return { label, sub, on: on ? 'true' : 'false', track: on ? 'var(--acc)' : 'var(--seat)', x: on ? '21px' : '3px', knob: on ? '#04211e' : I2, flip: () => touch({ show: Object.assign({}, myShow, { [id]: !on }) }) };
      }),
      save: () => set({ saved: true }), saveLabel: saved ? '✓ Saved' : 'Save', saveTone: saved ? T : I, saveBd: saved ? T : R,
      preview: go('coach', { coach: 'maya' }),
    };

/*LOGIC2*/
/*LOGIC3*/
    return { acc, is, nav, back, canBack: hist.length > 0, watchN: watched.length, f, ticker, tape, sorts, list, pf, cov, por, bk, pg, cp, cal, wt, ds, my, lb, chl, /*RETURN2*/, /*RETURN3*/ };`;

// One phone file, opening on `start`.
export const app = (start, name) => {
  if (!SCREENS.includes(start)) throw new Error('no screen ' + start);
  const root = `<div class="ph" style="--acc: {{acc}}; width: 390px; height: 844px; overflow: hidden; background: var(--bg); color: var(--ink); font-family: 'Saira', system-ui, sans-serif; font-size: 14px">
${SCREENS.map((k) => `<sc-if value="{{is.${k}}}" hint-placeholder-val="{{ ${k === start} }}">
<div class="scr">
${MARKUP[k]}
</div>
</sc-if>`).join('\n')}
</div>`;
  const logic = LOGIC.replace(`/*S*/'board'`, () => `/*S*/'${start}'`).replace('/*SCREENS*/', () => JSON.stringify(SCREENS)).replace('/*PRE2*/', () => PRE2).replace('/*LOGIC2*/', () => LOGIC2).replace('/*RETURN2*/', () => RETURN2).replace('/*LOGIC3*/', () => LOGIC3).replace('/*RETURN3*/', () => RETURN3);
  return page({ title: name, css: PHONE_CSS + CSS2, root, props: { $preview: { width: 390, height: 844 } }, logic });
};
