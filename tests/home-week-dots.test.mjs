// tests/home-week-dots.test.mjs
//
// HOME IS THE FEED (owner, 2026-12-14: "simplify shape home page more and overall app to be less busy.
// Need a strava for the gym"). The week on Home is one row, a dot a day for training with its count
// (BSHomeWeekDots.jsx), reading the same week the five bars a day did (services/homeWeek.mjs); what left
// Home with its plates keeps a door on one line (BSHomeDoors). Home's order, and the Wall under it, are
// tests/home-care.test.mjs's and tests/focus-layout.test.mjs's.
import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { drive, textOf, SHIM, ROOT } from './helpers/broadsheet-mount.mjs';
import { loadRealModule } from './helpers/load-real-module.mjs';
import { IntlMessageFormat } from 'intl-messageformat';
import * as W from '../mobile-app/src/services/homeWeek.mjs';

globalThis.ShapeI18n = { t: (key, opts = {}) => new IntlMessageFormat(String(opts.defaultValue ?? key), 'en').format(opts) };

const REG = { registry: new Map([['react', { ...SHIM, useContext: (c) => c._currentValue }], ['react-dom', { createPortal: (n) => n }]]) };
const M = await loadRealModule(join(ROOT, 'mobile-app/src/broadsheet/BSHomeWeekDots.jsx'), REG);

// A week read on its Friday: trained Monday and Wednesday, sessions planned Mon, Wed, Fri and Sat.
const GRID = W.bsHwWeekGrid({ todayIso: '2026-12-04', read: true, trainedDays: ['2026-11-30', '2026-12-02'], plannedDays: [true, false, true, false, true, true, false], planRead: true });
const dots = (d) => d.nodes().filter((n) => n.props && n.props['data-dot'] !== undefined);

test('the count: sessions done over the plan, never more planned than done, and nothing where the week is unread', () => {
  assert.deepEqual(GRID.sessions, ['hit', 'rest', 'hit', 'rest', 'ahead', 'ahead', 'ahead']);
  assert.deepEqual(M.bsHomeDotsCount(GRID.sessions, 4), { done: 2, total: 4 });
  assert.deepEqual(M.bsHomeDotsCount(['hit', 'hit', 'hit', 'rest', 'rest', 'rest', 'rest'], 2), { done: 3, total: 3 }, 'an extra session does not read 3 / 2');
  assert.deepEqual(M.bsHomeDotsCount(GRID.sessions, null), { done: 2, total: null }, 'no plan read: the count alone');
  assert.deepEqual(M.bsHomeDotsCount(GRID.sessions, 0), { done: 2, total: null });
  assert.equal(M.bsHomeDotsCount([null, null, null, null, 'ahead', 'ahead', 'ahead'], 4), null, 'an unread day is not a zero');
  assert.equal(M.bsHomeDotsCount(null, 4), null);
});

test('the row: seven dots, the days trained filled, today ringed, and the count beside them', () => {
  let opened = 0;
  const d = drive(M.BSHomeWeekDotsView, { grid: GRID, planned: 4, onOpen: () => { opened += 1; }, locale: 'en-US' });
  const row = d.nodes()[0];
  assert.equal(row.type, 'button');
  assert.ok(row.props.style.minHeight >= 44, 'a 44px target');
  assert.equal(row.props['aria-label'], 'This week');
  const seven = dots(d);
  assert.deepEqual(seven.map((n) => n.props['data-dot']), ['hit', 'rest', 'hit', 'rest', 'ahead', 'ahead', 'ahead']);
  assert.deepEqual(seven.map((n) => textOf(n)), ['M', 'T', 'W', 'T', 'F', 'S', 'S']);
  const filled = seven.filter((n) => n.props.style.background !== 'transparent');
  assert.equal(filled.length, 2, 'only a day trained is filled');
  assert.match(seven[4].props.style.border, /^2px solid /, 'today has the heavier ring');
  assert.match(seven[1].props.style.border, /^1px solid /);
  assert.match(seven[0].props.title, /^Monday · hit$/);
  assert.match(seven[1].props.title, /^Tuesday · rest day$/);
  const count = d.nodes().find((n) => n.props && n.props['data-bs-home-dots-count'] !== undefined);
  assert.equal(textOf(count), '2 / 4');
  row.props.onClick();
  assert.equal(opened, 1, 'the row opens the calendar');
});

test('the row draws nothing before the week is read, and no count where training is unread', () => {
  assert.equal(drive(M.BSHomeWeekDotsView, { grid: null, planned: 4, onOpen() {} }).nodes().length, 0);
  const unread = W.bsHwWeekGrid({ todayIso: '2026-12-04', read: false, trainedDays: null, plannedDays: null, planRead: false });
  const d = drive(M.BSHomeWeekDotsView, { grid: unread, planned: null, onOpen() {}, locale: 'en-US' });
  assert.equal(dots(d).length, 7);
  assert.equal(d.nodes().find((n) => n.props && n.props['data-bs-home-dots-count'] !== undefined), undefined, 'a count over an unread week');
  assert.ok(dots(d).every((n) => n.props.style.background === 'transparent'), 'an unread day drawn as trained');
});

test('the doors: one line, each a 44px target, the tour anchors kept, and a door with nothing to open left out', () => {
  const opened = [];
  const d = drive(M.BSHomeDoors, { doors: [
    { key: 'progress', tour: 'hero-progress', label: 'Progress', onOpen: () => opened.push('progress') },
    { key: 'score', label: 'Shape Score', onOpen: () => opened.push('score') },
    { key: 'goal', tour: 'hero-goal', label: 'Goal', onOpen: () => opened.push('goal') },
    { key: 'steps', label: 'Steps', onOpen: () => opened.push('steps') },
    { key: 'dead', label: 'Nothing' },
  ] });
  const buttons = d.nodes().filter((n) => n.type === 'button');
  assert.deepEqual(buttons.map((b) => textOf(b)), ['Progress', 'Shape Score', 'Goal', 'Steps']);
  assert.ok(buttons.every((b) => b.props.style.minHeight >= 44 && b.props.style.minWidth >= 44));
  assert.deepEqual(buttons.map((b) => b.props['data-tour'] || null), ['hero-progress', null, 'hero-goal', null]);
  for (const b of buttons) b.props.onClick();
  assert.deepEqual(opened, ['progress', 'score', 'goal', 'steps']);
  assert.equal(drive(M.BSHomeDoors, { doors: [] }).nodes().length, 0, 'no doors: no line');
});
