// ONE MODULE, TWO DEPENDENCY PAIRS — AND THEY HAD SILENTLY STOPPED MATCHING.
//
// WHY THIS FILE EXISTS: on 2026-09-16 the owner said "the nora preview is not
// working". Driven in Chromium against the page's own pinned versions, the booth
// answered "The booth could not start on this device" on every open, with WebGL
// present and healthy. The thrown error — swallowed by RadioNora's catch, so it
// reached no console and no log — was:
//
//     TypeError: VRMUtils.combineSkeletons is not a function
//         at NoraStage.load (noraStage.mjs:53)
//
// public/newdesign/noraStage.mjs is compiled against TWO dependency pairs: Vite
// bundles it for the app against mobile-app/node_modules, and the import map in
// public/newdesign/Radio.html resolves it for the web off esm.sh. A bump moved the
// app to three 0.185.1 / three-vrm 3.5.5 and left the map on 0.169.0 / 3.1.6.
// `combineSkeletons` was added to three-vrm after 3.1.6 — measured: 0 occurrences
// in 3.1.6's bundle, 5 in 3.5.5's — so the call existed on the phone and not on the
// web. The app was fine throughout, which is exactly why nobody saw it.
//
// ⚠ AND A COMMENT IS WHAT HID IT. mobile-app/vite.config.ts asserted these were the
// "same versions as the web import-map — three@0.169.0 + @pixiv/three-vrm@3.1.6"
// while package.json said otherwise. Anyone who read it would believe the two were
// in sync. That comment is corrected; this file is what actually enforces it.
//
// The two assertions below chain into the claim that matters. On its own, checking
// the installed copy only proves the APP is safe — it is mobile's node_modules. It
// is version PARITY that carries the result across to the web:
//   (a) every VRMUtils member the booth (noraBooth.mjs) calls exists in the INSTALLED three-vrm
//   (b) the web import map pins the SAME versions the app installs
//   ⟹ every member exists on the web too.
// Drop either half and the web side is unproven again.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const HTML = readFileSync('public/newdesign/Radio.html', 'utf8');
// Since Phase 1 the module is the booth host, which replaced noraStage.mjs (the module the
// outage above was in); the same two dependency pairs compile it.
const STAGE = readFileSync('public/newdesign/booth/noraBooth.mjs', 'utf8');
const PKG = JSON.parse(readFileSync('mobile-app/package.json', 'utf8'));
const DEPS = { ...(PKG.dependencies || {}), ...(PKG.devDependencies || {}) };

const VRM_MODULE = 'mobile-app/node_modules/@pixiv/three-vrm/lib/three-vrm.module.js';

test('the Radio page carries no import map while nothing on it mounts the booth', () => {
  // (b) above held the web's import map to the app's pins while the Radio page mounted the booth.
  // Club Shape and its live 3D room left the website and the app (owner, 2026-12-03: "remove club
  // shape from website and app"), and the map went with them: the page resolves no three at all.
  // ⚠ A PAGE THAT MOUNTS THE BOOTH AGAIN NEEDS THE MAP BACK, AT THE APP'S PINS, and the parity
  // test this one replaced with it (git history: "the Radio import map pins the same three /
  // three-vrm the app installs"). Until then (a) below is the whole guard.
  assert.doesNotMatch(HTML, /<script type="importmap">/, 'Radio.html has an import map again: restore the parity test with it');
  assert.doesNotMatch(HTML, /newdesign\/booth\//, 'Radio.html loads a booth module again');
  // The app still installs the pair the booth is compiled against, at exact pins.
  assert.match(String(DEPS['three']), /^\d+\.\d+\.\d+$/, 'mobile-app/package.json has no exact `three` pin');
  assert.match(String(DEPS['@pixiv/three-vrm']), /^\d+\.\d+\.\d+$/, 'mobile-app/package.json has no exact `@pixiv/three-vrm` pin');
});

test('every VRMUtils member the booth host calls exists in the installed three-vrm', async () => {
  const used = [...STAGE.matchAll(/VRMUtils\.([A-Za-z0-9_]+)\s*\(/g)].map((m) => m[1]);
  const uniq = [...new Set(used)];
  // ⚠ VACUITY: the whole point is the call sites. A pattern that stops matching must
  // fail here rather than report a clean sweep over an empty list.
  assert.ok(uniq.length >= 3, `found only ${uniq.length} VRMUtils call sites in noraBooth.mjs — the sweep has stopped matching`);
  assert.ok(uniq.includes('combineSkeletons'),
    'combineSkeletons is gone from noraBooth.mjs — if that is deliberate, re-point this guard; it is the call the outage was about');

  // ⚠ NOT A SILENT SKIP. If the app tree is not installed this guard cannot run, and
  // saying so out loud is the difference between "checked" and "passed".
  assert.ok(existsSync(VRM_MODULE),
    `${VRM_MODULE} is not installed, so the API half of this guard cannot run — install mobile-app deps`);

  const mod = await import(pathToFileURL(VRM_MODULE).href);
  assert.equal(typeof mod.VRMUtils, 'function', 'three-vrm no longer exports VRMUtils');
  for (const fn of uniq) {
    assert.equal(typeof mod.VRMUtils[fn], 'function',
      `noraBooth.mjs calls VRMUtils.${fn}(), which does not exist in @pixiv/three-vrm@${DEPS['@pixiv/three-vrm']} — ` +
      'the booth will throw a TypeError while it loads, and both pages will say it could not start');
  }
});
