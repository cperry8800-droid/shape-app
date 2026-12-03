// Nora's booth had two mounts: the app's Radio screen (iosAppBroadsheetRadio.jsx) and the website's
// Radio page (radio.jsx), both on public/newdesign/booth/noraBooth.mjs, and this file pinned the rules
// the review's Phase 1 asked of each. The mounts went with Club Shape (owner, 2026-12-03: "remove club
// shape from website and app"; tests/club-shape-off-the-pages.test.mjs holds that), so what is left
// here is the one rule that was the booth's own. A page that mounts the booth again needs the ten
// mount tests back with it (git history).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { stripComments } from './helpers/strip-comments.mjs';

const HOST = readFileSync('public/newdesign/booth/noraBooth.mjs', 'utf8');

// ── the room never reads a negative bar ──────────────────────────────────────
test('a look chosen by the bar is never indexed below zero', () => {
  // The bar clock reads just below zero for the first tenth of a second of a set, and `%` keeps the
  // sign: `[white, white, accent][-1]` threw "reading 'r'" in Chromium. Every bar-chosen index in
  // the room goes through a positive modulo, and the host never hands the room a negative bar.
  for (const f of ['club.mjs', 'arenaStage.mjs']) {
    const src = stripComments(readFileSync(`public/newdesign/booth/${f}`, 'utf8'));
    const raw = [...src.matchAll(/Math\.floor\([^()]*\.bar\s*\/\s*8\)[^;\n]*?%\s*(?:3|palette\.length)/g)]
      .filter((m) => !/posMod\(|\+ 3\) % 3/.test(src.slice(m.index - 40, m.index + m[0].length + 10)));
    assert.deepEqual(raw.map((m) => m[0]), [], `${f} indexes a look with a signed modulo of the bar`);
  }
  const club = stripComments(readFileSync('public/newdesign/booth/club.mjs', 'utf8'));
  assert.equal((club.match(/posMod\(Math\.floor\(state\.bar \/ 8\)/g) || []).length, 3, 'club.mjs has fewer guarded look indexes than it had');
  assert.match(HOST, /const roomBar = Math\.max\(0, bar\);/);
  assert.match(HOST, /bar: Math\.floor\(roomBar\)/);
  assert.ok(existsSync('public/newdesign/booth/club.mjs'));
});
