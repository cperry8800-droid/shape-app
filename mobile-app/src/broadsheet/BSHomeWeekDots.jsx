import React from 'react';
import { useBSHomeWeek } from './BSHomeSections.jsx';

// ── THIS WEEK, A DOT A DAY ──────────────────────────────────────────────────────────────────────
// Owner, 2026-12-14: "simplify shape home page more ... need a strava for the gym". The week on Home is
// one row: a dot a day for training (filled where the member trained, ringed for today and for a
// session still to come, faint for a rest day or a miss) and the count beside it. It reads the same
// week Home's five bars a day did (useBSHomeWeek, services/homeWeek.mjs); the bars are on the
// calendar, which a tap opens. Window globals are read at call time and the module never imports
// back into the client module (the BSIntegrationsPage / BSLeaderboard pattern).

function useShapeTr() {
  const [, force] = React.useState(0);
  React.useEffect(() => {
    const unsub = window.ShapeLocale?.subscribe?.(() => force((n) => n + 1));
    return typeof unsub === 'function' ? unsub : undefined;
  }, []);
  return (key, opts) => {
    const v = window.ShapeI18n?.t?.(key, opts);
    return (v == null || v === key) ? (opts?.defaultValue ?? key) : v;
  };
}

// The count beside the dots: sessions done this week over the plan's, or null where either is unread.
export function bsHomeDotsCount(sessions, planned) {
  if (!Array.isArray(sessions) || sessions.some((s) => s == null)) return null;
  const done = sessions.filter((s) => s === 'hit').length;
  const total = typeof planned === 'number' && planned > 0 ? Math.max(planned, done) : null;
  return { done, total };
}

export function BSHomeWeekDots({ onOpen, ...reads }) {
  const w = useBSHomeWeek(reads);
  return <BSHomeWeekDotsView grid={(w && w.grid) || null} planned={reads.sessionsPlanned ?? null} onOpen={onOpen} />;
}

export function BSHomeWeekDotsView({ grid, planned = null, onOpen, locale }) {
  const t = window.useBS();
  const tr = useShapeTr();
  if (!grid || !Array.isArray(grid.week) || grid.week.length !== 7) return null;
  const teal = t.isLight ? '#0a8f87' : '#34d6c5';
  const sessions = grid.sessions || [];
  const count = bsHomeDotsCount(sessions, planned);
  const word = {
    hit: tr('home:week.keyHit', { defaultValue: 'hit' }),
    miss: tr('home:week.keyMissed', { defaultValue: 'missed' }),
    ahead: tr('home:week.keyAhead', { defaultValue: 'to come' }),
    rest: tr('home:week.keyRest', { defaultValue: 'rest day' }),
  };
  const dayOf = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const name = (iso, weekday) => { try { return dayOf(iso).toLocaleDateString(locale, { weekday }); } catch (e) { return ''; } };
  const label = tr('home:section.thisWeek', { defaultValue: 'This week' });
  return (
    <button type="button" data-bs-home-dots="" onClick={onOpen} aria-label={label}
      style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', boxSizing: 'border-box', minHeight: 56, margin: 0, padding: `8px ${t.padX}px`, border: 0, background: 'transparent', color: t.INK, cursor: 'pointer', textAlign: 'start', font: 'inherit' }}>
      <span style={{ display: 'flex', gap: 6, flex: 'none' }}>
        {grid.week.map((iso, i) => {
          const s = sessions[i] || null;
          const today = i === grid.today;
          const hit = s === 'hit';
          const live = hit || today || s === 'ahead';
          return (
            <span key={iso} data-dot={s || 'unknown'} title={`${name(iso, 'long')}${s && word[s] ? ` · ${word[s]}` : ''}`}
              style={{ display: 'grid', placeItems: 'center', width: 28, height: 28, borderRadius: '50%', boxSizing: 'border-box', border: `${today ? 2 : 1}px solid ${live ? teal : t.RULE}`, background: hit ? teal : 'transparent', color: hit ? t.PAPER : live ? teal : t.INK50, fontSize: 11, fontWeight: 600, lineHeight: 1 }}>
              {name(iso, 'narrow')}
            </span>
          );
        })}
      </span>
      <span style={{ marginInlineStart: 'auto', minWidth: 0, textAlign: 'end', lineHeight: 1.25 }}>
        <span style={{ display: 'block', fontSize: 12, color: t.INK50 }}>{label}</span>
        {count ? <span data-bs-home-dots-count="" style={{ display: 'block', fontSize: 15, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{count.total ? `${count.done} / ${count.total}` : String(count.done)}</span> : null}
      </span>
    </button>
  );
}

// ── THE DOORS, ONE LINE ─────────────────────────────────────────────────────────────────────────
// What left Home with its plates keeps a door here, as words on one line that wraps: Progress, Shape
// Score, the goal and the Shape Steps page (whose only door was This week's line). Each is a 44px
// target; `tour` keeps the onboarding tour's anchors on the two it points at.
export function BSHomeDoors({ doors = [] }) {
  const t = window.useBS();
  const teal = t.isLight ? '#0a8f87' : '#34d6c5';
  const shown = doors.filter((d) => d && typeof d.onOpen === 'function');
  if (!shown.length) return null;
  return (
    <div data-bs-home-doors="" style={{ display: 'flex', flexWrap: 'wrap', columnGap: 4, padding: `0 ${Math.max(0, t.padX - 8)}px` }}>
      {shown.map((d) => (
        <button key={d.key} type="button" {...(d.tour ? { 'data-tour': d.tour } : {})} onClick={d.onOpen}
          style={{ minHeight: 44, minWidth: 44, padding: '0 8px', border: 0, background: 'transparent', color: teal, cursor: 'pointer', font: 'inherit', fontSize: 13.5, fontWeight: 600 }}>
          {d.label}
        </button>
      ))}
    </div>
  );
}
