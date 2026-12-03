// Club Shape is off the website and the app (owner, 2026-12-03: "remove club shape from website and
// app"). It was the virtual venue: a section of the website's Radio page and a screen of the app's
// Radio tab, each with a door, the rooms and grounds as pictures, a tour, and the live 3D room
// (Nora's booth) under "Look around in 3D"; and it was named in Shape Sets' copy as where the series
// was broadcast from.
//
// What this holds: neither surface shows it, opens it, names it or loads anything of it, and Shape
// Sets still stands on both without the venue's name.
//
// ⚠ THE BOOTH'S MODULES ARE STILL IN public/newdesign/booth/, MOUNTED BY NOTHING. Their own tests
// (booth-*.test.mjs, nora-booth-*.test.mjs, club-shape-model.test.mjs) keep holding them. Bringing
// Club Shape back means the two mounts, the views module, the pictures and their tests out of git
// history, and this file gone.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { stripComments } from './helpers/strip-comments.mjs';
import { ACTIVE_LOCALES } from '../mobile-app/src/i18n/locales.mjs';

const read = (f) => readFileSync(f, 'utf8');
const APP = stripComments(read('mobile-app/src/broadsheet/iosAppBroadsheetRadio.jsx'));
const WEB = stripComments(read('public/newdesign/radio.jsx'));
const INSTRUMENT = stripComments(read('public/newdesign/radioInstrument.jsx'));
const HTML = read('public/newdesign/Radio.html');

test('the screen, its views module and its pictures are gone', () => {
  for (const gone of ['mobile-app/src/broadsheet/BSClubShape.jsx', 'public/newdesign/booth/clubViews.mjs', 'public/club']) {
    assert.ok(!existsSync(gone), `${gone} is back`);
  }
});

test('the app\'s Radio tab has no way into Club Shape and mounts no booth', () => {
  assert.doesNotMatch(APP, /BSClubShape|bsClubBase|clubViewUrl|showClub|bsClubWanted|data-radio-club-door/);
  assert.doesNotMatch(APP, /BSNoraBooth|bsBoothKeeper|createBoothKeeper|toggleNora|bsNoraWanted/);
  assert.doesNotMatch(APP, /newdesign\/booth\//, 'the app imports a booth module again');
  assert.doesNotMatch(APP, /radio:club\.|radio:booth\.|radio:strip\.club/);
  assert.doesNotMatch(APP, /Club Shape/, 'the app\'s Radio tab names the club');
});

test('the website\'s Radio page has no Club Shape section, no live room and none of their scripts', () => {
  assert.doesNotMatch(WEB, /RadioClub|RadioNora|ShapeClubViews|ShapeBoothState|ShapeBoothKeeper|noraBooth\.mjs|rd-club-|rd-booth|id="club"/);
  assert.doesNotMatch(WEB, /Club Shape/, 'the Radio page names the club');
  assert.doesNotMatch(INSTRUMENT, /#club|Club Shape/, 'the player\'s strip links to the club');
  assert.doesNotMatch(HTML, /clubViews\.mjs|ShapeClubViews|ShapeBoothState|ShapeBoothKeeper|newdesign\/booth\/|<script type="importmap">/);
  // The page is the player, Shape Sets and the membership pitch.
  const page = WEB.slice(WEB.indexOf('function RadioPage()'));
  const order = ['<RadioInstrument />', '<RadioSets />', '<RadioJoin />'].map((s) => { const i = page.indexOf(s); assert.ok(i > 0, `${s} is gone from the Radio page`); return i; });
  assert.deepEqual(order, order.slice().sort((a, b) => a - b));
});

test('Shape Sets stands on both surfaces without the venue\'s name', () => {
  // Website: its own section, the #sets anchor the player's strip links to, and copy that says only
  // what is true of it.
  const sets = WEB.slice(WEB.indexOf('function RdWhatsOn()'), WEB.indexOf('function RadioSets()'));
  assert.match(sets, /<div id="sets"/);
  assert.match(sets, /On Shape Radio/);
  assert.match(sets, /A virtual concert series\. DJs and live acts, streamed through Shape Radio\./);
  assert.match(sets, /<RdSetsComingUp \/>/);
  assert.match(INSTRUMENT, /\[\["Live", null\], \["Shape Sets", "#sets"\]\]/);
  // App: the row on the Radio screen and the page it opens.
  assert.match(APP, /<DarkSection title="Shape Sets" meta="Shape Radio" /);
  assert.match(APP, /r\.sets && r\.sets\.real \? `\$\{tr\('radio:sets\.liveFrom', \{ defaultValue: 'Live from' \}\)\} Shape Radio` : 'Shape Radio'/);
  assert.match(APP, /tr\('radio:sets\.intro', \{ defaultValue: 'A virtual concert series\. DJs and live acts, streamed through Shape Radio\.' \}\)/);
  assert.doesNotMatch(APP, /radio:sets\.introA|radio:sets\.introB/);
});

test('no language\'s Radio catalog keeps a Club Shape or booth string, and each has the new Shape Sets line', () => {
  assert.equal(ACTIVE_LOCALES.length, 13);
  const en = JSON.parse(read('mobile-app/src/i18n/catalogs/en/radio.json'));
  for (const loc of ACTIVE_LOCALES) {
    const cat = JSON.parse(read(`mobile-app/src/i18n/catalogs/${loc}/radio.json`));
    const stale = Object.keys(cat).filter((k) => /^club\.|^booth\.|^strip\.club$|^sets\.intro[AB]$/.test(k));
    assert.deepEqual(stale, [], `${loc}: strings nothing reads`);
    assert.ok(Object.values(cat).every((v) => !/Club Shape/.test(String(v))), `${loc}: a string names the club`);
    assert.ok(typeof cat['sets.intro'] === 'string' && cat['sets.intro'].includes('Shape Radio'), `${loc}: sets.intro`);
    assert.deepEqual(Object.keys(cat).sort(), Object.keys(en).sort(), `${loc}: not the same keys as English`);
  }
});
