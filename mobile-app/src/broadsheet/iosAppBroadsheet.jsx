import React from 'react';
import { bsSwipeIntent, bsSwipeBackRoute, bsSwipeFollow, bsSwipeBackCommits, BS_SWIPE } from '../services/swipeIntent.mjs';
import { bsDialogRef, bsIsDialog, bsDialogStays, bsDialogCloseOf, bsPickTopDialog } from '../services/dialogBack.mjs';
import { bsScrollMemory } from '../services/scrollMemory.mjs';
import { bsSdUnitizeText, bsSdUnitizeStat, bsSdUnitizeLabel, bsSdMeasure } from '../services/sessionLedger.mjs';
import { bsWsAccent } from './bsMagazine.mjs';
// iosAppBroadsheet.jsx — Shared tokens, primitives, theme context for the
// Broadsheet redesign of the Shape iOS app.
//
// Reads tweak state from a TweakContext so light/dark, accent, density, weight,
// and border style can flow through the whole app from one Tweaks panel.
//
// Type system:
//   DISPLAY_BS = Saira (headers, mastheads, section labels — the wordmark face; Space Grotesk fallback)
//   BODY_BS    = native system stack (body copy, controls, rows)
//   MONO_BS    = JetBrains Mono (eyebrows, times, tags)
//   No serifs. No script. This is the contract.

const {
  useState: useStateBS,
  useContext: useContextBS,
  useEffect: useEffectBS,
  useRef: useRefBS,
  createContext: createContextBS,
} = React;

// ─── Type stacks ───────────────────────────────────────────
const DISPLAY_BS = "'Saira', 'Space Grotesk', -apple-system, system-ui, sans-serif";
const BODY_BS    = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
const MONO_BS    = "'JetBrains Mono', ui-monospace, monospace";


// ─── Theme palette generator ───────────────────────────────
// "paper" mode swaps cream<->near-black; everything derives from it.
// Convert "#rgb" / "#rrggbb" → "r,g,b" string for use in rgba()
function _hexToRGB(h) {
  if (!h || typeof h !== 'string') return null;
  let s = h.trim().replace(/^#/, '');
  if (s.length === 3) s = s.split('').map(c => c + c).join('');
  if (s.length !== 6 || /[^0-9a-f]/i.test(s)) return null;
  const r = parseInt(s.slice(0, 2), 16);
  const g = parseInt(s.slice(2, 4), 16);
  const b = parseInt(s.slice(4, 6), 16);
  return `${r},${g},${b}`;
}

// WCAG-ish relative luminance + contrast ratio over "r,g,b" strings — used to
// guard saved customizations (ink override / black-white accents) so no combo
// can render unreadable text on the chosen paper.
function _relLum(rgbStr) {
  const [r, g, b] = rgbStr.split(',').map(Number).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function _contrast(rgbA, rgbB) {
  const a = _relLum(rgbA), b = _relLum(rgbB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function makePalette({ paperMode = 'dark', accentKey = 'blue', inkOverride = null } = {}) {
  // Six paper modes — light/dark are the originals; teal/manila/blueprint/carbon
  // are tuned colored stocks. Each picks PAPER (base), PAPER2 (raised surface),
  // PAPER3 (pressed/active), INK (text), and the rgb tuple used for alpha rules.
  // Manila is light-on-tan (isLight-shaped); the others are dark-on-color.
  const PAPERS = {
    light:     { paper: '#f5f0e6', paper2: '#ede6d6', paper3: '#e3dac4', ink: '#0f0e0c', inkRGB: '15,14,12',    light: true  },
    white:     { paper: '#ffffff', paper2: '#f4f4f5', paper3: '#e8e8ea', ink: '#0f0f10', inkRGB: '15,15,16',    light: true  },
    dark:      { paper: '#0f0e0c', paper2: '#181612', paper3: '#221d18', ink: '#f5f0e6', inkRGB: '245,240,230', light: false },
    teal:      { paper: '#063d34', paper2: '#0a4f43', paper3: '#106456', ink: '#f1ece0', inkRGB: '241,236,224', light: false },
    manila:    { paper: '#d9c089', paper2: '#cfb47a', paper3: '#c2a466', ink: '#221806', inkRGB: '34,24,6',     light: true  },
    blueprint: { paper: '#0a2a52', paper2: '#0f3461', paper3: '#163f72', ink: '#dbe7ff', inkRGB: '219,231,255', light: false },
    carbon:    { paper: '#000000', paper2: '#1c1f24', paper3: '#2a2e35', ink: '#c9cfd6', inkRGB: '201,207,214', light: false },
    steel:     { paper: '#c2c7cd', paper2: '#b4b9bf', paper3: '#a3a9b0', ink: '#15181c', inkRGB: '21,24,28',    light: true,  metallic: true },
    bone:      { paper: '#ece4d3', paper2: '#e2d8c2', paper3: '#d4c8ad', ink: '#1a160e', inkRGB: '26,22,14',    light: true  },
    oxblood:   { paper: '#3a1418', paper2: '#481a1f', paper3: '#5a2128', ink: '#f0dfd2', inkRGB: '240,223,210', light: false },
    sage:      { paper: '#d4d9c6', paper2: '#c8cdb6', paper3: '#b7bda3', ink: '#1b2015', inkRGB: '27,32,21',    light: true  },
    forest:    { paper: '#0f231a', paper2: '#163021', paper3: '#1e3d2a', ink: '#e3efe2', inkRGB: '227,239,226', light: false },
    slate:     { paper: '#212834', paper2: '#2b3340', paper3: '#36404e', ink: '#dce4ef', inkRGB: '220,228,239', light: false },
    plum:      { paper: '#251630', paper2: '#311e40', paper3: '#3e2752', ink: '#ebdff2', inkRGB: '235,223,242', light: false },
    rose:      { paper: '#ead9d7', paper2: '#e1cbc8', paper3: '#d4b8b4', ink: '#241014', inkRGB: '36,16,20',    light: true  },
    mist:      { paper: '#dde4e9', paper2: '#d1dae1', paper3: '#c1ccd5', ink: '#121a20', inkRGB: '18,26,32',    light: true  },
    cocoa:     { paper: '#241812', paper2: '#2e2018', paper3: '#3a2a20', ink: '#efe2d3', inkRGB: '239,226,211', light: false },
    midnight:  { paper: '#0e1226', paper2: '#151a33', paper3: '#1d2342', ink: '#e3e7f7', inkRGB: '227,231,247', light: false },
  };
  const P = PAPERS[paperMode] || PAPERS.dark;
  const isLight = P.light;
  const PAPER  = P.paper;
  const PAPER2 = P.paper2;
  const PAPER3 = P.paper3;
  // Optional ink override — user-chosen text/foreground color from Tweaks.
  // Applied only when it parses cleanly AND actually reads on this paper
  // (contrast ≥ 3) — a saved dark override on the Black paper (or light on
  // white) silently falls back to the paper's own ink instead of going blind.
  const _paperRGB = _hexToRGB(PAPER);
  let _override = inkOverride && inkOverride !== 'default' ? _hexToRGB(inkOverride) : null;
  if (_override && _paperRGB && _contrast(_override, _paperRGB) < 3) _override = null;
  const INK    = _override ? inkOverride : P.ink;
  const inkRGB = _override || P.inkRGB;
  const INK85  = `rgba(${inkRGB},0.85)`;
  const INK70  = `rgba(${inkRGB},0.70)`;
  const INK50  = `rgba(${inkRGB},0.50)`;
  const INK30  = `rgba(${inkRGB},0.28)`;
  const RULE   = `rgba(${inkRGB},${isLight ? 0.18 : 0.20})`;
  const HAIR   = `rgba(${inkRGB},${isLight ? 0.08 : 0.10})`;

  // PAPER_BG — full CSS background string. Equal to PAPER for flat papers;
  // for Steel, paints a brushed-metal sheen (vertical brush lines + horizontal
  // highlight band) so the surface reads as cool metal instead of flat gray.
  let PAPER_BG = PAPER;
  if (P.metallic) {
    PAPER_BG = `linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 24%, rgba(0,0,0,0.10) 60%, rgba(0,0,0,0.18) 100%), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, rgba(0,0,0,0.025) 1px, rgba(0,0,0,0.025) 2px), ${PAPER}`;
  }

  // Accent palette — slightly different hex pairs in light vs dark for contrast
  const accents = {
    blue:  { light: '#1c4ed8', dark: '#5b8df9' },
    amber: { light: '#c8881a', dark: '#e3a544' },
    rust:  { light: '#a8331b', dark: '#e06547' },
    green: { light: '#2f6b3a', dark: '#5fb16e' },
    teal:  { light: '#0a8f87', dark: '#34d6c5' },
    violet:{ light: '#6d3fc4', dark: '#a78bfa' },
    rose:  { light: '#b8285f', dark: '#f2749f' },
    white: { light: '#ffffff', dark: '#ffffff' },
    black: { light: '#000000', dark: '#000000' },
  };
  let ACCENT = accents[accentKey] ? accents[accentKey][isLight ? 'light' : 'dark'] : accents.blue.light;
  // The mono accents (black/white) are one hex for both modes — on a paper of
  // the same tone they vanish. Keep the mono intent but flip to the readable side.
  {
    const _accRGB = _hexToRGB(ACCENT);
    if (_accRGB && _paperRGB && _contrast(_accRGB, _paperRGB) < 1.6) ACCENT = isLight ? '#000000' : '#ffffff';
  }

  // Companion accents (always available regardless of "primary" choice)
  const BLUE  = accents.blue [isLight ? 'light' : 'dark'];
  const AMBER = accents.amber[isLight ? 'light' : 'dark'];
  const RUST  = accents.rust [isLight ? 'light' : 'dark'];
  const GREEN = accents.green[isLight ? 'light' : 'dark'];
  const surfaceAlpha = isLight ? 0.045 : 0.055;
  const surfaceStrongAlpha = isLight ? 0.075 : 0.085;
  const surfaceBorderAlpha = isLight ? 0.12 : 0.14;
  const shadowColor = isLight ? 'rgba(15,14,12,0.10)' : 'rgba(0,0,0,0.28)';

  return {
    isLight, paperMode, accentKey, inkRGB,
    PAPER, PAPER2, PAPER3, PAPER_BG, INK, INK85, INK70, INK50, INK30, RULE, HAIR,
    ACCENT, BLUE, AMBER, RUST, GREEN,
    SURFACE: `rgba(${inkRGB},${surfaceAlpha})`,
    SURFACE_STRONG: `rgba(${inkRGB},${surfaceStrongAlpha})`,
    SURFACE_BORDER: `rgba(${inkRGB},${surfaceBorderAlpha})`,
    ELEVATION: `0 18px 42px ${shadowColor}`,
    ELEVATION_SOFT: `0 10px 24px ${shadowColor}`,
    GLASS: isLight ? 'rgba(255,255,255,0.36)' : 'rgba(255,255,255,0.045)',
    // ─── Rounded-edge tokens (medium softening, still editorial) ───
    RADIUS: 14,    // primary card/cell/sheet radius
    RADIUS_SM: 10, // inner inputs, small chips, beakers
    RADIUS_LG: 22, // large surfaces
  };
}

// ─── Density tokens ────────────────────────────────────────
function makeDensity(densityKey = 'standard') {
  const map = {
    relaxed:  { padX: 26, rowY: 14, sectGap: 28, headlineHero: 92, headlineLead: 44, body: 16 },
    standard: { padX: 22, rowY: 11, sectGap: 22, headlineHero: 84, headlineLead: 38, body: 15 },
    dense:    { padX: 18, rowY: 8,  sectGap: 16, headlineHero: 74, headlineLead: 32, body: 14 },
  };
  return map[densityKey] || map.standard;
}

// ─── Border style ──────────────────────────────────────────
function makeBorders(borderKey = 'hairlines', P) {
  const map = {
    hairlines:  { thin: `1px solid ${P.HAIR}`, rule: `1px solid ${P.RULE}`, slab: `1px solid ${P.INK}` },
    'thick rules': { thin: `1px solid ${P.RULE}`, rule: `2px solid ${P.INK}`, slab: `3px solid ${P.INK}` },
    'no rules': { thin: 'none', rule: 'none', slab: 'none' },
  };
  return map[borderKey] || map.hairlines;
}

// ─── Texture / pattern overlay ─────────────────────────────
// Returns a CSS background string layered ABOVE the page color.
// All textures use the ink RGB tuple so they tint correctly on any paper.
function makeTexture(textureKey = 'none', inkRGB = '15,14,12', isLight = true) {
  const a = (n) => `rgba(${inkRGB},${n})`;
  switch (textureKey) {
    case 'newsprint':
      // dual-frequency dot field — fake halftone grain
      return `radial-gradient(${a(isLight ? 0.14 : 0.18)} 0.7px, transparent 0.9px) 0 0/3px 3px,
              radial-gradient(${a(isLight ? 0.10 : 0.14)} 0.7px, transparent 0.9px) 1px 1px/5px 5px`;
    case 'ledger':
      // horizontal rule lines every 28px
      return `repeating-linear-gradient(180deg, transparent 0 27px, ${a(isLight ? 0.22 : 0.26)} 27px 28px)`;
    case 'grid':
      // engineer grid — major every 40px, minor every 8px
      return `repeating-linear-gradient(0deg,   ${a(isLight ? 0.14 : 0.20)} 0 1px, transparent 1px 40px),
              repeating-linear-gradient(90deg,  ${a(isLight ? 0.14 : 0.20)} 0 1px, transparent 1px 40px),
              repeating-linear-gradient(0deg,   ${a(isLight ? 0.06 : 0.09)} 0 1px, transparent 1px 8px),
              repeating-linear-gradient(90deg,  ${a(isLight ? 0.06 : 0.09)} 0 1px, transparent 1px 8px)`;
    case 'dotgrid':
      return `radial-gradient(${a(isLight ? 0.32 : 0.38)} 1.2px, transparent 1.6px) 0 0/16px 16px`;
    case 'foxed':
      // uneven aging spots — multiple offset radial gradients
      return `radial-gradient(ellipse 180px 140px at 18% 12%,  ${a(0.14)}, transparent 60%),
              radial-gradient(ellipse 120px 160px at 82% 28%,  ${a(0.12)}, transparent 60%),
              radial-gradient(ellipse 200px 120px at 30% 78%,  ${a(0.10)}, transparent 60%),
              radial-gradient(ellipse 140px 140px at 88% 92%,  ${a(0.14)}, transparent 60%),
              radial-gradient(ellipse 90px 90px  at 60% 50%,   ${a(0.08)}, transparent 60%)`;
    case 'vignette':
      return `radial-gradient(ellipse 110% 85% at 50% 50%, transparent 40%, ${a(isLight ? 0.28 : 0.40)} 100%)`;
    case 'watermark': {
      // Repeating diagonal SHAPE wordmark, very faint — heavy sans (the closest
      // system face to the Saira wordmark; data-URI SVG can't reach bundled fonts)
      const op = isLight ? 0.09 : 0.13;
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320' viewBox='0 0 320 320'><g transform='rotate(-22 160 160)' fill='rgba(${inkRGB},${op})' font-family='Arial Black,Helvetica Neue,sans-serif' font-weight='900' font-size='48' letter-spacing='6' text-anchor='middle'><text x='160' y='176'>SHAPE</text></g></svg>`;
      const url = `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
      return `${url} 0 0/320px 320px`;
    }
    case 'linen':
      // Subtle woven-fabric crosshatch — perpendicular hairlines at 2px pitch
      return `repeating-linear-gradient(0deg,  ${a(isLight ? 0.05 : 0.07)} 0 1px, transparent 1px 2px),
              repeating-linear-gradient(90deg, ${a(isLight ? 0.05 : 0.07)} 0 1px, transparent 1px 2px),
              radial-gradient(${a(isLight ? 0.04 : 0.06)} 0.5px, transparent 0.8px) 0 0/4px 4px`;
    case 'crosshatch':
      // Etching-style diagonal hatch, both directions
      return `repeating-linear-gradient(45deg,  ${a(isLight ? 0.10 : 0.14)} 0 1px, transparent 1px 6px),
              repeating-linear-gradient(-45deg, ${a(isLight ? 0.08 : 0.12)} 0 1px, transparent 1px 6px)`;
    case 'pinstripe':
      // Tailoring pinstripe — narrow vertical lines
      return `repeating-linear-gradient(90deg, ${a(isLight ? 0.16 : 0.20)} 0 1px, transparent 1px 6px)`;
    case 'halftone':
      // Big halftone dots, classic comic / risograph
      return `radial-gradient(${a(isLight ? 0.28 : 0.34)} 1.6px, transparent 2.0px) 0 0/9px 9px,
              radial-gradient(${a(isLight ? 0.18 : 0.24)} 1.2px, transparent 1.6px) 4.5px 4.5px/9px 9px`;
    case 'kraft':
      // Brown-paper fibre — irregular small specks
      return `radial-gradient(${a(isLight ? 0.18 : 0.22)} 0.6px, transparent 1px) 0 0/7px 7px,
              radial-gradient(${a(isLight ? 0.10 : 0.14)} 0.6px, transparent 1px) 3px 5px/11px 11px,
              radial-gradient(${a(isLight ? 0.06 : 0.09)} 0.4px, transparent 0.8px) 6px 2px/13px 9px`;
    case 'blueprint': {
      // Cyan blueprint: tinted page wash + fine grid
      const cyan = isLight ? 'rgba(40,90,140,0.06)' : 'rgba(120,180,220,0.10)';
      const cyanLine = isLight ? 'rgba(40,90,140,0.18)' : 'rgba(140,200,240,0.22)';
      // ⚠ The wash is a FLAT GRADIENT, never the bare colour. In the `background`
      // shorthand a colour is legal only in the LAST layer, and BSPage composes
      // `${TEXTURE}, ${PAPER_BG}` — so a bare colour here lands in layer 1, the
      // whole declaration is dropped as invalid, and the page paints TRANSPARENT.
      // On an ordinary page that only loses the texture (the app root still shows
      // paper); on an OVERLAY surface (Settings renders at zIndex 210 over a
      // still-mounted tab tree) it renders both pages superimposed. See the
      // paired guard in tests/theme-texture-css.test.mjs.
      return `linear-gradient(${cyan}, ${cyan}),
              repeating-linear-gradient(0deg,  ${cyanLine} 0 1px, transparent 1px 24px),
              repeating-linear-gradient(90deg, ${cyanLine} 0 1px, transparent 1px 24px)`;
    }
    case 'graph': {
      // Engineering graph paper — minor 6px, major 30px, slight green-blue
      const minor = isLight ? 'rgba(40,80,140,0.06)' : 'rgba(120,170,220,0.08)';
      const major = isLight ? 'rgba(40,80,140,0.16)' : 'rgba(120,170,220,0.20)';
      return `repeating-linear-gradient(0deg,  ${major} 0 1px, transparent 1px 30px),
              repeating-linear-gradient(90deg, ${major} 0 1px, transparent 1px 30px),
              repeating-linear-gradient(0deg,  ${minor} 0 1px, transparent 1px 6px),
              repeating-linear-gradient(90deg, ${minor} 0 1px, transparent 1px 6px)`;
    }
    case 'stains':
      // Coffee-ring + ink-bleed marks scattered
      return `radial-gradient(circle 60px at 14% 22%, transparent 38px, ${a(isLight ? 0.14 : 0.16)} 39px, ${a(isLight ? 0.10 : 0.12)} 41px, transparent 46px),
              radial-gradient(circle 90px at 78% 64%, transparent 60px, ${a(isLight ? 0.10 : 0.12)} 61px, transparent 70px),
              radial-gradient(ellipse 80px 60px at 52% 88%, ${a(isLight ? 0.12 : 0.14)}, transparent 70%),
              radial-gradient(ellipse 50px 40px at 88% 12%, ${a(isLight ? 0.10 : 0.12)}, transparent 70%)`;
    case 'cardboard':
      // Corrugated cardboard — wider horizontal banding + fibre flecks
      return `repeating-linear-gradient(180deg, transparent 0 11px, ${a(isLight ? 0.12 : 0.14)} 11px 12px, transparent 12px 22px, ${a(isLight ? 0.06 : 0.08)} 22px 23px),
              radial-gradient(${a(isLight ? 0.10 : 0.12)} 0.5px, transparent 0.9px) 0 0/8px 8px`;
    case 'concrete': {
      // Mid-grey concrete wash — stippled stains + fine grain
      const cool = isLight ? 'rgba(60,60,68,0.06)' : 'rgba(180,180,190,0.06)';
      // ⚠ Flat gradient, not the bare colour — see the blueprint case above.
      return `linear-gradient(${cool}, ${cool}),
              radial-gradient(${a(isLight ? 0.10 : 0.14)} 0.7px, transparent 1.1px) 0 0/5px 5px,
              radial-gradient(ellipse 140px 100px at 22% 30%, ${a(isLight ? 0.10 : 0.12)}, transparent 70%),
              radial-gradient(ellipse 180px 120px at 78% 72%, ${a(isLight ? 0.08 : 0.10)}, transparent 70%)`;
    }
    case 'risograph': {
      // Two-colour riso misregistration — magenta + cyan halftone offset
      const mag = isLight ? 'rgba(220,60,120,0.18)' : 'rgba(255,120,170,0.22)';
      const cy  = isLight ? 'rgba(40,140,200,0.18)' : 'rgba(120,200,240,0.22)';
      return `radial-gradient(${mag} 1.0px, transparent 1.4px) 0 0/8px 8px,
              radial-gradient(${cy}  1.0px, transparent 1.4px) 4px 4px/8px 8px`;
    }
    case 'parchment': {
      // Warm parchment — uneven gold/brown tints + age marks
      const warm = isLight ? 'rgba(180,140,80,0.08)' : 'rgba(220,180,120,0.10)';
      return `radial-gradient(ellipse 220px 160px at 14% 18%, ${warm}, transparent 70%),
              radial-gradient(ellipse 260px 180px at 84% 76%, ${warm}, transparent 70%),
              radial-gradient(ellipse 60px 50px at 40% 82%, ${a(0.10)}, transparent 70%),
              radial-gradient(${a(isLight ? 0.06 : 0.08)} 0.5px, transparent 0.9px) 0 0/6px 6px`;
    }
    case 'dotmap': {
      // Stippled topographic / dot-map — variable density radial
      return `radial-gradient(${a(isLight ? 0.22 : 0.28)} 1.2px, transparent 1.6px) 0 0/14px 14px,
              radial-gradient(${a(isLight ? 0.16 : 0.20)} 0.9px, transparent 1.3px) 7px 7px/14px 14px,
              radial-gradient(ellipse 200px 140px at 30% 30%, ${a(0.06)}, transparent 70%),
              radial-gradient(ellipse 200px 140px at 70% 70%, ${a(0.06)}, transparent 70%)`;
    }
    case 'contour':
      // Topographic contour rings — two offset ring fields (the Terrain language)
      return `repeating-radial-gradient(circle at 22% 18%, transparent 0 21px, ${a(isLight ? 0.10 : 0.14)} 21px 22px),
              repeating-radial-gradient(circle at 78% 72%, transparent 0 27px, ${a(isLight ? 0.08 : 0.11)} 27px 28px)`;
    case 'checker':
      // Quiet checkerboard — alternating ink-alpha squares
      return `repeating-conic-gradient(${a(isLight ? 0.05 : 0.07)} 0% 25%, transparent 0% 50%) 0 0/32px 32px`;
    case 'sunburst':
      // Deco sunburst — rays fanning down from above the masthead
      return `repeating-conic-gradient(from 0deg at 50% -12%, ${a(isLight ? 0.07 : 0.10)} 0deg 5deg, transparent 5deg 11deg)`;
    case 'scales':
      // Fish-scale scallop — two half-offset arc rows
      return `radial-gradient(circle at 50% 0, transparent 12px, ${a(isLight ? 0.12 : 0.16)} 12.5px 13.5px, transparent 14.5px) 0 0/26px 26px,
              radial-gradient(circle at 50% 0, transparent 12px, ${a(isLight ? 0.12 : 0.16)} 12.5px 13.5px, transparent 14.5px) 13px 13px/26px 26px`;
    case 'none':
    default:
      return null;
  }
}

// ─── Display weight ────────────────────────────────────────
// Saira (the display face since #1713) is a variable font and reads heavier
// than Space Grotesk did at the same number — the default "bold" tier thins
// to 600/650 (owner call 2026-07-13: "thin out the header font").
function makeWeights(weightKey = 'bold') {
  return weightKey === 'regular'
    ? { display: 300, displayHeavy: 400, eyebrow: 400 }
    : { display: 600, displayHeavy: 650, eyebrow: 600 };
}

// ─── Theme context ─────────────────────────────────────────
// ── Units (Imperial / Metric) ──────────────────────────────────────────────
// Single reactive source of truth for the user's unit preference. Settings
// persists it to user_goals (client_settings.units) and loads it at startup;
// we cache it here so any component reading the theme (useBS) gets formatters
// that re-render the moment it flips. Stored/native values are Imperial
// (pounds, miles) — the historical default — and converted on display.
const BS_UNIT_LISTENERS = new Set();
let bsUnitSystem = 'imperial';
const LB_TO_KG = 0.45359237;
const MI_TO_KM = 1.609344;
function bsNormalizeUnits(v) {
  return /metric|\bkg\b|\bkm\b/i.test(String(v == null ? '' : v)) ? 'metric' : 'imperial';
}
function bsSetUnits(v) {
  const next = bsNormalizeUnits(v);
  if (next === bsUnitSystem) return;
  bsUnitSystem = next;
  BS_UNIT_LISTENERS.forEach((fn) => { try { fn(next); } catch (e) {} });
}
const ShapeUnits = {
  get: () => bsUnitSystem,
  set: bsSetUnits,
  subscribe: (fn) => { BS_UNIT_LISTENERS.add(fn); return () => BS_UNIT_LISTENERS.delete(fn); },
};
function bsUnitFormatters(system) {
  const metric = system === 'metric';
  const num = (n, d) => {
    const f = Math.pow(10, d);
    const r = Math.round(n * f) / f;
    return d > 0 ? r.toFixed(d) : String(r);
  };
  return {
    units: system,
    isMetric: metric,
    weightUnit: metric ? 'kg' : 'lb',
    distanceUnit: metric ? 'km' : 'mi',
    // Convert a native Imperial value (lb / mi) to the active system's number.
    convWeight: (lb) => (lb == null ? null : (metric ? lb * LB_TO_KG : lb)),
    convDistance: (mi) => (mi == null ? null : (metric ? mi * MI_TO_KM : mi)),
    // Format a native Imperial value with the active unit appended.
    fmtWeight: (lb, digits = 0, sep = ' ') => (lb == null ? '' : `${num(metric ? lb * LB_TO_KG : lb, digits)}${sep}${metric ? 'kg' : 'lb'}`),
    fmtDistance: (mi, digits = 1, sep = ' ') => (mi == null ? '' : `${num(metric ? mi * MI_TO_KM : mi, digits)}${sep}${metric ? 'km' : 'mi'}`),
    // ⚠ BODY WEIGHT IS KILOGRAM-NATIVE, WHICH IS THE OPPOSITE OF THE PAIR
    // ABOVE, AND THE TWO ARE NOT INTERCHANGEABLE. `client_weigh_ins.weight` is
    // canonicalised to kg (shapeBackend `listWeighIns`/`logWeighIn`), while a
    // LIFT is stored in pounds — so a body weight passed to convWeight() is
    // read as pounds and a 80 kg member renders as "36 kg". Keeping both pairs
    // named for what they take is the only thing that stops that swap.
    kgToDisplay: (kg) => (kg == null ? null : (metric ? Number(kg) : Number(kg) / LB_TO_KG)),
    displayToKg: (v) => (v == null ? null : (metric ? Number(v) : Number(v) * LB_TO_KG)),
    fmtBodyWeight: (kg, digits = 1, sep = ' ') => (kg == null ? '' : `${num(metric ? Number(kg) : Number(kg) / LB_TO_KG, digits)}${sep}${metric ? 'kg' : 'lb'}`),
    // ⚠ THE LAST RESORT, AND THE ONE THAT REACHES THE MOST SCREENS. Most of the
    // app's measurements are already TEXT by the time a component sees them —
    // a session's stats, a breakdown row, a feed card's hero all arrive as
    // '245 lb' or '9:30/mi' from demo arrays and live builders alike. There is
    // no number left to convert, so these rewrite the string itself against a
    // strict unit whitelist (see sessionLedger.mjs for what is and is not
    // matched, and why `in` is deliberately excluded). Prefer a real numeric
    // converter above wherever the number is still in hand; reach for these
    // when it is not.
    // `opts` is optional context — `{ sport }` — so a swim reads in the pool
    // unit of the reader's system. Callers that pass only the text are unchanged.
    uText: (text, opts) => bsSdUnitizeText(text, { weight: metric ? 'kg' : 'lb', distance: metric ? 'km' : 'mi' }, opts),
    // A [label, value] stat: the label can say a bare `m` is an elevation or a
    // stride, which free text never can.
    uStat: (label, value, opts) => bsSdUnitizeStat(label, value, { weight: metric ? 'kg' : 'lb', distance: metric ? 'km' : 'mi' }, opts),
    uLabel: (unit) => bsSdUnitizeLabel(unit, { weight: metric ? 'kg' : 'lb', distance: metric ? 'km' : 'mi' }),
    unitPrefs: { weight: metric ? 'kg' : 'lb', distance: metric ? 'km' : 'mi', length: metric ? 'cm' : 'in' },
    // A number plus a separate unit FIELD — no prose to be careful about, so
    // this also converts length (in <-> cm), which the text path refuses.
    uMeasure: (value, unit) => bsSdMeasure(value, unit, { weight: metric ? 'kg' : 'lb', distance: metric ? 'km' : 'mi', length: metric ? 'cm' : 'in' }),
  };
}

const BSContext = createContextBS(null);

// Display text-size scale. The app hard-codes font sizes in px, so a Small/
// Medium/Large control scales the whole interface proportionally (applied as
// `zoom` on the phone surface). `zoom` scales the CONTENT only — the surface
// box keeps its 100%×100% fill — so the UI reflows bigger/smaller while still
// fitting the frame exactly. The same idea as iOS Display Zoom.
const BS_TEXT_SCALES = { small: 0.9, medium: 1, large: 1.12 };
function bsTextScale(key) { return BS_TEXT_SCALES[key] || 1; }

function BSProvider({ children, paperMode, accentKey, densityKey, borderKey, weightKey, textScaleKey, textureKey, textureColor, inkOverride }) {
  const P = makePalette({ paperMode, accentKey, inkOverride });
  const D = makeDensity(densityKey);
  const B = makeBorders(borderKey, P);
  const W = makeWeights(weightKey);
  // Texture tint: explicit textureColor (hex) wins over the auto-from-paper ink RGB.
  const _txOverride = textureColor && textureColor !== 'auto' ? _hexToRGB(textureColor) : null;
  const _txRGB = _txOverride || P.inkRGB || '15,14,12';
  const TEXTURE = makeTexture(textureKey, _txRGB, P.isLight);
  // Subscribe to the global units preference so flipping it re-renders every
  // consumer of the theme with the new formatters.
  const [unitSystem, setUnitSystem] = useStateBS(bsUnitSystem);
  useEffectBS(() => ShapeUnits.subscribe(setUnitSystem), []);
  const value = { ...P, ...D, B, W, TEXTURE, textureKey, textureColor,
    DISPLAY: DISPLAY_BS, BODY: BODY_BS, MONO: MONO_BS,
    densityKey, borderKey, weightKey,
    textScaleKey: textScaleKey || 'medium', TEXT_SCALE: bsTextScale(textScaleKey),
    ...bsUnitFormatters(unitSystem),
  };
  return (
    <BSContext.Provider value={value}>
      <div className={`${P.isLight ? 'bs-light' : 'bs-dark'}${textureKey && textureKey !== 'none' ? ' bs-grain-on' : ''}`} style={{ display: 'contents' }}>
        {children}
      </div>
    </BSContext.Provider>
  );
}

function useBS() {
  const v = useContextBS(BSContext);
  if (!v) throw new Error('useBS must be inside BSProvider');
  return v;
}

// A page painted in its owner's own look (a member's profile: owner, 2026-11-04, members get the colours
// coaches got): the theme BSProvider gives for that paper and accent, with every other setting the
// reader's (density, borders, weight, text size, texture, units). The reader's ink override is theirs,
// not part of the look, so it is left out, as BSTrainerProfile's own provider leaves it out. The page
// hands it on through BSContext, so what it holds reads it with useBS().
function bsLookTheme(outer, { paper, accent } = {}) {
  const P = makePalette({ paperMode: paper, accentKey: accent || outer.accentKey });
  const txOverride = outer.textureColor && outer.textureColor !== 'auto' ? _hexToRGB(outer.textureColor) : null;
  const TEXTURE = makeTexture(outer.textureKey, txOverride || P.inkRGB || '15,14,12', P.isLight);
  return { ...outer, ...P, B: makeBorders(outer.borderKey, P), TEXTURE };
}

function isNativeBSApp() {
  return document.documentElement.classList.contains('is-native-app') ||
    !!window.Capacitor?.isNativePlatform?.();
}

function getTargetScroller(eventTarget) {
  const targetScroller = eventTarget?.closest?.('.bs-scroll, .bsck-scroll');
  if (targetScroller) return targetScroller;
  // A full-screen layer (the cook screens) owns every touch on it: a drag on its fixed parts
  // must not scroll the page underneath.
  if (eventTarget?.closest?.('[data-bs-layer]')) return null;
  return document.querySelector('.bs-scroll');
}

function isInteractiveTarget(target) {
  return Boolean(target?.closest?.(
    'input, textarea, select, button, a, label, [role="button"], [contenteditable="true"]'
  ));
}

// ═══════════════════════════════════════════════════════════
// PRIMITIVES
// ═══════════════════════════════════════════════════════════

// The floating tab bar (Instagram's, owner 2026-10-24: "Use as reference"): a
// capsule BS_DOCK_H tall, BS_DOCK_SIDE in from the phone's sides, BS_DOCK_TOP_GAP
// clear above it so a composer or banner never sits flush on it, and under it
// either BS_DOCK_BOTTOM or, on a phone with a home indicator, enough to clear it.
// 44px and 24px in from each side (owner, 2026-11-08: "make this a little smaller actually"; it was 50px and
// 16px, and 60px before 2026-10-25's "make the nav bar a little smaller, not as thick").
const BS_DOCK_H = 44;
const BS_DOCK_SIDE = 24;
const BS_DOCK_TOP_GAP = 6;
const BS_DOCK_BOTTOM = 12;
const BS_DOCK_BOTTOM_CSS = `max(${BS_DOCK_BOTTOM}px, calc(env(safe-area-inset-bottom, 0px) - 10px))`;
// What the tab bar covers from the bottom of the screen, as a number (on a screen
// without a home indicator) and as CSS (on every screen). The composer slot and
// the bars that stand on the tab bar position against the CSS; every page's
// scroll reserve against the number plus the inset. It has drifted from the real
// height twice (72 → 64 in #1603 left three stale literals), so it lives here once.
const BS_TABBAR_H = BS_DOCK_TOP_GAP + BS_DOCK_H + BS_DOCK_BOTTOM;
const BS_TABBAR_CSS = `calc(${BS_DOCK_TOP_GAP + BS_DOCK_H}px + ${BS_DOCK_BOTTOM_CSS})`;

// ── Where the nav bar sits (owner, 2026-11-08: "the ability for user to choose where they want the
// nav bar. Either at bottom of screen, vertically displayed on right side of phone screen or left",
// "on the app that is") ──────────────────────────────────────────────────────────────────────────
// A choice of THIS PHONE, like the hand it is held in: kept in localStorage, never in the account,
// set in Settings → Customize → Nav bar. On a side it is the same bar, the same size, turned upright
// and centred on the screen's height, BS_DOCK_SIDE_GAP in from that edge (and a landscape notch).
// ⚠ ONLY THE BAR MOVES (owner, 2026-11-08: "Stop creating a new screen/section for the nav on the page.
// Just have it overlap, be transparent like it is now", then "dont change the layout on anything else on
// the screen"): it floats over the page, frosted, as the bottom bar does, and nothing else on any screen
// moves for it — no strip kept clear, no composer or bar coming down. Every page lays out as it does with
// the bar at the bottom.
const BS_NAV_SIDES = ['bottom', 'left', 'right'];
const BS_NAV_SIDE_LS = 'shape.navSide';
const BS_DOCK_SIDE_GAP = 10;
function bsNavSide() {
  try { const v = localStorage.getItem(BS_NAV_SIDE_LS); return BS_NAV_SIDES.indexOf(v) > 0 ? v : 'bottom'; } catch (e) { return 'bottom'; }
}
function bsSetNavSide(v) {
  const side = BS_NAV_SIDES.indexOf(v) >= 0 ? v : 'bottom';
  try { if (side === 'bottom') localStorage.removeItem(BS_NAV_SIDE_LS); else localStorage.setItem(BS_NAV_SIDE_LS, side); } catch (e) {}
  try { window.dispatchEvent(new CustomEvent('shape:navSide', { detail: { side } })); } catch (e) {}
}
// ⚠ ON A SIDE IT IS THE SAME BAR, THE SAME LOOK (owner, 2026-11-08: "make it the same size and look just
// going vertically on the side of the screen"), BS_DOCK_H thick, but shorter than the bottom bar is wide
// (owner, 2026-11-09: "make the nav bar on the sides shorter, not as long"; it ran the bottom bar's 342px
// on a 390 phone): BS_SIDE_NAV_TAB a tab, 260px for five. Never longer than the bottom bar is wide, a
// screen too short for it (a phone held sideways) leaves 24px above and below, and never under BS_DOCK_H
// a tab.
const BS_SIDE_NAV_TAB = 52;
function bsSideNavLength(width, height, n) {
  const w = Number(width), h = Number(height), tabs = Math.max(1, Number(n) || 1);
  if (!(w > 0) || !(h > 0)) return null;
  return Math.max(BS_DOCK_H * tabs, Math.min(BS_SIDE_NAV_TAB * tabs, w - BS_DOCK_SIDE * 2, h - 48));
}
function useBSNavSide() {
  const [side, setSide] = React.useState(bsNavSide);
  React.useEffect(() => {
    // The side the event carries, so a phone whose storage refuses the write still moves the bar now
    // (Codex, #2634); storage only keeps the choice for the next launch.
    const on = (e) => { const v = e && e.detail && e.detail.side; setSide(BS_NAV_SIDES.indexOf(v) >= 0 ? v : bsNavSide()); };
    window.addEventListener('shape:navSide', on);
    return () => window.removeEventListener('shape:navSide', on);
  }, []);
  return side;
}
// BS_TABBAR_CSS resolved to a number on this phone, for what does arithmetic with
// it rather than CSS (Radio's lights and hologram stand on the tab bar). Measured
// on mount and on a resize; BS_TABBAR_H until then, or where nothing can measure.
function useBSTabbarH() {
  const [h, setH] = React.useState(BS_TABBAR_H);
  React.useEffect(() => {
    if (typeof document === 'undefined' || !document.body) return undefined;
    const probe = document.createElement('div');
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = `position:absolute;left:0;bottom:0;width:0;visibility:hidden;pointer-events:none;height:${BS_TABBAR_CSS}`;
    document.body.appendChild(probe);
    const measure = () => { const v = probe.getBoundingClientRect().height; if (v > 0) setH(Math.round(v)); };
    measure();
    window.addEventListener('resize', measure);
    return () => { window.removeEventListener('resize', measure); probe.remove(); };
  }, []);
  return h;
}

// A page tells its BSPage that its masthead row carries NO corner cluster.
//
// ⚠ WHY THIS IS A CONTEXT AND NOT A PROP. A page that omits its corners does so
// because the corner is HARMFUL there — the avatar destroys unsaved local state,
// or navigates somewhere that page cannot render, while still burning a back.
// But the pinned condensed strip below is rendered by BSPage, the PARENT, which
// cannot see what its child put in `trailing`. Shipping this as a prop means the
// fact is stated in two places, and the whole reason this exists is that the two
// drifted: eleven surfaces suppressed their in-page corners and every one of them
// got the corner back after 64px of scrolling. A prop would have re-created that
// the first time someone added a page and remembered only one half.
// So the page states the fact ONCE, where it already states it — by rendering a
// mast row with no trailing — and the pinned strip honours it. A conditional
// (`trailing={onBack ? <corner/> : null}`, which BSHealthIntake uses to be a gate
// in one mode and a Settings pane in the other) is therefore correct in BOTH
// modes with no extra thought, which is the property a prop cannot have.
const BSMastBareCtx = React.createContext(null);
// The page's wordmark for the pinned bar (owner, 2026-11-08: "keep shape present on masthead when you
// scroll down on home page"): the flag masthead (member Home, coach Today) hands BSPage its SHAPE
// wordmark, and the pinned bar draws the flag's row with it (BSMastWordRow) once the flag scrolls away.
const BSMastWordCtx = React.createContext(null);

// Called by every masthead-row component that owns a `trailing` slot. `bare` is
// simply "I rendered no trailing element" — the fact the page already states by
// what it passes, so there is nothing extra to remember and nothing to keep in
// sync. It must be called by ALL of them: the twelfth instance of this defect
// (the coach Grocery Lists create form) suppressed its corners on BSMasthead,
// not BSMastRow, so covering only one row component would have left it open.
// The pinned strip's own row sits OUTSIDE the provider, so it never self-reports.
// ⚠ Reference-counted, not a boolean. A boolean is order-dependent the moment a
// page renders two rows — whichever effect ran last would win, so a bare row
// could be silently overruled by a corner-bearing sibling. Counting makes it
// ANY-bare-wins regardless of order, which is also the safe direction: when the
// page's own rows disagree, the control we suppress is the harmful one.
function useBSReportBareMast(bare) {
  const report = React.useContext(BSMastBareCtx);
  useEffectBS(() => {
    if (!report || !bare) return undefined;
    report(1);
    // Release on unmount so a corner-less takeover cannot leave the next page
    // sharing this BSPage instance silently corner-less.
    return () => report(-1);
  }, [report, bare]);
}

// A detail page's header in one line on scroll (owner, 2026-10-25: "yes make the header
// smaller on scroll"). BSDetailHeader (back, a count, a kicker and a two-line title) used to
// stay pinned whole, about a quarter of the screen. Inside a BSPage it now scrolls away, and
// once its title has passed under BSPage's condensing masthead that bar reads ← and the
// page's title in place of the logo and Vol·No, keeping its corner. It is the same bar at the
// same height, so every sticky row that measures it (useBSPinnedMastTop) still sits under it.
const BSDetailBarCtx = React.createContext(null);

// A page's own Back, for the swipe (owner, 2026-10-30: "if im on one page and want to go back, i
// can swipe right and it will bring me back to previous page"). Every BSPage knows the Back it
// shows: the newest BSBackButton inside it that is on screen (registered through BSPageBackCtx)
// or its detail header's (useBSDetailBar). ⚠ A Back drawn as a plain button says so with
// `data-bs-back` (Codex on #2520: the marketplace's directory, calendar and listing drew their
// own, so a swipe there skipped them); tests/swipe-back.test.mjs checks every `onClick={onBack}`
// button carries it. The swipe calls the Back nearest the finger, so it does what the ← in front
// of the reader does, on every page and full-screen view that has one.
const BSPageBackCtx = React.createContext(null);
const BS_PAGE_BACKS = new WeakMap();

// ⚠ BACK LANDS WHERE YOU WERE (owner, 2026-10-31: "make sure it goes back to [the] page of where that
// person was on the page"). A page that leaves going forward is remembered with how far down it was;
// one that comes back because of a Back takes that place (services/scrollMemory.mjs). Every way of
// going back marks itself first: the ← (BSBackButton), the pinned bar's ←, a swipe (BSNavGestures),
// the phone's back (bsNavShell's navBack, through window.bsMarkBack) and any other marked Back (the
// click listener below). The next tap that is not a Back clears the mark.
const BS_SCROLL = bsScrollMemory();
function bsMarkBack() { BS_SCROLL.markBack(); }
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  const isBack = (e) => !!(e && e.target && e.target.closest && e.target.closest('[data-bs-back], [data-bs-pin-back]'));
  // A press or a click that is not a Back clears the mark. The click matters on its own: a
  // keyboard or screen-reader activation is a click with no press before it (Codex on #2533).
  document.addEventListener('pointerdown', (e) => { if (!isBack(e)) BS_SCROLL.clearBack(); }, true);
  document.addEventListener('click', (e) => { if (isBack(e)) BS_SCROLL.markBack(); else BS_SCROLL.clearBack(); }, true);
}
// The page's identity across a remount: the first element it draws (and, under a plain wrapper,
// the one inside it) and that element's title. Read from the first render, so data that arrives
// later can't change it.
function bsFirstEl(node) {
  if (node == null || typeof node === 'boolean' || typeof node === 'string' || typeof node === 'number') return null;
  if (Array.isArray(node)) { for (const n of node) { const e = bsFirstEl(n); if (e) return e; } return null; }
  if (node.type === React.Fragment) return bsFirstEl(node.props && node.props.children);
  return node.props ? node : null;
}
function bsPageSig(children) {
  const e = bsFirstEl(children);
  if (!e) return null;
  const types = [e.type];
  let title = e.props.title != null ? bsTitleText(e.props.title) : '';
  if (typeof e.type === 'string') {
    const inner = bsFirstEl(e.props.children);
    if (inner) { types.push(inner.type); if (!title && inner.props.title != null) title = bsTitleText(inner.props.title); }
  }
  return { types, title };
}
// Scroll el to y, and keep at it for a moment while the page's content loads in (a list that reads
// from the server is short at first); the reader's own touch or wheel ends it at once.
function bsRestoreScroll(el, y) {
  let done = false;
  let frames = 0;
  const stop = () => {
    done = true;
    el.removeEventListener('touchstart', stop);
    el.removeEventListener('wheel', stop);
  };
  el.addEventListener('touchstart', stop, { passive: true });
  el.addEventListener('wheel', stop, { passive: true });
  const step = () => {
    if (done) return;
    el.scrollTop = y;
    frames += 1;
    if (Math.abs(el.scrollTop - y) <= 1 || frames > 90) { stop(); return; }
    requestAnimationFrame(step);
  };
  step();
  return stop;
}
// A layer over the phone: a sheet or a takeover portalled in at z ≥ 10, nearly full height.
function bsIsLayer(el, s, surfH) {
  const z = parseInt(s.zIndex, 10);
  return !Number.isNaN(z) && z >= 10 && (s.position === 'absolute' || s.position === 'fixed') && el.offsetHeight >= surfH * 0.85;
}
// The newest marked Back inside el that is on screen, or null.
function bsMarkedBackIn(el) {
  const list = el.querySelectorAll ? el.querySelectorAll('[data-bs-back]') : [];
  for (let i = list.length - 1; i >= 0; i--) {
    const b = list[i];
    if (!b.disabled && b.getClientRects().length && getComputedStyle(b).visibility !== 'hidden') return b;
  }
  return null;
}
// The newest dialog inside el that is on screen (a sheet's panel under the scrim a touch landed on), or null.
function bsDialogIn(el) {
  const list = el.querySelectorAll ? el.querySelectorAll('[role="dialog"], [role="alertdialog"]') : [];
  for (let i = list.length - 1; i >= 0; i--) if (list[i].getClientRects().length) return list[i];
  return null;
}
// What a Back does to a dialog (services/dialogBack.mjs): a Back marked inside it first (a step of its own,
// "Back to editing"), else its close; nothing at all on one that must be answered.
function bsDialogBack(d) {
  if (bsDialogStays(d)) return bsDialogCloseOf(d);
  const b = bsMarkedBackIn(d);
  return b ? () => b.click() : bsDialogCloseOf(d);
}
// The Back nearest a touch and what to slide with the finger: walking out from the touch, a page's
// registered Back, a dialog's close or a marked Back, whichever comes first. The walk ends at the page,
// dialog or layer the touch is in, so nothing behind it answers. { page, back, dialog }: back is a
// function or null; dialog is true when the touch is in a dialog or its scrim, whose swipe is only Back.
function bsPageBackFor(target, surf) {
  const stop = surf || document.getElementById('bs-phone-surface');
  const surfH = (stop && stop.clientHeight) || (typeof window !== 'undefined' ? window.innerHeight : 0);
  let layer = null;
  for (let el = target instanceof Element ? target : null; el && el !== stop && el !== document.body; el = el.parentElement) {
    const isPage = el.hasAttribute('data-bs-page');
    if (isPage) {
      const get = BS_PAGE_BACKS.get(el);
      const back = get ? get() : null;
      if (back) return { page: layer || bsPageOuter(el), back };
    }
    // A dialog closes before anything behind it answers.
    if (bsIsDialog(el)) return { page: layer || el, back: bsDialogBack(el), dialog: true };
    const isLayer = !layer && bsIsLayer(el, getComputedStyle(el), surfH);
    if (isLayer) {
      layer = el;
      // A touch on a sheet's scrim: the sheet in it is the one in front.
      const d = bsDialogIn(el);
      if (d) return { page: el, back: bsDialogBack(d), dialog: true };
    }
    const b = bsMarkedBackIn(el);
    if (b) return { page: layer || bsPageOuter(el.closest('[data-bs-page]')), back: () => b.click() };
    if (isLayer || (isPage && bsPageOuter(el) === el)) break;
  }
  return { page: layer || bsPageOuter(target && target.closest ? target.closest('[data-bs-page]') : null), back: null };
}
// The Back of the page on top, for the phone's back (owner, 2026-11-10: "Make sure back buttons are going
// back to previous page and location user was on"; the War Room's "the phone's Back steps the shell's
// history, not a page's own nesting"). The page under the middle of the phone is the one in front (a
// takeover or a layer covers what is under it), and its Back is the one a swipe there would take: so the
// phone's back closes Search's person view onto Search, a Goals station onto its cover, a meal's preview
// onto its page, as the ← in front of the reader does. null on a page with no Back of its own (a root
// tab), where the shell's history decides. Read at the moment of the back, never cached.
// ⚠ A DIALOG IN FRONT CLOSES FIRST (services/dialogBack.mjs): an open sheet is in front of its page, so
// the phone's back closes it before the page's ← and the shell's history, and does nothing at all on one
// that must be answered (it never leaves the app under it). A bottom sheet need not cover the middle of
// the phone, so each dialog is looked at on its own: it is in front when what is drawn at its centre is
// its own.
function bsTopDialog(surf) {
  const r = surf.getBoundingClientRect();
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
  const list = [];
  for (const el of document.querySelectorAll('[role="dialog"], [role="alertdialog"]')) {
    if (!surf.contains(el)) continue;
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height) { list.push({ el, onTop: false }); continue; }
    const x = clamp(b.left + b.width / 2, Math.max(r.left, b.left), Math.min(r.right, b.right) - 1);
    const y = clamp(b.top + b.height / 2, Math.max(r.top, b.top), Math.min(r.bottom, b.bottom) - 1);
    const hit = document.elementFromPoint(x, y);
    list.push({ el, onTop: !!hit && el.contains(hit), hit });
  }
  const top = bsPickTopDialog(list);
  return top ? list.find((d) => d.el === top) : null;
}
function bsTopPageBack() {
  if (typeof document === 'undefined' || typeof document.elementFromPoint !== 'function') return null;
  const surf = document.getElementById('bs-phone-surface');
  if (!surf) return null;
  const r = surf.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  const top = bsTopDialog(surf);
  // Walked from inside it, so a page inside the dialog (an area of Make it yours) answers with its own ←;
  // a walk that stops short of it (a layer drawn inside it) leaves its close.
  if (top) return bsPageBackFor(top.hit, surf).back || bsDialogBack(top.el);
  const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  if (!el || !surf.contains(el)) return null;
  return bsPageBackFor(el, surf).back;
}
// The page's outermost element (its wrapper, when its pinned masthead sits beside the scroller):
// the one that slides under the finger.
function bsPageOuter(page) {
  if (!page) return null;
  const get = BS_PAGE_BACKS.get(page);
  let el = page;
  for (let up = el.parentElement && el.parentElement.closest('[data-bs-page]'); up && BS_PAGE_BACKS.get(up) === get; up = up.parentElement && up.parentElement.closest('[data-bs-page]')) el = up;
  return el;
}

// The title as one line of words: a <br/> is a space, and a styled span gives its text.
function bsTitleText(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(bsTitleText).join('');
  if (node.type === 'br') return ' ';
  return node.props ? bsTitleText(node.props.children) : '';
}

// The scroll past which the bar's row turns to ← and the title: once a detail title's bottom
// is under the bar's, so the title is never on screen twice, and never before the bar is in
// (64px).
// Layout px throughout (offsetTop, offsetHeight, scrollTop), which a text-size zoom leaves
// consistent. A title that isn't laid out inside the scroller keeps the plain 64.
function bsMastCondenseAt(scroller, title, bar) {
  if (!scroller || !title || !bar) return 64;
  let y = 0;
  let n = title;
  while (n && n !== scroller) { y += n.offsetTop || 0; n = n.offsetParent; }
  if (n !== scroller) return 64;
  return Math.max(64, y + (title.offsetHeight || 0) - (bar.offsetHeight || 0));
}

// Called by a detail header with its title and back. Outside a BSPage with a masthead it
// returns null and the header stays sticky, as it was; inside one it returns the ref for the
// title, and BSPage's bar takes over once that title has scrolled under it.
function useBSDetailBar(title, onBack) {
  const bar = React.useContext(BSDetailBarCtx);
  const titleRef = useRefBS(null);
  const backRef = useRefBS(onBack);
  backRef.current = onBack;
  const text = bsTitleText(title).replace(/\s+/g, ' ').trim();
  useEffectBS(() => (bar ? bar.register({ titleRef, backRef }) : undefined), [bar]);
  useEffectBS(() => { if (bar) bar.setText(text); }, [bar, text]);
  return bar ? titleRef : null;
}

// Page wrapper — sets paper background and provides scroll
function BSPage({ children, tabBarHeight = BS_TABBAR_H, backdrop = null, mast = true, noSwipe = false }) {
  const t = useBS();
  const scrollerRef = useRefBS(null);
  // Set by the page's own masthead row(s) when they render without a trailing
  // corner. The ref holds the live count so concurrent reports can't clobber
  // each other through stale state; the boolean is what renders.
  const bareCountRef = useRefBS(0);
  const [bareMast, setBareMast] = useStateBS(false);
  const reportBareMast = React.useCallback((delta) => {
    bareCountRef.current = Math.max(0, bareCountRef.current + delta);
    setBareMast(bareCountRef.current > 0);
  }, []);
  // Condensing masthead: once the page's own masthead scrolls away (~64px), a
  // pinned strip (logo + Vol·No + the standard corner) slides in over the
  // scroller — ONE implementation, so the cushion is identical on every page.
  // Full-screen flows with their own chrome (e.g. the meal logger) opt out
  // with mast={false}.
  const [mastCondensed, setMastCondensed] = useStateBS(false);
  // The flag masthead's wordmark (BSMastWordCtx), for the pinned bar; null on every other page.
  const [mastWord, setMastWord] = useStateBS(null);
  // A detail header on this page (useBSDetailBar): its title and back, and the title's words.
  const pinnedRef = useRefBS(null);
  const detailRef = useRefBS(null);
  const [detailText, setDetailText] = useStateBS(null);
  const [detailShown, setDetailShown] = useStateBS(false);
  const detailBar = React.useMemo(() => (mast ? {
    register(d) {
      detailRef.current = d;
      return () => { if (detailRef.current === d) { detailRef.current = null; setDetailText(null); } };
    },
    setText(s) { setDetailText(s || null); },
  } : null), [mast]);
  const tr = useShapeTr();
  // Its own Back, for the swipe (bsPageBackFor): the newest Back button inside it that is on
  // screen (a view opened inside the page mounts its Back last; BSDetailHeader draws one too), else
  // the detail header's. Read at swipe time, so it is always the current one.
  const backsRef = useRefBS([]);
  const pageBacks = React.useMemo(() => ({
    add(b) {
      backsRef.current = [...backsRef.current, b];
      return () => { backsRef.current = backsRef.current.filter((x) => x !== b); };
    },
  }), []);
  const pageBack = React.useCallback(() => {
    for (let i = backsRef.current.length - 1; i >= 0; i--) {
      const b = backsRef.current[i];
      if (typeof b.fn.current === 'function' && b.el.current && b.el.current.getClientRects().length) return b.fn.current;
    }
    const d = detailRef.current;
    return d && typeof d.backRef.current === 'function' ? d.backRef.current : null;
  }, []);
  const pageRef = React.useCallback((el) => { if (el) BS_PAGE_BACKS.set(el, pageBack); }, [pageBack]);
  const setScroller = React.useCallback((el) => { scrollerRef.current = el; pageRef(el); }, [pageRef]);

  // Back lands where you were (BS_SCROLL): this page's identity from its first render, the place it
  // is scrolled to, remembered when it leaves going forward and taken back when a Back returns it.
  const sigRef = useRefBS(undefined);
  if (sigRef.current === undefined) sigRef.current = bsPageSig(children);
  // A passive effect: a Back tapped is a discrete event, whose effects React runs before the paint.
  useEffectBS(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;
    let lastY = el.scrollTop || 0;
    const onScroll = () => { lastY = el.scrollTop; };
    el.addEventListener('scroll', onScroll, { passive: true });
    const y = BS_SCROLL.arrive(sigRef.current);
    const stop = y > 0 ? bsRestoreScroll(el, y) : null;
    if (y > 0) lastY = y;
    return () => {
      el.removeEventListener('scroll', onScroll);
      if (stop) stop();
      BS_SCROLL.leave(sigRef.current, el.isConnected ? el.scrollTop : lastY);
    };
  }, []);
  // The pinned bar shows ← once the page's own Back has scrolled under it, on every page with one.
  const [pinBack, setPinBack] = useStateBS(false);
  const runPinBack = () => {
    const d = detailRef.current;
    const fn = (detailText && detailShown && d && d.backRef.current) || pageBack();
    if (typeof fn === 'function') { bsMarkBack(); fn(); }
  };

  useEffectBS(() => {
    if (!mast) return undefined;
    const el = scrollerRef.current;
    if (!el) return undefined;
    // The bar comes in at 64px on every page, so nothing scrolls under the status bar; on a
    // detail page its row turns to ← and the title once the title has gone under it.
    const onScroll = () => {
      const d = detailRef.current;
      setMastCondensed(el.scrollTop > 64);
      setDetailShown(el.scrollTop > bsMastCondenseAt(el, d && d.titleRef.current, pinnedRef.current));
      setPinBack(!!pageBack());
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, [mast]);

  useEffectBS(() => {
    const el = scrollerRef.current;
    if (!el || !isNativeBSApp()) return undefined;

    let lastY = 0;
    let active = false;
    let moved = false;

    const onTouchStart = (event) => {
      if (event.touches.length !== 1) return;
      if (isInteractiveTarget(event.target)) return;
      active = true;
      moved = false;
      lastY = event.touches[0].clientY;
    };

    const onTouchMove = (event) => {
      if (event.defaultPrevented) return;
      if (!active || event.touches.length !== 1) return;
      const y = event.touches[0].clientY;
      const delta = lastY - y;
      if (Math.abs(delta) < 2 && !moved) return;
      moved = true;
      lastY = y;
      el.scrollTop += delta;
      event.preventDefault();
    };

    const onTouchEnd = () => {
      active = false;
      moved = false;
    };

    const onWheel = (event) => {
      el.scrollTop += event.deltaY;
      event.preventDefault();
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  const scroller = (
    <div ref={setScroller} data-bs-page="" className="bs-scroll" {...((mast && !noSwipe) ? {} : { 'data-bs-noswipe': '' })} style={{
      position: 'absolute', inset: 0,
      height: '100%',
      overflowX: 'hidden',
      overflowY: 'scroll',
      WebkitOverflowScrolling: 'touch',
      touchAction: 'pan-y',
      overscrollBehaviorY: 'contain',
      background: backdrop ? 'transparent' : (t.TEXTURE ? `${t.TEXTURE}, ${t.PAPER_BG}` : t.PAPER_BG),
      color: t.INK,
      paddingBottom: `calc(${tabBarHeight + 2}px + env(safe-area-inset-bottom, 0px))`,
      fontFamily: t.BODY,
      scrollbarWidth: 'none', msOverflowStyle: 'none',
    }}>
      <BSMastBareCtx.Provider value={reportBareMast}>
        <BSDetailBarCtx.Provider value={detailBar}>
          <BSPageBackCtx.Provider value={pageBacks}><BSMastWordCtx.Provider value={setMastWord}>{children}</BSMastWordCtx.Provider></BSPageBackCtx.Provider>
        </BSDetailBarCtx.Provider>
      </BSMastBareCtx.Provider>
    </div>
  );

  // Pinned condensed masthead — flat paper over a rule, with no fade, blur or
  // shadow (the Wall's magazine look, owner 2026-10-24). Slides in only once
  // scrolled past the page's own masthead.
  const MastCorner = (typeof window !== 'undefined' && window.BSMastCorner) || null;
  const pinBackButton = () => <BSPinBackButton run={runPinBack} />;
  const mastReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pinnedMast = mast ? (
    // ⚠ `data-bs-pinned-mast` IS AN ANCHOR, NOT DECORATION. This bar hangs OVER
    // the top of the scroller, so a page with a `position: sticky` sub-bar (the
    // Shape Kitchen menu's jump row) must offset that row by this bar's height
    // or spend the whole scroll underneath it. The attribute lets such a page
    // MEASURE the bar instead of restating its padding + row height, which a
    // safe-area inset, a notch floor or a text-size change would make wrong.
    <div ref={pinnedRef} aria-hidden={!mastCondensed} data-bs-pinned-mast="" style={{
      position: 'absolute', top: 0, left: 0, right: 0, zIndex: 60,
      // Match the in-page masthead's gutter (t.padX) AND its element rhythm — a
      // full-size corner (34) with room to breathe, so scrolling doesn't shrink
      // the bar; only its vertical padding is trimmed vs the hero.
      padding: `max(calc(12px + env(safe-area-inset-top, 0px)), var(--bs-notch-floor, 0px)) ${t.padX}px 11px`,
      background: t.PAPER_BG,
      backgroundColor: t.PAPER,
      color: t.INK,
      borderBottom: `1px solid ${t.RULE}`,
      transform: mastCondensed ? 'translateY(0)' : 'translateY(-110%)',
      opacity: mastCondensed ? 1 : 0,
      pointerEvents: mastCondensed ? 'auto' : 'none',
      transition: mastReduced ? 'none' : 'transform 200ms ease, opacity 200ms ease',
    }}>
      {/* ⚠ `!bareMast` is the whole fix for a class that cost six review rounds.
          A page that removed its own corners — because the avatar there destroys
          an unsaved draft, or navigates somewhere the page cannot render, while
          still burning a back — used to get them straight back once the reader
          scrolled 64px. Twelve surfaces were live examples, including a REQUIRED
          health-intake gate that necessarily scrolls. The page reports the fact
          by rendering a trailing-less row; this honours it. */}
      {(detailText && detailShown) ? (
        // A detail page's one line: ←, its title, and the corner. The ← is drawn in the corner's
        // 34px row and reaches 44px with negative margins, so the bar keeps its height.
        <div data-bs-detail-bar="" style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 34 }}>
          {pinBackButton()}
          <div style={{
            flex: 1, minWidth: 0, fontFamily: t.DISPLAY, fontWeight: t.W.display, fontSize: 18, lineHeight: 1.15,
            letterSpacing: '-0.02em', color: t.INK, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{detailText}</div>
          {(MastCorner && !bareMast) ? <BSMastToolPill><MastCorner /></BSMastToolPill> : null}
        </div>
      ) : (mastCondensed && pinBack) ? (
        // Any other page with a Back: the same ← at the bar's left, then the logo row. The page's own
        // ← Back has scrolled under the bar, so Back stays where it is on every page, scrolled or not.
        <div data-bs-pin-bar="" style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 34 }}>
          {pinBackButton()}
          <div style={{ flex: 1, minWidth: 0 }}><BSMastRow trailing={(MastCorner && !bareMast) ? <MastCorner /> : null} backSlot={false} /></div>
        </div>
      ) : mastWord ? (
        // Home's bar keeps SHAPE (owner, 2026-11-08): the flag's own row (BSMastWordRow), the mark and ✦ at
        // the left, the wordmark at the centre, ⌕ and ⚙ at the right, so the row the page scrolls away is
        // the row that pins.
        <div data-bs-pinned-word="">
          <BSMastWordRow word={mastWord} tools={(MastCorner && !bareMast) ? <MastCorner nora={false} /> : null} backSlot={false} />
        </div>
      ) : (
        <BSMastRow trailing={(MastCorner && !bareMast) ? <MastCorner /> : null} backSlot={false} />
      )}
    </div>
  ) : null;

  // A backdrop (e.g. cosmic night sky, radio photo) sits fixed behind the
  // scrolling content; the scroller goes transparent so it shows through.
  if (!backdrop) {
    if (!pinnedMast) return scroller;
    return (
      <div ref={pageRef} data-bs-page="" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {scroller}
        {pinnedMast}
      </div>
    );
  }
  return (
    <div ref={pageRef} data-bs-page="" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>{backdrop}</div>
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>{scroller}</div>
      {pinnedMast}
    </div>
  );
}

// Logo — two triangles, right + left pointing toward each other with vertical
// offset (right-triangle sits low, left-triangle sits high). Brand mark.
// The masthead mark in the splash's Split glass (owner, 2026-10-27: "make the triangles here on
// app the same design/look as new triangle splash page"): the two prisms, first drawn at the
// splash's still pose and turning from there, the teal one in front, in
// public/newdesign/splitGlassMark.js's denser MAST glass so they read at 16px. Their colours
// follow the paper (owner, 2026-10-28: "teal and white for dark papers"): on a dark ground, the
// splash's teal and white; on a light one, the deep teal and the page's own ink. The ground is dark
// when the theme's paper is (`dark`; a chosen ink like Blue reads on the Black paper, so the ink
// alone can't say, Codex on #2490) or when the ink handed in is light (Radio's cream mark on its own
// dark ground, whatever the paper). The prisms depend only on the ink and the ground, so they and
// their still markup are made once per pair. A colour that is not a hex (currentColor) keeps the
// flat mark.
const _bsLogoGlass = new Map();
function bsLogoGlass(c, dark = false) {
  const SG = typeof window !== 'undefined' ? window.SplitGlassMark : null;
  const m = /^#([0-9a-f]{6})$/i.exec(String(c || '').trim());
  if (!SG || typeof SG.logo !== 'function' || !m) return null;
  const n = parseInt(m[1], 16);
  const ink = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const onDark = !!dark || (0.2126 * ink[0] + 0.7152 * ink[1] + 0.0722 * ink[2]) / 255 > 0.5;
  const key = onDark ? 'dark' : m[1].toLowerCase();
  if (!_bsLogoGlass.has(key)) {
    const spec = onDark ? SG.logo([255, 255, 255], [52, 214, 197]) : SG.logo(ink, [10, 143, 135]);
    _bsLogoGlass.set(key, { spec, still: SG.render(spec, SG.STILL, SG.MAST) });
  }
  return _bsLogoGlass.get(key);
}

// The mark turns while the app is open (owner, 2026-10-28: "have them slowly rotate/spin on page
// while app is open"), a whole turn every SplitGlassMark.TURN seconds. Every mark reads one clock,
// so the masthead and the pinned bar, and the page before and after a tab change, are at the same
// angle. One frame loop draws them all, about 30 times a second, and runs only while a mark is on
// screen; it asks for no frames once none is (and none while the app is in the background).
// BEGIN bsLogoTurn
const _bsLogoTurners = new Set();
let _bsLogoRaf = 0, _bsLogoLast = -Infinity;
const _bsLogoT0 = typeof performance !== 'undefined' ? performance.now() : 0;
function _bsLogoTick(now) {
  _bsLogoRaf = 0;
  if (!_bsLogoTurners.size) return;
  if (now - _bsLogoLast >= 32) {
    _bsLogoLast = now;
    const e = (now - _bsLogoT0) / 1000;
    _bsLogoTurners.forEach((draw) => draw(e));
  }
  _bsLogoRaf = requestAnimationFrame(_bsLogoTick);
}
function bsLogoTurn(draw) {
  _bsLogoTurners.add(draw);
  if (!_bsLogoRaf) _bsLogoRaf = requestAnimationFrame(_bsLogoTick);
  return () => { _bsLogoTurners.delete(draw); };
}
// END bsLogoTurn

function BSLogo({ size = 18, color }) {
  const c = color || 'currentColor';
  const theme = useContextBS(BSContext);
  const glass = bsLogoGlass(c, !!theme && theme.isLight === false);
  const gRef = useRefBS(null);
  // Turn only while on screen (the pinned bar hidden above the page, a tab kept mounted out of
  // sight, a page scrolled past its masthead) and while reduced motion is off. The setting is
  // followed while the app stays open (Codex on #2490): turned on, the mark goes back to the still
  // pose the markup was drawn in; turned off, it turns again.
  useEffectBS(() => {
    const g = gRef.current;
    const SG = typeof window !== 'undefined' ? window.SplitGlassMark : null;
    if (!g || !glass || !SG || typeof SG.turn !== 'function' || typeof requestAnimationFrame !== 'function') return undefined;
    const draw = (e) => { g.innerHTML = SG.render(glass.spec, SG.turn(e), SG.MAST); };
    const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    let off = null;
    let onScreen = typeof IntersectionObserver !== 'function';
    const sync = () => {
      if (onScreen && !(mq && mq.matches)) { if (!off) off = bsLogoTurn(draw); return; }
      if (off) { off(); off = null; }
      if (mq && mq.matches) g.innerHTML = glass.still;
    };
    const io = onScreen ? null : new IntersectionObserver((entries) => { onScreen = entries[entries.length - 1].isIntersecting; sync(); });
    if (io) io.observe(g.ownerSVGElement || g);
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', sync); else if (mq.addListener) mq.addListener(sync); }
    sync();
    return () => {
      if (io) io.disconnect();
      if (mq) { if (mq.removeEventListener) mq.removeEventListener('change', sync); else if (mq.removeListener) mq.removeListener(sync); }
      if (off) { off(); off = null; }
    };
  }, [glass]);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 99 113"
      width={size}
      height={size * (113/99)}
      style={{
        display: 'inline-block',
        flex: '0 0 auto',
        verticalAlign: 'middle',
        overflow: 'visible',
      }}
    >
      {glass ? <g ref={gRef} dangerouslySetInnerHTML={{ __html: glass.still }} /> : (
        <>
          <polygon points="43,39 82,15 82,63" fill={c} />
          <polygon points="17,49 56,73 17,97" fill={c} />
        </>
      )}
    </svg>
  );
}

function BSLogoMask({ size = 18, color }) {
  const c = color || 'currentColor';
  const mask = 'url("/assets/shape-logo-triangles-transparent.png")';
  return (
    <span style={{
      display: 'inline-block',
      width: size,
      height: size * (113/99),
      background: c,
      WebkitMaskImage: mask,
      maskImage: mask,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
    }} />
  );
}

// Wordmark — SHAPE set in a thin, wide geometric sans (matches the brand
// wordmark — triangular A, light weight, generous tracking).
// `full` = "THE SHAPE DAILY"; default = "SHAPE".
function BSWordmark({ size = 18, color, full = false, vertical = false, align = 'left' }) {
  const t = useBS();
  const c = color || t.INK;
  const fontSize = Math.max(11, size * 0.78);
  const labelMain = full ? 'THE SHAPE DAILY' : 'SHAPE';
  // Wordmark font — Saira at very thin weight, wide tracking, uppercase.
  // Matches the Shape brand wordmark (geometric, hairline, triangular A).
  const wordFont = `'Saira', 'Space Grotesk', 'Helvetica Neue', sans-serif`;
  const wordStyle = {
    fontFamily: wordFont,
    fontWeight: 200,
    fontSize,
    letterSpacing: '0.18em',
    lineHeight: 1,
    textTransform: 'uppercase',
    color: c,
  };
  if (vertical) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start', gap: size * 0.5 }}>
        <BSLogo size={size} color={c} />
        <span style={wordStyle}>{labelMain}</span>
      </div>
    );
  }
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.45 }}>
      <BSLogo size={size} color={c} />
      <span style={wordStyle}>{labelMain}</span>
    </span>
  );
}

// Masthead — newspaper-style header with vol/no, optional title block
// THE MASTHEAD CONTRACT (owner ruling 2026-08-01): every page opens with the SAME
// row — BSLogo size 16 + "Vol. 1 · No. 1" (mono 9 / 0.12em / INK70) left, the
// search circle (34) + settings gear (34) right — at the SAME top inset. BS_MAST_TOP
// is that inset; page wrappers use it instead of a per-page literal (the old
// 42/44/46/48/50/54/60/62/64 drift). Window-exported for the role modules.
const BS_MAST_TOP = 44;
// The corner gap — the space between the search circle and the settings gear in
// the masthead's trailing cluster. Part of the same contract as BS_MAST_TOP and
// BS_MAST_TOP_CSS: the chrome owns it, the role modules read it off `window`.
// The chrome is the only module guaranteed to evaluate before every consumer
// (broadsheet/index.jsx imports it first; Radio, Calendar, Marketplace and the
// role modules all load after), so it is the only safe owner for a value the
// downstream corner clusters share.
const BS_CORNER_GAP = 9;
// THE BACK SLOT'S GEOMETRY (owner, 2026-10-31: "it needs to be in the same place on every screen if
// that screen needs to have a back button"; 2026-11-09: "Put a small back arrow to the left of logo in
// top left of screen"). The masthead row is always the corner's height, and a page's ← sits in it ahead
// of the logo, at the gutter, in a 44px target (BSBackRow → BSMastBackSlot), so it lands at one x and one
// y on every screen; tests/back-placement.test.mjs keeps hand-drawn Backs out. BS_BACK_ROW_GAP and
// BS_BACK_ROW_H are the old row's, kept for a Back with no masthead row above it and for what a page
// puts on the back row's right.
const BS_MAST_ROW_H = 34;
// The mark's size in a masthead row (owner, 2026-11-09: "make sure the icons including shape triangle logos
// in top left of masthead match the size of icons on the top right", then "the triangles in top left need to
// match icons in the top right"): at 26 the prisms paint 17px wide, as ⚙, ⌕ and ✦ do, and 24 tall (at 16
// they were 10 x 15; matched by height alone, at 18, they still read small beside the round icons). Every
// masthead row draws its mark at this size, here and in the modules' hand-built rows (window.BS_MAST_LOGO).
const BS_MAST_LOGO = 26;
// The masthead's ← (BSBackButton compact, and the pinned bar's BSPinBackButton): 22px paints it 16px wide,
// in step with the mark and the tools.
const BS_MAST_ARROW = 22;
const BS_BACK_ROW_GAP = 4;
const BS_BACK_ROW_H = 44;
// The same inset as a CSS value, and the NATIVE CONTRACT it encodes:
//
//   The WebView is NOT host-inset on either platform — it spans the whole
//   window, under the notch/Dynamic Island. On iOS, @capacitor/ios makes the
//   WKWebView the view controller's root view (`view = webView`), and
//   `ios.contentInset: 'automatic'` in capacitor.config.ts only sets the SCROLL
//   VIEW's contentInsetAdjustmentBehavior — it never moves the WebView frame
//   (and with `html,body,#root { height:100%; overflow:hidden }` the web view's
//   own scroll view isn't vertically scrollable, so `.automatic` degenerates to
//   `.scrollableAxes` and applies no vertical inset either). On Android,
//   `android.adjustMarginsForEdgeToEdge` defaults to "disable" while
//   targetSdkVersion 35 forces edge-to-edge, so no margins are applied there
//   either.
//
//   Therefore the layout MUST inset itself, and env() is the only thing that
//   knows the real device inset. It is live here because mobile-app/index.html
//   ships `viewport-fit=cover` — the decisive precondition. Without it env()
//   would resolve to a hard 0 and a flat 44px would be correct; with it, env()
//   reports the true inset (44-47pt on notch devices, 59-62pt on Dynamic Island
//   devices) even under `contentInset`, because viewport-fit=cover stops WebKit
//   treating the safe area as an obscured inset.
//
//   A flat 44px would start this row's 34px circles at y=44 — inside the
//   Dynamic Island region (its pill runs roughly y=11..48) on iPhone 14 Pro /
//   15 / 16, and flush with zero clearance on 12/13/14.
//
//   N = 12 is not arbitrary: the PINNED condensing masthead below (BSPage's
//   scroll-pinned strip) renders the SAME row — logo + Vol·No + corners — in the
//   same visual slot and already uses `calc(12px + env(safe-area-inset-top))`.
//   Matching N means the two rows clear the hardware by the same margin, so the
//   row does not shift horizontally-adjacent to the notch as the strip slides in.
//   ⚠ They are NOT identical in total, and that is deliberate: the pinned strip
//   carries no 44px floor (it is the deliberately-trimmed scrolled state), so on
//   cutout-less hardware where env() is 0 the static row sits at 44 and the strip
//   at 12. They converge only once env() ≥ 32px. Don't "fix" that by adding the
//   floor to the strip — the trim is the point of the condensed state.
//
//   The three terms, and why each is needed:
//     - `44px`            — the floor. Android reports the DISPLAY CUTOUT, which
//                           is 0 on cutout-less phones, so without this the row
//                           would sit flush to the screen edge there.
//     - `env(...) + 12px` — the device truth on iOS notch/Island hardware, and
//                           the value that matches the pinned strip.
//     - `--bs-notch-floor`— set ONLY by the desktop phone-frame preview (46px,
//                           BSDetailHeader's proven clearance under the DRAWN
//                           notch). Native never sets it, so it falls back to 0.
//
//   One expression is therefore correct everywhere: on device it resolves to the
//   real safe area (never less than 44), and in the desktop preview — where env()
//   is 0 because there is no physical inset — it floors to 46 so no masthead
//   rides under the drawn notch.
//
//   Use this for padding; use BS_MAST_TOP (the number) only for arithmetic, and
//   never as a bare `${BS_MAST_TOP}px` inset on a live surface.
const BS_MAST_TOP_CSS = `max(${BS_MAST_TOP}px, calc(env(safe-area-inset-top, 0px) + 12px), var(--bs-notch-floor, 0px))`;
// Where the ← falls, for a screen with no masthead row of its own that places its Back absolutely (the
// sign-in and coach-application screens): the masthead row's top, at the gutter, where every app page
// draws its ← ahead of the logo (owner, 2026-11-09). They draw it compact, as the masthead does.
const BS_BACK_SLOT_TOP_CSS = BS_MAST_TOP_CSS;

// ⚠ THE MASTHEAD'S TOOLS RIDE IN ONE SLIM PILL ON EVERY PAGE (owner, 2026-11-04, of masthead B:
// "leave the bubble just make it more condensed, not as thick. tighter around icons", then "make sure
// this part of the masthead stays present on every page and stays visible as you scroll down page" and
// "make sure this new masthead applies to both coaches and members profile"). Every top row draws its
// tools through this: BSMastRow (and so the pinned bar and BSDetailHeader), BSMasthead, BSPageHeader,
// the flag, and the hand-built rows (the profiles, Nora's page, sheets). The Shape wordmark stays on
// Home alone ("the club shape part of masthead should only be on home page"), and there ✦ sits beside the
// mark, the pill holding ⌕ and ⚙ (BSMastWordRow, owner 2026-11-08). The pill is 30px tall
// and sits 6px inside the outer buttons; each button keeps a 44px tap target past the pill's edge.
// `ink` is the row's own ink where it sits on a photo or a band (a hex).
const BS_MAST_PILL_CSS = '[data-bs-mast-tools] button{min-width:44px;min-height:44px;margin:0!important}[data-bs-mast-tools]>*{gap:0!important}';
function bsMastPillCss() {
  if (typeof document === 'undefined' || document.getElementById('bs-mast-pill-css')) return;
  const el = document.createElement('style');
  el.id = 'bs-mast-pill-css';
  el.textContent = BS_MAST_PILL_CSS;
  document.head.appendChild(el);
}
function bsMastInkRgb(ink, t) {
  const h = typeof ink === 'string' ? ink.replace('#', '') : '';
  const x = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  if (/^[0-9a-f]{6}$/i.test(x)) { const n = parseInt(x, 16); return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`; }
  return t.inkRGB || (t.isLight ? '15,14,12' : '244,237,224');
}
function BSMastToolPill({ children, ink = null }) {
  const t = useBS();
  React.useEffect(() => { bsMastPillCss(); }, []);
  if (children == null || children === false) return null;
  const rgb = bsMastInkRgb(ink, t);
  return (
    <span data-bs-mast-pill="" style={{
      display: 'flex', alignItems: 'center', flexShrink: 0, height: 30, borderRadius: 999,
      border: `1px solid rgba(${rgb},0.12)`, background: `rgba(${rgb},0.05)`,
      backdropFilter: 'blur(12px) saturate(160%)', WebkitBackdropFilter: 'blur(12px) saturate(160%)',
    }}><span data-bs-mast-tools="" style={{ display: 'flex', alignItems: 'center', margin: '0 -6px' }}>{children}</span></span>
  );
}

// HOME'S MASTHEAD ROW, at the top of the page and on the pinned bar alike (owner, 2026-11-08: "Make the
// shape logo in the masthead like this even when scrolled all the way to the top. And reorganize the
// masthead so the shape logo fits cleanly in the center", then "move noras icon to the right of shape
// triangles in top left"; idea 3 of three): the mark and ✦ at the left, the wordmark at the true centre
// of the row, ⌕ and ⚙ in the pill at the right. The two sides are near the same width (about 60 and
// 78px), so the wordmark is placed at the row's centre, not between them, and takes the room both sides
// leave: up to 116px, giving way on a narrow phone rather than running under either side. `word` is the
// page's wordmark element; `tools` the right side's buttons (without ✦), or null on a page with no corner.
// ⚠ The ✦ is read from the window at render (BSNoraCorner lives in the client module), like the pinned
// bar's MastCorner, and the side reserve (BS_MAST_SIDE) assumes a two-button pill: a third tool at the
// right needs a wider reserve, or the wordmark runs under it.
const BS_MAST_SIDE = 90; // the pill (78px) and the row's 12px gap
function BSMastWordRow({ word, tools, backSlot = true }) {
  const t = useBS();
  const Nora = typeof window !== 'undefined' ? window.BSNoraCorner : null;
  return (
    <div data-bs-mast-word-row="" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: BS_MAST_ROW_H }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {backSlot ? <BSMastBackSlot /> : null}
        <BSLogo size={BS_MAST_LOGO} color={t.INK} />
        {Nora ? <Nora bare /> : null}
      </span>
      {word ? (
        <div data-bs-mast-word="" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: `min(116px, calc(100% - ${2 * BS_MAST_SIDE}px))`, pointerEvents: 'none' }}>
          {React.cloneElement(word, { style: { ...(word.props.style || {}), margin: 0, width: '100%' } })}
        </div>
      ) : null}
      {tools ? <BSMastToolPill>{tools}</BSMastToolPill> : null}
    </div>
  );
}

// The wordmark masthead of member Home and coach Today (`layout`): the Shape wordmark and its
// tools. The wordmark element is the page's own (shape-wordmark.svg); the layout sets only its
// width and place.
function BSMastLayout({ layout, title, trailing, onBack }) {
  const t = useBS();
  // The flag hands its wordmark to the pinned bar (BSMastWordCtx), so SHAPE stays on screen when the
  // page scrolls. Re-sent only when the image or its paper filter changes, and taken back on unmount.
  const reportWord = React.useContext(BSMastWordCtx);
  const wordEl = layout === 'flag' && React.isValidElement(title) ? title : null;
  const wordSrc = wordEl ? wordEl.props.src : null;
  const wordFilter = wordEl && wordEl.props.style ? wordEl.props.style.filter : null;
  useEffectBS(() => {
    if (!reportWord || !wordEl) return undefined;
    reportWord(wordEl);
    return () => reportWord(null);
  }, [reportWord, wordSrc, wordFilter]);
  // THE FLAG — the mark and ✦ at the left, the wordmark centred in the same row, the tools in a slim pill
  // at the right (BSMastWordRow, the pinned bar's row too), and nothing under it: no dateline and no
  // hairlines (owner, 2026-11-09, of the day between double rules: "also just remove this"). No rule
  // closes it: the ticker under it follows straight on (owner, 2026-11-04: "remove this border line abobe
  // the ticker on home page for all profiles"); 8px under the row keeps the ticker off the tools' pill. No
  // background either: the row stands on the page's own paper (owner, 2026-11-09: "if theres a background
  // in the top part of screen/masthead lets remove that"; it was a diagonal pinstripe fading down).
  return (
    <div data-bs-mast-layout="flag" style={{ position: 'relative', overflow: 'hidden', padding: `${BS_MAST_TOP_CSS} ${t.padX}px 8px` }}>
      <BSMastWordRow word={wordEl} tools={trailing || null} />
      {onBack && <BSBackRow onBack={onBack} />}
    </div>
  );
}

function BSMasthead({ vol = 'Vol. 1', no = 'No. 1', title, leftKicker, rightKicker, trailing, onBack = null, showDoubleRule = true, thinRule = false, noRule = false, noTopRule = false, titleSize = 36, compact = false, layout = null }) {
  const t = useBS();
  useBSReportBareMast(trailing == null);
  if (layout) return <BSMastLayout layout={layout} title={title} trailing={trailing} onBack={onBack} />;
  const inkRgb = t.inkRGB || (t.isLight ? '15,14,12' : '244,237,224');
  // No background behind a title masthead: no pinstripes, dot wash, vignette or tint (owner, 2026-11-09: "if
  // theres a background in the top part of screen/masthead lets remove that"). Its rules stay.
  return (
    <div style={{
      padding: `${BS_MAST_TOP_CSS} ${t.padX}px ${title ? (compact ? 11 : 18) : 14}px`,
      borderBottom: noRule ? 0 : (thinRule ? `1px solid ${t.INK}` : (title ? `3px solid ${t.INK}` : `2px solid ${t.INK}`)),
      position: 'relative', overflow: 'hidden',
    }}>
      {title && (
        <>
          {/* Top hairline — single thin rule (suppressed when noRule/noTopRule, e.g. the feed + home) */}
          {!noRule && !noTopRule && <div aria-hidden style={{
            position: 'absolute', left: 0, right: 0, top: 23, height: 1,
            background: `rgba(${inkRgb},0.5)`,
          }} />}
          {/* Bottom double-rule strip */}
          {showDoubleRule && <div aria-hidden style={{
            position: 'absolute', left: 0, right: 0, bottom: 0, height: 4,
            borderTop: `1px solid ${t.INK}`, borderBottom: `1px solid ${t.INK}`,
            background: t.PAPER_BG,
          }} />}
        </>
      )}

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: BS_MAST_ROW_H, marginBottom: title ? (compact ? 4 : 10) : 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <BSMastBackSlot />
          <BSLogo size={BS_MAST_LOGO} color={t.INK} />
        </div>
        <BSMastToolPill>{trailing}</BSMastToolPill>
      </div>

      {/* ← Back: a small ← ahead of the logo in the row above (BSBackRow, owner 2026-11-09). */}
      {onBack && <BSBackRow onBack={onBack} style={{ position: 'relative', zIndex: 1, marginBottom: title ? 2 : 0 }} />}

      {title && (
        <div style={{
          fontFamily: t.DISPLAY, fontWeight: t.W.display,
          fontSize: titleSize, lineHeight: 0.92, letterSpacing: '-0.035em',
          color: t.INK, position: 'relative', zIndex: 1,
        }}>{title}</div>
      )}

      {(leftKicker || rightKicker) && (
      <div style={{
        marginTop: title ? (compact ? 7 : 14) : 8, paddingTop: compact ? 8 : 10, borderTop: `1px solid ${t.RULE}`,
        display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 1,
        fontFamily: t.MONO, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: t.INK70,
      }}>
        <span>{leftKicker}</span>
        <span>{rightKicker}</span>
      </div>
      )}
    </div>
  );
}

// The standing masthead row — SHAPE logo + "Vol. 1 · No. 1" (+ optional right
// tools). This strip opens EVERY page; BSMasthead/BSPageHeader embed their own
// copy, so reach for this on screens with fully custom headers.
// ⚠ ONE HEIGHT, CORNER OR NOT (owner, 2026-10-31: the back "needs to be in the same place on every
// screen"). A row with no corner was the logo's 16px, so the back under it sat 18px higher than on a
// page with the 34px corner. minHeight is the corner's, so the back row lands at one y everywhere.
// `ink` is for a dark ground of the page's own (a photo, the meal band); it defaults to the theme's.
// `backSlot={false}` on a pinned bar, which draws its own ← (BSPinBackButton) ahead of this row.
function BSMastRow({ trailing = null, size = BS_MAST_LOGO, style = null, ink = null, backSlot = true }) {
  const t = useBS();
  useBSReportBareMast(trailing == null);
  return (
    <div data-bs-mast-row="" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: BS_MAST_ROW_H, ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {backSlot ? <BSMastBackSlot /> : null}
        <BSLogo size={size} color={ink || t.INK} />
      </div>
      <BSMastToolPill ink={ink}>{trailing}</BSMastToolPill>
    </div>
  );
}

// Compact page header (non-masthead, for inner tabs)
// `backTrailing` rides the right of the back row (as an eyebrow does on BSBackRow), so a page can lift a
// control up beside its ← without moving the ← (the calendar's Month | Weeks, owner 2026-11-04: "move the
// calendar higher on page").
function BSPageHeader({ vol = 'Vol. 1', no = 'No. 1', kicker, title, trailing, onBack = null, titleSize = 34, backTrailing = null }) {
  const t = useBS();
  useBSReportBareMast(trailing == null);
  return (
    <div style={{ padding: `${BS_MAST_TOP_CSS} ${t.padX}px 14px` }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: BS_MAST_ROW_H }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <BSMastBackSlot />
          <BSLogo size={BS_MAST_LOGO} color={t.INK} />
        </div>
        <BSMastToolPill>{trailing}</BSMastToolPill>
      </div>
      {/* ← Back: a small ← ahead of the logo in the row above (BSBackRow); `backTrailing` stays under it. */}
      {onBack && <BSBackRow onBack={onBack} trailing={backTrailing} />}
      {kicker && (
        <div style={{ marginTop: 10, fontFamily: t.MONO, fontSize: 9.5, letterSpacing: '0.22em', textTransform: 'uppercase', color: t.ACCENT, fontWeight: 600 }}>
          {kicker}
        </div>
      )}
      {title && (
        <div style={{
          fontFamily: t.DISPLAY, fontWeight: t.W.display,
          fontSize: titleSize, lineHeight: 0.92, letterSpacing: '-0.035em',
          color: t.INK, marginTop: 8,
        }}>{title}</div>
      )}
    </div>
  );
}

// Renders a styled (serif / script) avatar monogram as SVG and centres it by
// its REAL rendered geometry (getBBox) — i.e. the actual ink, not the font's
// line-box metrics — so any typeface (incl. script faces whose capitals sit
// high, or whatever the browser falls back to) lands dead-centre on both axes.
// Re-measures once web fonts finish loading.
function BSAvatarGlyph({ init, size, fontFamily, fontStyle, fontWeight, fontSize, color, skew }) {
  const ref = React.useRef(null);
  const [shift, setShift] = React.useState(null);
  React.useLayoutEffect(() => {
    let cancelled = false, raf = 0;
    const measure = () => {
      const el = ref.current;
      if (cancelled || !el || typeof el.getBBox !== 'function') return;
      try {
        const b = el.getBBox();
        if (b && isFinite(b.x) && isFinite(b.y) && b.width > 0 && b.height > 0) {
          setShift({ x: size / 2 - (b.x + b.width / 2), y: size / 2 - (b.y + b.height / 2) });
        }
      } catch (e) {}
    };
    measure();
    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(() => { raf = requestAnimationFrame(measure); }).catch(() => {});
    }
    return () => { cancelled = true; if (raf) cancelAnimationFrame(raf); };
  }, [init, fontFamily, fontStyle, fontWeight, fontSize, size]);
  const C = size / 2;
  const dx = shift ? shift.x : 0;
  const dy = shift ? shift.y : 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" focusable="false" style={{ display: 'block', overflow: 'visible' }}>
      <text
        ref={ref}
        x={C} y={C}
        textAnchor="middle"
        dominantBaseline="central"
        transform={`translate(${dx} ${dy})${skew ? ` skewX(-11)` : ''}`}
        fill={color}
        style={{ fontFamily, fontStyle, fontWeight, fontSize: `${fontSize}px`, letterSpacing: '0' }}
      >{init}</text>
    </svg>
  );
}

// Avatar — circular (or soft-square) bubble with mono / serif / cursive initials
function BSAvatar({ init = 'A', size = 32, fill, ink, onClick, round = true, glow = false, serif = false, cursive = false }) {
  const t = useBS();
  const bg = fill || t.INK;
  const fontFamily = cursive ? "'Snell Roundhand', 'Apple Chancery', 'Brush Script MT', cursive" : serif ? t.DISPLAY : t.MONO;
  const fontStyle = (serif || cursive) ? 'italic' : 'normal';
  const fontSize = cursive ? Math.round(size * 0.46) : serif ? Math.round(size * 0.5) : size * 0.42;
  const fontWeight = cursive ? 600 : 700;
  const styled = serif || cursive;
  return (
    <button onClick={onClick} style={{
      width: size, height: size,
      background: bg, color: ink || t.PAPER,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily, fontStyle, fontSize, fontWeight,
      lineHeight: 1,
      border: 0, padding: 0, cursor: onClick ? 'pointer' : 'default',
      letterSpacing: styled ? '0' : '-0.02em',
      borderRadius: round ? '50%' : t.RADIUS_SM,
      boxShadow: glow ? `0 0 22px ${bg}5e, 0 0 0 4px ${bg}26` : 'none',
    }}>{styled
      // Styled monograms (script/serif) are SVG-centred by their real geometry.
      ? <BSAvatarGlyph init={init} size={size} fontFamily={fontFamily} fontStyle={fontStyle} fontWeight={fontWeight} fontSize={fontSize} color={ink || t.PAPER} skew={serif} />
      : init}</button>
  );
}

// Eyebrow — mono uppercase tracked label
function BSEyebrow({ children, color, weight = 600 }) {
  const t = useBS();
  return (
    <span style={{
      fontFamily: t.MONO, fontSize: 9.5, letterSpacing: '0.22em',
      textTransform: 'uppercase', color: color || t.INK70, fontWeight: weight,
    }}>{children}</span>
  );
}

// Section header bar — "▍ TITLE" + right-side meta
function BSSection({ title, meta, kicker, color }) {
  const t = useBS();
  return (
    <div style={{
      padding: `${t.sectGap}px ${t.padX}px 10px`,
      display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10,
    }}>
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        fontFamily: t.DISPLAY, fontWeight: 700, fontSize: 11, letterSpacing: '0.18em',
        textTransform: 'uppercase', color: color || t.INK,
      }}>
        ▍ {title}
      </span>
      {kicker && (
        <span style={{ fontFamily: t.MONO, fontSize: 9.5, color: t.INK50, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
          {kicker}
        </span>
      )}
      {meta && (
        <span style={{ fontFamily: t.MONO, fontSize: 9.5, color: t.INK50, letterSpacing: '0.16em', textTransform: 'uppercase', marginLeft: 'auto' }}>
          {meta}
        </span>
      )}
    </div>
  );
}

// Slab — full-bleed block with top/bottom rules, used for headline content
function BSSlab({ children, tinted, accent, padded = true }) {
  const t = useBS();
  return (
    <div style={{
      margin: `0 ${t.padX}px 10px`,
      padding: padded ? '15px 16px 17px' : 0,
      background: accent ? accent : (tinted ? t.SURFACE_STRONG : t.SURFACE),
      border: `1px solid ${t.SURFACE_BORDER}`,
      borderRadius: t.RADIUS_LG,
      boxShadow: t.ELEVATION_SOFT,
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
    }}>{children}</div>
  );
}

// Cell — bordered rectangle, like a box advert
function BSCell({ children, dark, accent, onClick, style }) {
  const t = useBS();
  const bg = dark ? t.INK : (accent || t.SURFACE);
  const fg = dark ? t.PAPER : t.INK;
  return (
    <div onClick={onClick} style={{
      padding: 14, border: `1px solid ${dark ? t.INK : t.SURFACE_BORDER}`,
      background: bg, color: fg, cursor: onClick ? 'pointer' : 'default',
      borderRadius: t.RADIUS_LG,
      boxShadow: dark ? 'none' : t.ELEVATION_SOFT,
      backdropFilter: dark ? 'none' : 'blur(14px)',
      WebkitBackdropFilter: dark ? 'none' : 'blur(14px)',
      ...style,
    }}>{children}</div>
  );
}

// Tag — mono pill (filled rectangle, not rounded)
function BSTag({ children, color, dark }) {
  const t = useBS();
  const bg = color || t.INK;
  return (
    <span style={{
      fontFamily: t.MONO, fontSize: 9, letterSpacing: '0.18em',
      color: t.PAPER, background: bg, padding: '4px 7px', textTransform: 'uppercase', fontWeight: 700,
      display: 'inline-block', lineHeight: 1.3,
      borderRadius: 999,
    }}>{children}</span>
  );
}

// Tabular row inside a "stock listing"
function BSRow({ time, tag, tagColor, title, sub, state, onClick, last }) {
  const t = useBS();
  const done = state === 'done';
  const next = state === 'next';
  return (
    <div onClick={onClick} style={{
      display: 'grid', gridTemplateColumns: '52px 40px 1fr',
      alignItems: 'center', gap: 10, padding: `${t.rowY}px 0`,
      borderBottom: last ? 0 : `1px solid ${t.HAIR}`,
      opacity: done ? 0.4 : 1,
      background: next ? `${t.ACCENT}10` : 'transparent',
      marginLeft: next ? -8 : 0, marginRight: next ? -8 : 0,
      paddingLeft: next ? 8 : 0, paddingRight: next ? 8 : 0,
      borderRadius: next ? t.RADIUS_SM : 0,
      cursor: onClick ? 'pointer' : 'default',
    }}>
      <span style={{
        fontFamily: t.MONO, fontSize: 12, color: next ? t.ACCENT : t.INK,
        letterSpacing: '-0.01em', fontWeight: next ? 700 : 500,
        fontVariantNumeric: 'tabular-nums',
      }}>{time}</span>
      {tag && (
        <span style={{
          fontFamily: t.MONO, fontSize: 9, letterSpacing: '0.16em',
          color: t.PAPER, background: tagColor || t.INK,
          padding: '2px 4px', textTransform: 'uppercase', fontWeight: 700,
          textAlign: 'center', justifySelf: 'start',
          borderRadius: t.RADIUS_SM,
        }}>{tag}</span>
      )}
      {!tag && <span />}
      <div style={{ minWidth: 0 }}>
        <div style={{
          fontFamily: t.BODY, fontSize: 14, fontWeight: next ? 700 : 500, color: t.INK,
          letterSpacing: '-0.01em', lineHeight: 1.15,
          textDecoration: done ? 'line-through' : 'none', textDecorationThickness: '1.5px',
        }}>{title}</div>
        {sub && (
          <div style={{
            fontFamily: t.MONO, fontSize: 9.5, color: t.INK50, marginTop: 2,
            letterSpacing: '0.06em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{sub}</div>
        )}
      </div>
    </div>
  );
}

// Big numeric headline ("LEAD")
function BSHeadlineNumber({ sign = '', value, unit, color, size }) {
  const t = useBS();
  const n = size || t.headlineHero;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 4 }}>
      {sign && (
        <span style={{ fontFamily: t.DISPLAY, fontSize: n * 0.18, fontWeight: 600, color: t.INK50, marginTop: n * 0.13 }}>
          {sign}
        </span>
      )}
      <span style={{
        fontFamily: t.DISPLAY, fontSize: n, fontWeight: t.W.display,
        lineHeight: 0.85, letterSpacing: '-0.06em', color: color || t.INK,
        fontVariantNumeric: 'tabular-nums',
      }}>{value}</span>
      {unit && (
        <span style={{ fontFamily: t.MONO, fontSize: 11, color: t.INK70, letterSpacing: '0.12em', marginTop: n * 0.085, marginLeft: 4 }}>
          {unit}
        </span>
      )}
    </div>
  );
}

// Ticker — black bar with scrolling content. Thin (owner, 2026-11-04: "thin this bar slightly, make a
// little more narrow"): 5px above and below the line (from 8), its notch 9px.
// Halftone "image placeholder" — duotone CSS pattern, no real photo needed
function BSHalftone({ height = 180, accent, pattern = 'dots' }) {
  const t = useBS();
  const c1 = t.INK;
  const c2 = accent || t.ACCENT;
  const bg = pattern === 'dots'
    ? `radial-gradient(circle at 25% 25%, ${c1} 0%, ${c1} 22%, transparent 23%),
       radial-gradient(circle at 75% 75%, ${c1} 0%, ${c1} 22%, transparent 23%),
       radial-gradient(circle at 75% 25%, ${c1} 0%, ${c1} 12%, transparent 13%),
       radial-gradient(circle at 25% 75%, ${c1} 0%, ${c1} 12%, transparent 13%),
       linear-gradient(135deg, ${c2} 0%, ${c2} 100%)`
    : `repeating-linear-gradient(45deg, ${c1} 0 2px, transparent 2px 6px), linear-gradient(${c2}, ${c2})`;
  return (
    <div style={{
      height,
      backgroundImage: bg,
      backgroundSize: pattern === 'dots' ? '12px 12px, 12px 12px, 12px 12px, 12px 12px, 100% 100%' : 'auto',
      border: `1px solid ${t.INK}`,
    }} />
  );
}

// Tab bar — a floating glass capsule, icons only; the selected tab's icon filled
// Tab icons — monochrome, inherit color via currentColor. Line art, or `filled`
// for the selected tab (Instagram's way); `cut` is the colour a filled icon's
// inner marks are drawn in (the surface it sits on).
// 'market' is the member's Coaches tab (owner, 2026-11-09: a sixth tab between Eat and Chat), drawn as a coach's
// megaphone (owner, 2026-11-10: "go with 6", of ten drawings; it was a whistle).
const BS_TAB_ICON_KEYS = new Set(['home', 'train', 'eat', 'market', 'chat', 'store', 'me', 'today', 'clients', 'programs', 'plans']);
// Each filled icon's optical nudge in the selected tab's gem, in px at 24 (owner, 2026-10-24: "make sure
// the emojis are centered in the black shape"). A glyph's painted weight sits off its box's centre: the
// house's walls under its roof, the bubble above its tail, the apple left of its leaf, the second person
// beside the first. Measured as the centroid of each icon's pixels in the gem on the built app; the
// nudge puts that centroid on the gem's centre. Programs and Plans measure centred.
const BS_TAB_ICON_NUDGE = { home: [0, -1.25], train: [0.5, 0], eat: [1, 0.5], market: [0.75, -0.5], chat: [-0.5, 1.75], today: [0, -1], clients: [1.75, -1.25] };
function BSTabIcon({ name, size = 22, weight = 1.7, filled = false, cut = 'transparent' }) {
  const nudge = filled ? BS_TAB_ICON_NUDGE[name] : null;
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: weight, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
    style: nudge ? { transform: `translate(${(nudge[0] * size) / 24}px, ${(nudge[1] * size) / 24}px)` } : undefined };
  const F = { fill: 'currentColor' };
  if (filled) {
    switch (name) {
      case 'home': return <svg {...p}><path {...F} d="M12 3 3.5 10.1V20.2c0 .4.4.8.8.8H9.6v-5.4h4.8V21h5.3c.4 0 .8-.4.8-.8V10.1z" /></svg>;
      case 'train': return <svg {...p} stroke="none"><g {...F}><rect x="2.8" y="8.4" width="2.6" height="7.2" rx="1" /><rect x="5.9" y="6.4" width="2.8" height="11.2" rx="1" /><rect x="15.3" y="6.4" width="2.8" height="11.2" rx="1" /><rect x="18.6" y="8.4" width="2.6" height="7.2" rx="1" /><rect x="8.4" y="10.8" width="7.2" height="2.4" rx=".6" /></g></svg>;
      case 'eat': return <svg {...p}><path {...F} d="M12 8c-1-2-4-2.4-5.6-.9C4 8.8 4.6 13 7 16.4c1 1.4 1.9 1.9 2.7 1.5.8-.4 1.8-.4 2.6 0 .8.4 1.7-.1 2.7-1.5 2.4-3.4 3-7.6.6-9.3C16 5.6 13 6 12 8Z" /><path d="M12 8c0-1.8 1-3.2 3-3.7" /></svg>;
      case 'market': return <svg {...p}><path {...F} d="M3.6 9.6h3.6L16.6 4.8v14l-9.4-4.4H3.6z" /><path d="M7.4 14.4l1.3 4.6h2.3l-1-3.4" /><path d="M19.4 9.6a3.4 3.4 0 0 1 0 4.8" /></svg>;
      case 'chat': return <svg {...p}><path {...F} d="M4.5 5.5h15v10h-10l-4 3.5v-3.5h-1z" /></svg>;
      case 'store': return <svg {...p}><path {...F} d="M5.5 8h13l-1 11.5h-11z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>;
      case 'me': return <svg {...p}><circle {...F} cx="12" cy="8.2" r="3.4" /><path {...F} d="M5.6 20c0-3.5 3-5.5 6.4-5.5S18.4 16.5 18.4 20z" /></svg>;
      case 'today': return <svg {...p}><path {...F} d="M4.5 6.5h15v13h-15z" /><path stroke={cut} d="M5.5 10.5h13" /><path d="M8.5 4v4M15.5 4v4" /><circle cx="12" cy="15" r="1.5" fill={cut} stroke="none" /></svg>;
      case 'clients': return <svg {...p}><circle {...F} cx="9" cy="8.4" r="2.9" /><path {...F} d="M3.6 19c0-3 2.4-4.7 5.4-4.7s5.4 1.7 5.4 4.7z" /><path d="M16 6.1a2.8 2.8 0 0 1 0 5.4" /><path d="M17.2 14.5c2.2.5 3.5 2 3.5 4.4" /></svg>;
      case 'programs':
      case 'plans': return <svg {...p}><path {...F} d="M6.5 5.5h11v14h-11z" /><path d="M9.2 5.5V4.2h5.6v1.3" /><path stroke={cut} d="M9 10h6M9 13.5h6M9 17h4" /></svg>;
      default: return null;
    }
  }
  switch (name) {
    case 'home': return <svg {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9.5V20h13V9.5" /></svg>;
    case 'train': return <svg {...p}><path d="M4 9v6M7 7.5v9M17 7.5v9M20 9v6M7 12h10" /></svg>;
    case 'eat': return <svg {...p}><path d="M12 8c-1-2-4-2.4-5.6-.9C4 8.8 4.6 13 7 16.4c1 1.4 1.9 1.9 2.7 1.5.8-.4 1.8-.4 2.6 0 .8.4 1.7-.1 2.7-1.5 2.4-3.4 3-7.6.6-9.3C16 5.6 13 6 12 8Z" /><path d="M12 8c0-1.8 1-3.2 3-3.7" /></svg>;
    case 'market': return <svg {...p}><path d="M3.8 9.8h3.4L16.5 5v13.6l-9.3-4.4H3.8z" /><path d="M7.4 14.4l1.3 4.6h2.3l-1-3.4" /><path d="M19.4 9.6a3.4 3.4 0 0 1 0 4.8" /></svg>;
    case 'chat': return <svg {...p}><path d="M4.5 5.5h15v10h-10l-4 3.5v-3.5h-1z" /></svg>;
    case 'store': return <svg {...p}><path d="M5.5 8h13l-1 11.5h-11z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>;
    case 'me': return <svg {...p}><circle cx="12" cy="8.2" r="3.3" /><path d="M5.6 20c0-3.5 3-5.5 6.4-5.5S18.4 16.5 18.4 20" /></svg>;
    case 'today': return <svg {...p}><path d="M4.5 6.5h15v13h-15z" /><path d="M4.5 10.5h15" /><path d="M8.5 4v4M15.5 4v4" /><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none" /></svg>;
    case 'clients': return <svg {...p}><circle cx="9" cy="8.4" r="2.8" /><path d="M3.6 19c0-3 2.4-4.7 5.4-4.7s5.4 1.7 5.4 4.7" /><path d="M16 6.1a2.8 2.8 0 0 1 0 5.4" /><path d="M17.2 14.5c2.2.5 3.5 2 3.5 4.4" /></svg>;
    case 'programs':
    case 'plans': return <svg {...p}><path d="M6.5 5.5h11v14h-11z" /><path d="M9.2 5.5V4.2h5.6v1.3" /><path d="M9 10h6M9 13.5h6M9 17h4" /></svg>;
    default: return null;
  }
}

// ── Instrument plate — the boxy design signature ─────────────────────────────
// Clipped top-right corner (two stacked clip layers fake the border, since a
// real border gets eaten by clip-path), hard accent spine, optional pulsing
// status tick + corner bracket. Two-tier rule: plates dress LIVE/ACTIONABLE
// surfaces (heroes, up-next cards, stat tiles, CTAs); quiet rounded cards stay
// for forms/sheets/lists, and chat bubbles stay round.
function BSPlate({ c, notch = 12, spine = 3, tick = false, bracket = false, pad = '14px 16px', style, onClick, onKeyDown, tabIndex, role, ariaLabel, children }) {
  const t = useBS();
  const clip = (n) => `polygon(0 0, calc(100% - ${n}px) 0, 100% ${n}px, 100% 100%, 0 100%)`;
  return (
    <div onClick={onClick} onKeyDown={onKeyDown} tabIndex={tabIndex} role={role} aria-label={ariaLabel} style={{ position: 'relative', ...(onClick ? { cursor: 'pointer' } : null), ...style }}>
      <div aria-hidden style={{ position: 'absolute', inset: 0, clipPath: clip(notch + 1), background: `${c}77` }} />
      <div aria-hidden style={{ position: 'absolute', inset: 1.25, clipPath: clip(notch), background: `linear-gradient(165deg, ${c}1f, ${c}06 45%, ${t.PAPER2} 90%), ${t.PAPER}` }} />
      {spine > 0 && <div aria-hidden style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: spine, background: c }} />}
      {tick && <div aria-hidden style={{ position: 'absolute', left: 8, top: 16, width: 6, height: 6, borderRadius: 1.5, background: c, boxShadow: `0 0 9px ${c}`, animation: 'bsPlatePulse 2.6s ease-in-out infinite' }} />}
      {bracket && <div aria-hidden style={{ position: 'absolute', right: 6, bottom: 6, width: 8, height: 8, borderRight: `1.5px solid ${c}`, borderBottom: `1.5px solid ${c}`, opacity: 0.65 }} />}
      <div style={{ position: 'relative', padding: pad }}>{children}</div>
      {tick && <style>{`@keyframes bsPlatePulse { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }`}</style>}
    </div>
  );
}

function BSTabBar({ tabs, active, onChange }) {
  const t = useBS();
  // Chat-tab unread badge — read from the app-wide ShapeUnread manager (the tab
  // bar is always mounted, so this is where we start + watch it).
  const [chatUnread, setChatUnread] = React.useState(() => (window.ShapeUnread?.total?.() || 0));
  React.useEffect(() => {
    // Signed in → live unread; logged out → demo seed so the badge still shows.
    const loggedIn = !!(window.ShapeAuth?.getCachedState?.().user?.id);
    if (loggedIn) window.ShapeUnread?.start?.();
    else window.ShapeUnread?.seedDemo?.();
    const off = window.ShapeUnread?.onChange?.(() => setChatUnread(window.ShapeUnread?.total?.() || 0));
    setChatUnread(window.ShapeUnread?.total?.() || 0);
    return () => { try { off && off(); } catch (e) {} };
  }, []);
  // The member's own face on the Me tab, as Instagram puts it there. The face lives in the client
  // module, so it is read from window at render time, and the tab re-renders when the identity
  // changes (a new photo, a sign-in); without it (a coach bundle on its own) the Me tab is its icon.
  const [, setIdentityTick] = React.useState(0);
  React.useEffect(() => {
    const bump = () => setIdentityTick((n) => n + 1);
    window.addEventListener('shape:identity', bump);
    return () => window.removeEventListener('shape:identity', bump);
  }, []);
  // The floating nav (owner: "design the nav bar on the shape app to be floating … hovering at the
  // bottom of page", then "make sure it doesnt block whats behind it too much", then, 2026-10-24, "It
  // should look like instagram" and a screenshot of Instagram's: "Use as reference", then "let's make
  // our nav unique to shape, but same floating look" and, of three directions, "Go with B"): a frosted
  // capsule floating off the screen's edges, the page softened through it, icons only. The selected
  // tab sits in an ink gem, the facet's rotated, rounded square, that slides to the tab tapped; its
  // icon is filled in the paper. The others are grey line icons. The Me tab is the member's face. The
  // unread count is a teal pill (bsWsAccent).
  // ⚠ The dock is BS_TABBAR_CSS tall: the capsule keeps its height on every phone and the gap under
  // it grows to clear a home indicator. The composer slot and every page's scroll reserve clear it.
  const accent = bsWsAccent(t);
  // A screen that is no tab (Radio, the score, a drill-in) selects none: the gem fades where it last
  // was. It used to fall back to the first slot, so on Radio it sat behind Home's grey icon and read as
  // a black diamond (owner, 2026-10-24: "the home emoji blacks out on nav bar").
  const tabIdx = tabs.findIndex((tb) => tb.key === active);
  const lastIdx = React.useRef(tabIdx >= 0 ? tabIdx : 0);
  if (tabIdx >= 0) lastIdx.current = tabIdx;
  const activeIdx = lastIdx.current;
  const n = tabs.length;
  // Six tabs (the member's, since Coaches joined, 2026-11-09) take the capsule's ends in to 4px, so a
  // tab on a 320px phone is still a 44px target: (320 - 2 × 24 - 2 × 4) / 6 = 44.
  const PAD = n >= 6 ? 4 : 9;
  const GEM = 26;
  const FA = typeof window !== 'undefined' ? window.BSFacetAvatar : null;
  // Bottom (the default), or the same bar turned upright on the left or right edge (Settings →
  // Customize → Nav bar), centred on the screen's height: BS_SIDE_NAV_TAB a tab (bsSideNavLength,
  // measured on the screen it stands on), BS_DOCK_H thick, the gem sliding down it.
  const side = useBSNavSide();
  const upright = side === 'left' || side === 'right';
  const dockRef = React.useRef(null);
  const [sideLen, setSideLen] = React.useState(null);
  React.useEffect(() => {
    if (!upright) return undefined;
    const host = dockRef.current && dockRef.current.offsetParent;
    if (!host) return undefined;
    const measure = () => { const v = bsSideNavLength(host.clientWidth, host.clientHeight, n); if (v != null) setSideLen(v); };
    measure();
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(host); else window.addEventListener('resize', measure);
    return () => { if (ro) ro.disconnect(); else window.removeEventListener('resize', measure); };
  }, [upright, n]);
  const dock = upright ? {
    position: 'absolute', top: '50%', transform: 'translateY(-50%)', zIndex: 55,
    [side]: `calc(${BS_DOCK_SIDE_GAP}px + env(safe-area-inset-${side}, 0px))`,
    width: BS_DOCK_H, height: sideLen != null ? sideLen : BS_SIDE_NAV_TAB * n,
    display: 'flex', pointerEvents: 'none',
  } : {
    position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 55,
    height: BS_TABBAR_CSS,
    paddingTop: BS_DOCK_TOP_GAP, paddingLeft: BS_DOCK_SIDE, paddingRight: BS_DOCK_SIDE,
    paddingBottom: BS_DOCK_BOTTOM_CSS,
    display: 'flex', pointerEvents: 'none',
  };
  const mark = upright
    ? { left: '50%', marginLeft: -GEM / 2, top: `calc(${PAD}px + ((100% - ${PAD * 2}px) / ${n}) * ${activeIdx + 0.5} - ${GEM / 2}px)`, transition: 'top .28s cubic-bezier(.4,0,.2,1), opacity .2s ease' }
    : { top: '50%', marginTop: -GEM / 2, left: `calc(${PAD}px + ((100% - ${PAD * 2}px) / ${n}) * ${activeIdx + 0.5} - ${GEM / 2}px)`, transition: 'left .28s cubic-bezier(.4,0,.2,1), opacity .2s ease' };
  return (
    <div ref={dockRef} data-bs-tabbar-dock="" data-bs-nav-side={side} style={dock}>
      <nav data-bs-tabbar="" aria-orientation={upright ? 'vertical' : undefined} style={{
        position: 'relative', flex: '0 0 auto', width: '100%', height: upright ? '100%' : BS_DOCK_H, pointerEvents: 'auto',
        borderRadius: 999,
        // Clear glass: paper at about 45% over a light blur, so what scrolls under it shows through,
        // its shapes still readable, without competing with the icons (owner, 2026-12-02: "make the
        // current nav bar on the app a little less transparent"; it was 35% over 4px since 2026-11-09,
        // "make the nav bar on app more transparent", 60% over a 10px blur before that, and
        // three-quarters before 2026-10-24). 25% over 3px let a card's labels run into the icons.
        background: `${t.PAPER}73`,
        color: t.INK,
        border: `1px solid rgba(${t.inkRGB},${t.isLight ? 0.1 : 0.16})`,
        backdropFilter: 'blur(6px) saturate(170%)',
        WebkitBackdropFilter: 'blur(6px) saturate(170%)',
        boxShadow: t.isLight
          ? '0 6px 22px rgba(15,14,12,0.12), 0 1px 3px rgba(15,14,12,0.06)'
          : '0 8px 26px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.3)',
        display: 'grid', ...(upright ? { gridTemplateRows: `repeat(${n}, 1fr)`, padding: `${PAD}px 0` } : { gridTemplateColumns: `repeat(${n}, 1fr)`, padding: `0 ${PAD}px` }),
      }}>
        {/* The selected tab's gem: an ink square turned 45°, its corners rounded as the facet's are,
            centred on the tab. It slides to the tab tapped. */}
        <span aria-hidden data-bs-tab-mark="" style={{ position: 'absolute', width: GEM, height: GEM, borderRadius: '27%', transform: 'rotate(45deg)', ...mark, background: t.INK, opacity: tabIdx >= 0 ? 1 : 0 }} />
        {tabs.map((tab, i) => {
          const on = tab.key === active;
          const face = tab.key === 'me' && FA;
          // The icon prints no name, so aria-label names the tab for a screen reader and carries the unread
          // count, as the printed label and pill did. aria-current marks the screen showing.
          const unread = tab.key === 'chat' && chatUnread > 0 ? (chatUnread > 9 ? '9+' : String(chatUnread)) : '';
          return (
            <button key={tab.key} type="button" data-tour={'tab-' + tab.key} aria-label={unread ? `${tab.label} ${unread}` : tab.label} aria-current={on ? 'page' : undefined} onClick={() => onChange(tab.key)} style={{
              border: 0, background: 'transparent',
              cursor: 'pointer', padding: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: on ? t.PAPER : `rgba(${t.inkRGB},0.62)`, position: 'relative',
            }}>
              {face
                ? <span data-bs-tab-face="" style={{ display: 'grid', placeItems: 'center' }}>{React.createElement(FA, {
                    flat: true, size: on ? 18 : 21, showRank: false, BG: t.PAPER,
                    c: on ? t.PAPER : `rgba(${t.inkRGB},0.32)`,
                    initial: (window.bsMyInitials && window.bsMyInitials()) || undefined,
                    name: (window.bsMyName && window.bsMyName()) || '',
                    photo: (window.bsMyPhoto && window.bsMyPhoto()) || undefined,
                  })}</span>
                : BS_TAB_ICON_KEYS.has(tab.key)
                  ? <BSTabIcon name={tab.key} size={19} weight={1.8} filled={on} cut={on ? t.INK : t.PAPER} />
                  : <span style={{ position: 'relative', fontFamily: t.MONO, fontWeight: on ? 800 : 700, fontSize: 11, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>{String(i + 1).padStart(2, '0')}</span>}
              {/* The unread count: a teal pill on the icon's shoulder, ringed in the paper. */}
              {unread && (
                <span style={{ position: 'absolute', top: 3, left: '55%', minWidth: 15, height: 15, borderRadius: 999, background: accent, color: t.PAPER, boxShadow: `0 0 0 2px ${t.PAPER}`, fontFamily: t.MONO, fontSize: 8.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px', lineHeight: 1 }}>{unread}</span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

// Footer masthead — closes a page like a paper footer
// The page footnote (e.g. "Shape · Pg 1 of 1") was removed from every page —
// render nothing. Kept as a no-op so the many <BSFooter/> call sites still work.
function BSFooter() {
  return null;
}

// Phone bezel — light/dark sensitive
// Global toast host. Registers window.__bsToast so the imperative
// window.__bsToast(message, kind) calls sprinkled across the app actually
// surface something (previously this global was never assigned, so every
// toast was a silent no-op). Mounted once inside BSPhone.
function BSToastHost() {
  const t = useBS();
  const [items, setItems] = useStateBS([]);
  useEffectBS(() => {
    // Toast popups are disabled app-wide. Keep window.__bsToast as a no-op so the
    // many window.__bsToast?.(…) callers stay safe, but nothing is surfaced.
    window.__bsToast = () => {};
    return () => {
      try { delete window.__bsToast; } catch (e) { window.__bsToast = undefined; }
    };
  }, []);
  if (!items.length) return null;
  const colorFor = (kind) =>
    (kind === 'err' || kind === 'error') ? t.RUST
    : kind === 'ok' ? t.GREEN
    : kind === 'warn' ? t.AMBER
    : t.ACCENT;
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0,
      bottom: 'calc(env(safe-area-inset-bottom, 0px) + 92px)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      padding: '0 18px', zIndex: 4000, pointerEvents: 'none',
    }}>
      {items.map((it) => (
        <div key={it.id} style={{
          maxWidth: '100%', pointerEvents: 'auto',
          background: t.INK, color: t.PAPER,
          borderLeft: `3px solid ${colorFor(it.kind)}`,
          borderRadius: 10, padding: '10px 14px',
          fontFamily: t.MONO, fontSize: 10.5, fontWeight: 700, letterSpacing: '0.04em', lineHeight: 1.4,
          boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
        }}>{it.message}</div>
      ))}
    </div>
  );
}

// ── Destructive-action confirm sheet ─────────────────────────────────────────
// Reusable, house-style confirmation for destructive / irreversible actions.
// Names the specific item, states the consequence, uses an action-labeled
// confirm button, and is dressed in RUST (the danger accent) with a left spine
// so it reads as an alarming surface. `requireType` adds a type-to-confirm text
// gate for the most irreversible actions (e.g. account deletion). Mounted once
// via BSConfirmHost and driven imperatively through window.bsAskConfirm(opts),
// which resolves a Promise<boolean>. We keep toasts disabled app-wide; this
// confirm IS the deliberate friction layer (not an undo snackbar).
function BSConfirmSheet({ opts, onCancel, onConfirm }) {
  const t = useBS();
  const o = opts || {};
  const danger = o.danger !== false; // destructive by default
  const accent = danger ? t.RUST : t.ACCENT;
  const [typed, setTyped] = useStateBS('');
  const need = o.requireType ? String(o.requireType) : '';
  const gateOk = !need || (typed || '').trim().toUpperCase() === need.toUpperCase();
  // ⚠ NOTICE MODE EXISTS BECAUSE window.__bsToast IS A NO-OP. Toasts were switched
  // off app-wide on 2026-06-03 (#938), so every `window.__bsToast?.(…)` call in this
  // codebase reports into a void — which is how a meal note that reached no coach
  // could report the failure honestly at every layer and still say nothing to the
  // member. A notice is this sheet with the cancel button dropped: one acknowledge
  // button, no second choice to make. Use it for a transient failure the member
  // needs to know about; do NOT use it for success confirmations, which is the
  // popup noise #938 deliberately removed.
  const notice = o.notice === true;
  const eyebrow = o.eyebrow || (notice ? 'Notice' : danger ? "Confirm · this can't be undone" : 'Confirm');
  return (
    <div onClick={onCancel} style={{ position: 'absolute', inset: 0, zIndex: 4200, background: 'rgba(8,7,6,0.6)', display: 'flex', alignItems: 'flex-end' }}>
      <div ref={bsDialogRef(onCancel)} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} style={{ width: '100%', background: t.PAPER, borderTopLeftRadius: 22, borderTopRightRadius: 22, borderTop: `1px solid ${t.RULE}`, borderLeft: `3px solid ${accent}`, padding: `20px ${t.padX || 18}px calc(20px + env(safe-area-inset-bottom, 0px))` }}>
        <div style={{ fontFamily: t.MONO, fontSize: 9.5, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: accent }}>{eyebrow}</div>
        <div style={{ fontFamily: t.DISPLAY, fontSize: 21, fontWeight: 700, letterSpacing: '-0.02em', color: t.INK, margin: '5px 0 0' }}>{o.title || 'Are you sure?'}</div>
        {o.name && <div style={{ fontFamily: t.DISPLAY, fontSize: 15, fontWeight: 600, color: accent, margin: '3px 0 0' }}>{o.name}</div>}
        {o.message && <div style={{ marginTop: 11, fontFamily: t.BODY, fontSize: 13, color: t.INK70, lineHeight: 1.5 }}>{o.message}</div>}
        {need && (
          <input autoFocus value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={`Type ${need} to confirm`}
            style={{ width: '100%', boxSizing: 'border-box', marginTop: 13, padding: '12px 14px', borderRadius: 12, border: `1px solid ${gateOk && typed ? accent : t.HAIR}`, background: `${t.INK}09`, color: t.INK, fontFamily: t.DISPLAY, fontSize: 16, fontWeight: 600, letterSpacing: '0.04em', outline: 'none' }} />
        )}
        <div style={{ display: 'flex', gap: 9, marginTop: 16 }}>
          {!notice && <button onClick={onCancel} style={{ flex: '0 0 auto', padding: '14px 24px', borderRadius: 999, border: `1px solid ${t.RULE}`, background: 'transparent', color: t.INK70, fontFamily: t.BODY, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>{o.cancelLabel || 'Cancel'}</button>}
          <button onClick={() => gateOk && onConfirm()} disabled={!gateOk}
            style={{ flex: 1, minHeight: 48, borderRadius: 999, border: 0, background: gateOk ? accent : `${accent}55`, color: t.PAPER, fontFamily: t.BODY, fontSize: 14, fontWeight: 700, letterSpacing: '0.01em', cursor: gateOk ? 'pointer' : 'default', opacity: gateOk ? 1 : 0.7 }}>{o.confirmLabel || (notice ? 'Got it' : 'Confirm')}</button>
        </div>
      </div>
    </div>
  );
}

// Mounted once inside the phone surface (next to BSToastHost). Registers
// window.__bsConfirm(opts) -> Promise<boolean>; window.bsAskConfirm (below) is
// the safe caller used across the app.
function BSConfirmHost() {
  const [req, setReq] = useStateBS(null);
  useEffectBS(() => {
    // Resolve any still-pending request as cancelled before queuing a new one,
    // so a second confirm can't orphan the first promise (its caller would hang).
    window.__bsConfirm = (opts) => new Promise((resolve) => setReq((prev) => {
      if (prev) { try { prev.resolve(false); } catch (e) {} }
      return { opts: opts || {}, resolve };
    }));
    return () => { try { delete window.__bsConfirm; } catch (e) { window.__bsConfirm = undefined; } };
  }, []);
  if (!req) return null;
  const done = (val) => { try { req.resolve(val); } catch (e) {} setReq(null); };
  return <BSConfirmSheet opts={req.opts} onCancel={() => done(false)} onConfirm={() => done(true)} />;
}

// Safe imperative caller. Returns Promise<boolean>. Uses the mounted confirm
// host when present; falls back to a native confirm so a destructive action is
// never left ungated even if called before the host mounts.
function bsAskConfirm(opts) {
  if (typeof window !== 'undefined' && typeof window.__bsConfirm === 'function') return window.__bsConfirm(opts || {});
  const o = opts || {};
  // No host + no window → fail CLOSED (never auto-approve a destructive action).
  if (typeof window === 'undefined' || typeof window.confirm !== 'function') return Promise.resolve(false);
  const text = [o.title, o.name, o.message].filter(Boolean).join('\n\n');
  // Preserve the type-to-confirm gate in fallback mode — don't downgrade an
  // irreversible action (e.g. account deletion) to a one-tap confirm.
  if (o.requireType) {
    const typed = typeof window.prompt === 'function' ? window.prompt(`${text}\n\nType ${o.requireType} to confirm.`) : null;
    return Promise.resolve((typed || '').trim().toUpperCase() === String(o.requireType).toUpperCase());
  }
  return Promise.resolve(window.confirm(text || 'Are you sure?'));
}
if (typeof window !== 'undefined') window.bsAskConfirm = bsAskConfirm;

function BSPhone({ children }) {
  const t = useBS();
  const isNativeApp = isNativeBSApp();
  // Inject the weight-shift CSS once. When data-bs-weight="regular" is set on the
  // phone surface, every nested element's font-weight gets a step lighter via
  // CSS attribute selectors (300/400 instead of 600/700/800).
  useEffectBS(() => {
    if (document.getElementById('bs-weight-css')) return;
    const s = document.createElement('style');
    s.id = 'bs-weight-css';
    s.textContent = `
      [data-bs-weight="regular"] *,
      [data-bs-weight="regular"] {
        font-weight: 300 !important;
      }
      [data-bs-weight="regular"] [style*="font-weight: 800"],
      [data-bs-weight="regular"] [style*="fontWeight: 800"] { font-weight: 500 !important; }
      [data-bs-weight="regular"] [style*="font-weight: 700"],
      [data-bs-weight="regular"] [style*="fontWeight: 700"] { font-weight: 400 !important; }
      [data-bs-weight="regular"] [style*="font-weight: 600"],
      [data-bs-weight="regular"] [style*="fontWeight: 600"] { font-weight: 400 !important; }
      [data-bs-weight="regular"] [style*="font-weight: 500"],
      [data-bs-weight="regular"] [style*="fontWeight: 500"] { font-weight: 300 !important; }
      [data-bs-weight="regular"] [style*="font-weight: 400"],
      [data-bs-weight="regular"] [style*="fontWeight: 400"] { font-weight: 300 !important; }
    `;
    document.head.appendChild(s);
  }, []);

  useEffectBS(() => {
    if (!isNativeApp) return undefined;

    let activeScroller = null;
    let startX = 0;
    let startY = 0;
    let lastY = 0;
    let dragging = false;

    const resetGesture = () => {
      activeScroller = null;
      startX = 0;
      startY = 0;
      lastY = 0;
      dragging = false;
    };

    const onTouchStart = (event) => {
      if (event.touches.length !== 1) return;
      if (isInteractiveTarget(event.target)) return;

      const scroller = getTargetScroller(event.target);
      if (!scroller || scroller.scrollHeight <= scroller.clientHeight + 2) return;

      const touch = event.touches[0];
      activeScroller = scroller;
      startX = touch.clientX;
      startY = touch.clientY;
      lastY = touch.clientY;
      dragging = false;
    };

    const onTouchMove = (event) => {
      if (!activeScroller || event.touches.length !== 1) return;

      const touch = event.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!dragging) {
        if (Math.abs(dy) < 6) return;
        if (Math.abs(dx) > Math.abs(dy)) {
          resetGesture();
          return;
        }
        dragging = true;
      }

      const delta = lastY - touch.clientY;
      lastY = touch.clientY;
      const max = Math.max(0, activeScroller.scrollHeight - activeScroller.clientHeight);
      activeScroller.scrollTop = Math.max(0, Math.min(max, activeScroller.scrollTop + delta));
      event.preventDefault();
    };

    document.addEventListener('touchstart', onTouchStart, { capture: true, passive: true });
    document.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });
    document.addEventListener('touchend', resetGesture, { capture: true, passive: true });
    document.addEventListener('touchcancel', resetGesture, { capture: true, passive: true });

    return () => {
      document.removeEventListener('touchstart', onTouchStart, true);
      document.removeEventListener('touchmove', onTouchMove, true);
      document.removeEventListener('touchend', resetGesture, true);
      document.removeEventListener('touchcancel', resetGesture, true);
    };
  }, [isNativeApp]);

  if (isNativeApp) {
    return (
      <div data-bs-weight={t.weightKey || 'bold'} style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100dvh',
        minHeight: '100vh',
        background: t.PAPER_BG,
        overflow: 'hidden',
        touchAction: 'auto',
        fontFamily: t.BODY,
      }}>
        <div id="bs-phone-surface" className="bs-paper-grain" style={{
          // Text-size scale: `zoom` scales the CONTENT only (not the box), so
          // the surface keeps filling the frame exactly while the UI reflows
          // bigger/smaller. zoom:1 (medium) is a no-op.
          width: '100%',
          height: '100%',
          zoom: t.TEXT_SCALE || 1,
          overflow: 'hidden',
          position: 'relative',
          background: t.PAPER_BG,
        }}>
          {children}
          <BSToastHost />
          <BSConfirmHost />
        </div>
      </div>
    );
  }

  return (
    <div data-bs-weight={t.weightKey || 'bold'} style={{
      width: 'min(390px, calc(100vw - 16px))',
      height: 'min(844px, calc(100dvh - 16px))',
      borderRadius: 54, padding: 12,
      background: t.isLight
        ? (t.paperMode === 'manila' ? '#3d2d12'
          : t.paperMode === 'steel' ? '#2a2d33'
          : t.paperMode === 'bone' ? '#2a2418'
          : t.paperMode === 'sage' ? '#1e2415'
          : t.paperMode === 'rose' ? '#2e1418'
          : t.paperMode === 'mist' ? '#161d24'
          : '#1a1612')
        : (t.paperMode === 'teal' ? '#021f1a'
          : t.paperMode === 'blueprint' ? '#04132b'
          : t.paperMode === 'carbon' ? '#000000'
          : t.paperMode === 'oxblood' ? '#1a0608'
          : t.paperMode === 'forest' ? '#06140e'
          : t.paperMode === 'slate' ? '#0a0e14'
          : t.paperMode === 'plum' ? '#120819'
          : t.paperMode === 'cocoa' ? '#140c07'
          : t.paperMode === 'midnight' ? '#060814'
          : '#0a0907'),
      boxShadow: '0 30px 80px rgba(0,0,0,0.35), inset 0 0 0 2px rgba(255,255,255,0.04)',
      position: 'relative',
      fontFamily: t.BODY,
    }}>
      <div id="bs-phone-surface" className="bs-paper-grain" style={{
        // Text-size scale (see native branch) — `zoom` scales content only,
        // so the surface stays exactly frame-sized.
        width: '100%', height: '100%',
        zoom: t.TEXT_SCALE || 1,
        borderRadius: 42, overflow: 'hidden',
        position: 'relative', background: t.PAPER_BG,
        // Desktop-preview notch clearance. On a real device the status bar /
        // Dynamic Island is handled by env(safe-area-inset-top); in this desktop
        // mock the inset is 0, so a small-top masthead rides UNDER the drawn
        // notch below. Mastheads floor their top with
        // max(<natural>, var(--bs-notch-floor, 0px)); this sets the floor to 46px
        // (BSDetailHeader's proven clearance) in the preview ONLY. The native
        // surface never sets it, so the var falls back to 0 and native spacing is
        // byte-identical — max() then always picks the real safe-area value.
        '--bs-notch-floor': '46px',
      }}>
        <div style={{
          position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
          width: 110, height: 32, borderRadius: 16, background: '#000', zIndex: 100,
        }} />
        {children}
        <BSToastHost />
        <BSConfirmHost />
      </div>
    </div>
  );
}

// Expose
// Shared compact "Back" — ONE consistent style for page-level back navigation
// across the app: a plain mono "← BACK" text-action (owner call 2026-07-13:
// no button chrome/bubble on any back control). Replaces the many ad-hoc
// inline variants so they all match.
// THE UNIVERSAL PLACEMENT RULE (owner call 2026-07-14): the back button sits
// on its OWN ROW, flush LEFT at the page gutter, DIRECTLY BELOW the masthead
// row (logo + Vol·No + corners). The page's eyebrow/meta may share that row on
// the right. Never inside the masthead row, never top-right, never bottom.
// BSDetailHeader (client) and BSMasthead/BSPageHeader's `onBack` slot are the
// canonical implementations — new pages use one of those, or BSBackRow under a
// BSMastRow, never an ad-hoc copy (owner, 2026-10-31: "it needs to be in the same
// place on every screen"; tests/back-placement.test.mjs). The one exception is the
// scrolled state: once a detail title scrolls under the pinned bar, the bar shows
// ← and the title in one line (BSPage), as the owner asked for.
// The i18n translator for this shared-chrome module. Mirrors client.jsx's
// useShapeTr — self-contained on the window globals (ShapeI18n/ShapeLocale),
// so the chrome primitives here don't depend on client.jsx's copy or its load
// order. Returns opts.defaultValue when a key is missing.
function useShapeTr() {
  const [, force] = React.useState(0);
  React.useEffect(() => window.ShapeLocale?.subscribe?.(() => force((n) => n + 1)), []);
  return (key, opts) => {
    const v = window.ShapeI18n?.t?.(key, opts);
    return (v == null || v === key) ? (opts?.defaultValue ?? key) : v;
  };
}

// The masthead's settings corner (owner: "make the settings avatar something different in top right"):
// a bare ⚙ in the page's ink on the corner's square, where the member's own face was. The face now
// lives on the tab bar's Me tab. It opens Settings as the face did: shape:openProfile, which the member
// and coach apps both answer, unless the caller passes its own onClick (a sheet that must close first).
// One button for every corner — the member and coach apps, the profile mastheads, the follow list, the
// calendar, the marketplace and Radio — so they can't drift apart. The chrome module owns it because
// the coach bundle loads without the client module.
function BSSettingsCorner({ size = 34, ink = null, onClick = null }) {
  const t = useBS();
  const tr = useShapeTr();
  const open = onClick || (() => { try { window.dispatchEvent(new CustomEvent('shape:openProfile')); } catch (e) {} });
  const g = Math.max(15, Math.round(size * 0.5));
  return (
    <button type="button" data-bs-settings-corner="" onClick={open} aria-label={tr('profile:terrain.settingsAria', { defaultValue: 'Settings' })} style={{
      width: size, height: size, flexShrink: 0, borderRadius: 0, border: 0, background: 'transparent',
      color: ink || t.INK, cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 0,
    }}>
      <svg width={g} height={g} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" /></svg>
    </button>
  );
}

// `compact` is the masthead's ← (BSBackRow puts it ahead of the logo): the arrow alone (BS_MAST_ARROW), in a 44px
// target that reaches past the 34px row with negative margins, the same mark and place as the pinned
// bar's ← (BSPinBackButton). Without it, "← BACK" in words, for a screen that places its own Back.
function BSBackButton({ onClick, label = null, style, ink = null, disabled = false, compact = false }) {
  const t = useBS();
  const tr = useShapeTr();
  // Default label localizes to the shared common:action.back; a caller that
  // passes an explicit label (e.g. a screen name) still wins.
  const lbl = label != null ? label : tr('common:action.back', { defaultValue: 'Back' });
  // This Back is its page's, for the swipe (BSPageBackCtx): a swipe right does what a tap here does.
  const pageBacks = useContextBS(BSPageBackCtx);
  const fnRef = useRefBS(onClick);
  fnRef.current = disabled ? null : onClick;
  const elRef = useRefBS(null);
  useEffectBS(() => (pageBacks && pageBacks.add ? pageBacks.add({ fn: fnRef, el: elRef }) : undefined), [pageBacks]);
  if (compact) {
    return (
      <button ref={elRef} type="button" data-bs-back="" data-bs-back-compact="" onClick={(e) => { bsMarkBack(); if (onClick) onClick(e); }} disabled={disabled} aria-label={lbl} style={{
        width: 44, height: 44, margin: '-5px -6px -5px -14px', padding: 0, flexShrink: 0,
        display: 'grid', placeItems: 'center', background: 'transparent', border: 0,
        cursor: disabled ? 'default' : 'pointer', color: ink || t.INK, opacity: disabled ? 0.45 : 1,
        fontSize: BS_MAST_ARROW, lineHeight: 1, ...style,
      }}><span aria-hidden>←</span></button>
    );
  }
  // The ← sits on the page gutter (no left padding) and the button fills the back row's height, so
  // the whole row is the tap target; the padding on the right widens it past the word.
  return (
    <button ref={elRef} type="button" data-bs-back="" onClick={(e) => { bsMarkBack(); if (onClick) onClick(e); }} disabled={disabled} aria-label={lbl} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: 'transparent', border: 0,
      minHeight: BS_BACK_ROW_H, padding: '0 12px 0 0', cursor: disabled ? 'default' : 'pointer', color: ink || t.INK,
      opacity: disabled ? 0.45 : 1,
      fontFamily: t.MONO, fontSize: 9, fontWeight: 800, letterSpacing: '0.14em',
      textTransform: 'uppercase', lineHeight: 1, flexShrink: 0, ...style,
    }}>
      <span aria-hidden style={{ fontSize: 11, lineHeight: 1 }}>←</span>{lbl}
    </button>
  );
}

// The pinned bar's ← : drawn in the bar's 34px row and reaching 44px with negative margins, so the bar
// keeps its height. ONE BUTTON for every pinned bar, BSPage's and a takeover's own (Make it yours, Codex
// P1 on #2595), so the ← on a scrolled page is the same element in the same place wherever it is
// (tests/back-placement.test.mjs). `run` is the bar's own Back, which marks itself (BSPage's runPinBack
// does). It is no swipe target: a swipe finds the page's own ← Back (data-bs-back), which this is not.
function BSPinBackButton({ run, ink = null }) {
  const t = useBS();
  const tr = useShapeTr();
  return (
    <button type="button" data-bs-pin-back="" onClick={run}
      aria-label={tr('common:action.back', { defaultValue: 'Back' })} style={{
        width: 44, height: 44, margin: '-5px -10px -5px -14px', padding: 0, flexShrink: 0,
        display: 'grid', placeItems: 'center', background: 'transparent', border: 0, cursor: 'pointer',
        color: ink || t.INK, fontSize: BS_MAST_ARROW, lineHeight: 1,
      }}><span aria-hidden>←</span></button>
  );
}

// A takeover's pinned masthead: BSPage's bar for a full-screen layer with a scroller of its own (Make it
// yours, the goal sheets). Once the layer's own masthead has scrolled away (`shown`), it slides in with the
// chrome's ←, the mark and Vol·No, and the layer's tools, so they stay in sight down the page (owner,
// 2026-11-04). It is inert until then. `run` is the layer's Back; the layer owns the scroll and says when.
function BSPinnedBar({ shown, run = null, trailing = null, ink = null, background = null, rule = null }) {
  const t = useBS();
  const reduced = typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <div data-bs-pinned-bar="" aria-hidden={!shown} inert={!shown} style={{
      position: 'absolute', top: 0, left: 0, right: 0, zIndex: 4,
      padding: `max(calc(12px + env(safe-area-inset-top, 0px)), var(--bs-notch-floor, 0px)) ${t.padX}px 11px`,
      background: background || t.PAPER, color: ink || t.INK, borderBottom: `1px solid ${rule || t.RULE}`,
      transform: shown ? 'translateY(0)' : 'translateY(-110%)', opacity: shown ? 1 : 0, pointerEvents: shown ? 'auto' : 'none',
      transition: reduced ? 'none' : 'transform 200ms ease, opacity 200ms ease',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 34 }}>
        {run ? <BSPinBackButton run={run} ink={ink} /> : null}
        <div style={{ flex: 1, minWidth: 0 }}><BSMastRow trailing={trailing} ink={ink} backSlot={false} /></div>
      </div>
    </div>
  );
}

// ⚠ BACK IS A SMALL ← AHEAD OF THE LOGO, IN THE MASTHEAD ROW (owner, 2026-11-09: "remove the back button
// everywhere to free up space on page. Put a small back arrow to the left of logo in top left of screen").
// It was "← BACK" on a 44px row of its own under the masthead row; now the top of a page reads as its
// pinned bar does (BSPinBackButton, then the mark), and the page gains that row's 48px.
// Every masthead row keeps an empty slot ahead of its mark (BSMastBackSlot: BSMastRow, BSMasthead,
// BSPageHeader, Home's row and the hand-built rows). BSBackRow keeps its place and its props at every
// call site, finds the slot of the masthead row just above it (bsMastBackSlotFor) and hands it its Back;
// the slot draws the ← (inside the page, so the swipe still finds it through BSPageBackCtx). What a page
// put on the back row's right (`trailing`: an eyebrow, a status, the calendar's Month | Weeks) stays where
// it was, right-aligned under the masthead row. A Back with no masthead row above it keeps the old row,
// so no screen loses it.
// The slots on screen, by their DOM node: each one's setter for the Back it draws.
const BS_BACK_SLOTS = new WeakMap();
function BSMastBackSlot() {
  const [back, setBack] = useStateBS(null);
  const ref = React.useCallback((el) => { if (el) BS_BACK_SLOTS.set(el, setBack); }, []);
  return (
    <span ref={ref} data-bs-mast-back-slot="" style={{ display: 'contents' }}>
      {back ? <BSBackButton compact onClick={back.onBack} label={back.label} ink={back.ink} disabled={back.disabled} style={back.buttonStyle} /> : null}
    </span>
  );
}
// The slot of the masthead row just above `anchor`: the last one before it in the page, looked for in its
// parent, then the parent's parent, up to BS_BACK_SLOT_DEPTH levels and never past the page, a scroller, a
// dialog or the phone's surface (so a layer with no masthead never reaches the page under it). A slot
// holds one ←: one another Back already holds is passed over (BS_BACK_SLOT_OWNER), so two Backs under one
// masthead never draw two arrows (the second keeps its own row). Eight levels: a section's own view sits
// deep in its page (Soundtracks inside a coach's Programs is five down; Codex on #2637), and the page's
// bounds, not the count, are what keep a Back in its own page.
const BS_BACK_SLOT_DEPTH = 8;
const BS_BACK_SLOT_OWNER = new WeakMap();
function bsMastBackSlotFor(anchor, owner = null) {
  if (!anchor || typeof anchor.compareDocumentPosition !== 'function') return null;
  let node = anchor;
  for (let depth = 0; node && depth < BS_BACK_SLOT_DEPTH; depth++) {
    const parent = node.parentElement;
    if (!parent) return null;
    let best = null;
    for (const slot of parent.querySelectorAll('[data-bs-mast-back-slot]')) {
      // eslint-disable-next-line no-bitwise
      if (!(slot.compareDocumentPosition(anchor) & 4)) continue; // 4: the anchor follows the slot
      if (!BS_BACK_SLOTS.has(slot)) continue;
      const held = BS_BACK_SLOT_OWNER.get(slot);
      if (!held || held === owner) best = slot;
    }
    if (best) return best;
    if (parent.matches('[data-bs-page], .bs-scroll, .bs-hide-scroll, [role="dialog"], #bs-phone-surface')) return null;
    node = parent;
  }
  return null;
}
function BSBackRow({ onBack, label = null, trailing = null, ink = null, disabled = false, style = null, buttonStyle = null }) {
  const anchorRef = useRefBS(null);
  const ownerRef = useRefBS(null);
  if (!ownerRef.current) ownerRef.current = {};
  const slotRef = useRefBS(null);
  const [inMast, setInMast] = useStateBS(false);
  const hidden = !!(buttonStyle && buttonStyle.visibility === 'hidden');
  // After every render, before the paint: find the slot (the masthead row above can remount, or draw its
  // slot after this row) and hand it this Back as it is now. setInMast bails out when nothing changed.
  React.useLayoutEffect(() => {
    const owner = ownerRef.current;
    const slot = bsMastBackSlotFor(anchorRef.current, owner);
    const prev = slotRef.current;
    if (prev && prev !== slot && BS_BACK_SLOT_OWNER.get(prev) === owner) {
      BS_BACK_SLOT_OWNER.delete(prev);
      const clear = BS_BACK_SLOTS.get(prev);
      if (clear) clear(null);
    }
    slotRef.current = slot;
    if (slot) {
      BS_BACK_SLOT_OWNER.set(slot, owner);
      // A Back its page hides (the check-in's first step: nowhere to go back to) is no Back here: the slot
      // stays empty, so the logo sits where it does on a page without one (Codex on #2637).
      BS_BACK_SLOTS.get(slot)(hidden ? null : { onBack, label, ink, disabled, buttonStyle });
    }
    setInMast(!!slot);
  });
  // Let the slot go on unmount, so the masthead draws no ← for a Back that is gone.
  React.useLayoutEffect(() => () => {
    const slot = slotRef.current;
    if (slot && BS_BACK_SLOT_OWNER.get(slot) === ownerRef.current) {
      BS_BACK_SLOT_OWNER.delete(slot);
      const clear = BS_BACK_SLOTS.get(slot);
      if (clear) clear(null);
    }
  }, []);
  if (inMast) {
    return (
      <div ref={anchorRef} data-bs-back-row="" data-bs-back-in-mast="" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12,
        ...(trailing ? { minHeight: 20, marginTop: BS_BACK_ROW_GAP } : null), ...style,
      }}>
        {trailing}
      </div>
    );
  }
  return (
    <div ref={anchorRef} data-bs-back-row="" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
      minHeight: BS_BACK_ROW_H, marginTop: BS_BACK_ROW_GAP, ...style,
    }}>
      <BSBackButton onClick={onBack} label={label} ink={ink} disabled={disabled} style={buttonStyle} />
      {trailing}
    </div>
  );
}
// ═══ Swipe navigation (spec 2026-07-09 §4 · PR C) ═══════════════════════════
// One gesture layer for all three shells: capture-phase, ALWAYS-passive touch
// listeners on the phone surface classify a finished touch via the pure
// bsSwipeIntent and dispatch `shape:navGesture` { intent }. The shells apply
// the judgment (back → navBack ‖ close-top-takeover; prev/next-tab → step their
// own tab order when no takeover is open). We never preventDefault, so this
// layer cannot fight browser scrolling or the native scroll handlers above.
// ⚠ A PAGE WITH ITS OWN ← BACK GOES BACK THE WAY THAT BACK DOES (owner, 2026-10-30): the edge
// swipe, or a fast right swipe anywhere on it, calls the page's Back (bsPageBackFor) before the
// shell is asked. The shell's stack holds only its jumps, so a detail page opened inside a screen
// (Progress from Home) did nothing on a swipe, and a right swipe on one stepped the tabs. An edge
// drag follows the finger and goes back past FOLLOW_COMMIT of the width or on a flick.

// ONE ancestor walk decides whether a touch may become a gesture. Blocked when
// it starts on: an interactive control · a horizontal scroller that actually
// overflows (the `.bs-scroll` class marks MANY scrollers — rails included — so
// nothing is exempted by class; the checks are per-axis) · a touchAction-owning
// surface — `pan-x`/`none` always claim horizontal touches, and `pan-y` claims
// them ONLY on a non-vertically-scrolling element (that's a chart scrub;
// a pan-y element that itself scrolls vertically is just a page/list scroller
// and horizontal is unclaimed there) · a sheet/overlay backdrop · an explicit
// [data-bs-noswipe] opt-out (BSPage stamps it for mast={false} full-screen
// flows and noSwipe pages).
//
// COST NOTE: the walk forces style/layout reads (getComputedStyle, scrollWidth)
// — BSNavGestures therefore calls it only AFTER a finished touch has already
// classified as a gesture geometrically, never on plain taps.
function bsSwipeBlocked(target, surf) {
  // Only TRUE input controls block a swipe at the target level — a horizontal
  // drag on a text field / slider means selection/cursor/value, never nav.
  // Buttons, links and rows deliberately do NOT block: dense pages (rosters,
  // feeds, chat lists) are mostly tappable rows, and a blanket interactive
  // block would leave them swipe-dead. The tap/drag distinction is the
  // platform's: a real finger that travels far enough to classify never
  // synthesizes a click, and these listeners are passive so taps are untouched.
  if (target && target.closest && target.closest('input, textarea, select, [contenteditable="true"]')) return true;
  const surfH = (surf && surf.clientHeight) || (typeof window !== 'undefined' ? window.innerHeight : 0);
  let el = target instanceof Element ? target : null;
  while (el && el.id !== 'bs-phone-surface' && el !== document.body) {
    if (el.hasAttribute('data-bs-noswipe')) return true;
    const s = getComputedStyle(el);
    const ta = s.touchAction || '';
    // pan-y on a DECLARED vertical scroller is just page/list scrolling —
    // horizontal is unclaimed. pan-y on a non-scroller (overflow visible) is a
    // chart scrub claiming horizontal touches. Declared, not measured: a short
    // page whose content happens to fit must not lose tab-swipe.
    const declaresY = s.overflowY === 'auto' || s.overflowY === 'scroll';
    if (/(^|\s)(none|pan-x)(\s|$)/.test(ta)) return true;
    if (/(^|\s)pan-y(\s|$)/.test(ta) && !declaresY) return true;
    if ((s.overflowX === 'auto' || s.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 2) return true;
    // Sheet/overlay backdrops: every Broadsheet sheet portals in as an
    // `absolute · inset:0 · explicit zIndex` layer, but the z values span 60
    // (quick sheets) → 245 (composers) → 6000+ (loggers) while the chrome
    // strips sit at z 55/60 — no threshold separates them. The signature that
    // does: FULL-HEIGHT coverage plus a real stacking order (z ≥ 10 skips
    // BSPage's z-0/1 backdrop wrappers; the coverage test skips the pinned
    // mast / tab bar / composer slot, all short strips).
    // ⚠ A layer with its own Back (a full-screen view drawn over the page: Make it yours, the
    // calendar) is a page: the swipe is its, and goes back the way its Back does.
    // ⚠ A dialog's swipe is its Back (services/dialogBack.mjs), and is blocked only on one that must be
    // answered; a touch on a sheet's scrim is the sheet's.
    if (bsIsDialog(el)) return bsDialogStays(el);
    if (bsIsLayer(el, s, surfH)) {
      const d = bsDialogIn(el);
      return d ? bsDialogStays(d) : !bsMarkedBackIn(el);
    }
    el = el.parentElement;
  }
  return false;
}

// The tab-swipe slide: subtle 24px settle on the incoming screen, one-shot.
// Reduced motion is handled in CSS (no JS branch), and a tab TAP renders with
// no class at all — the slide only rides an actual swipe.
let _bsNavSwipeCssDone = false;
function bsInjectNavSwipeCss() {
  if (_bsNavSwipeCssDone || typeof document === 'undefined') return;
  _bsNavSwipeCssDone = true;
  const s = document.createElement('style');
  s.textContent = `
    @keyframes bsNavSlideL { from { transform: translateX(24px); opacity: 0.6; } to { transform: translateX(0); opacity: 1; } }
    @keyframes bsNavSlideR { from { transform: translateX(-24px); opacity: 0.6; } to { transform: translateX(0); opacity: 1; } }
    .bs-nav-slide-l { animation: bsNavSlideL 180ms ease-out; }
    .bs-nav-slide-r { animation: bsNavSlideR 180ms ease-out; }
    @media (prefers-reduced-motion: reduce) {
      .bs-nav-slide-l, .bs-nav-slide-r { animation: none !important; }
    }
  `;
  document.head.appendChild(s);
}

function BSNavGestures() {
  useEffectBS(() => {
    bsInjectNavSwipeCss();
    const surf = document.getElementById('bs-phone-surface') || document.body;
    const reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const dispatch = (intent) => {
      if (intent === 'back') bsMarkBack();
      try { window.dispatchEvent(new CustomEvent('shape:navGesture', { detail: { intent } })); } catch (err) {}
    };
    // The page that came back settles in from the left, as a tab swipe's does. Two frames on,
    // so React has drawn the page the Back opened.
    const settleIn = (x, y) => requestAnimationFrame(() => requestAnimationFrame(() => {
      const at = document.elementFromPoint(x, y);
      const el = bsPageOuter(at && at.closest ? at.closest('[data-bs-page]') : null);
      if (!el || reduced()) return;
      el.classList.remove('bs-nav-slide-r');
      void el.offsetWidth;
      el.classList.add('bs-nav-slide-r');
      setTimeout(() => el.classList.remove('bs-nav-slide-r'), 260);
    }));
    const place = (el, x, ms) => {
      if (!el) return;
      el.style.transition = ms ? `transform ${ms}ms cubic-bezier(0.2, 0.7, 0.3, 1)` : 'none';
      el.style.transform = x ? `translateX(${x}px)` : '';
      el.style.boxShadow = x ? '-10px 0 28px rgba(0, 0, 0, 0.18)' : '';
    };
    const clear = (el) => { if (el) { el.style.transition = ''; el.style.transform = ''; el.style.boxShadow = ''; el.style.willChange = ''; } };
    let start = null;
    // An edge drag the page follows: { el, back, x, y }. el may be null (no page element to
    // move); back is the page's own Back, or null for the shell's.
    let drag = null;
    // ⚠ The next touch ends a spring-back, and touches wait while a committed back slides away
    // (Codex on #2520): a late cleanup snapped a new drag's page from under the finger, and a touch
    // mid-slide could start another drag or run the Back twice. The page snaps home under the new
    // touch, and an edge touch that landed beside it, while it was still moving, is the page's.
    let settling = null;
    let settlingEl = null;
    let leaving = false;
    const springBack = (d) => {
      place(d.el, 0, 180);
      clearTimeout(settling);
      settlingEl = d.el;
      settling = setTimeout(() => { settling = null; settlingEl = null; clear(d.el); }, 200);
    };
    const goBack = (d) => {
      const w = surf.clientWidth || window.innerWidth;
      leaving = true;
      place(d.el, w, 170);
      setTimeout(() => {
        try { if (d.back) { bsMarkBack(); d.back(); } else dispatch('back'); } finally {
          requestAnimationFrame(() => requestAnimationFrame(() => { clear(d.el); leaving = false; }));
          settleIn(d.x, d.y);
        }
      }, d.el ? 170 : 0);
    };
    const onStart = (e) => {
      if (leaving) { start = null; return; }
      if (drag) { springBack(drag); drag = null; }
      let target = e.target;
      if (settling) {
        const el = settlingEl;
        clearTimeout(settling);
        settling = null;
        settlingEl = null;
        clear(el);
        if (el && !(target && target.closest && target.closest('[data-bs-page]'))) target = el;
      }
      if (e.touches.length !== 1) { start = null; return; }
      const t0 = e.touches[0];
      // Normalize x to the SURFACE's left edge — in the desktop preview the
      // phone frame is inset, and the 24px edge zone is the phone's edge, not
      // the browser window's. Only the raw sample is taken here — the DOM
      // blocked-walk is deferred until a touch's geometry already classifies
      // (taps stay style/layout-read-free).
      const left = surf.getBoundingClientRect().left;
      const x0 = t0.clientX - left;
      start = { x0, y0: t0.clientY, cx: t0.clientX, t: Date.now(), target: x0 <= BS_SWIPE.EDGE_PX ? target : e.target, edge: x0 <= BS_SWIPE.EDGE_PX, decided: false };
    };
    const onMove = (e) => {
      if (!start) return;
      if (e.touches.length !== 1) { if (drag) { springBack(drag); drag = null; } start = null; return; }
      const t1 = e.touches[0];
      const dx = t1.clientX - start.cx;
      const dy = t1.clientY - start.y0;
      if (drag) { place(drag.el, Math.max(0, dx), 0); return; }
      if (!start.edge || start.decided) return;
      // An edge drag on a page with a Back follows the finger; anything else waits for its end.
      const f = bsSwipeFollow({ dx, dy });
      if (!f) return;
      start.decided = true;
      // An edge touch that set off as a scroll stays one, however it ends (Codex on #2520).
      if (f !== 'follow') { start.scroll = true; return; }
      if (reduced() || bsSwipeBlocked(start.target, surf)) return;
      const { page, back } = bsPageBackFor(start.target, surf);
      if (!back && !(window.ShapeNav && window.ShapeNav.canPop && window.ShapeNav.canPop())) return;
      drag = { el: page, back, x: t1.clientX, y: t1.clientY };
      if (drag.el) drag.el.style.willChange = 'transform';
      place(drag.el, Math.max(0, dx), 0);
    };
    const onEnd = (e) => {
      if (!start || e.changedTouches.length !== 1) { if (drag) { springBack(drag); drag = null; } start = null; return; }
      const t1 = e.changedTouches[0];
      const left = surf.getBoundingClientRect().left;
      const st = start;
      start = null;
      if (drag) {
        const d = drag;
        drag = null;
        d.x = st.cx + 60;
        if (bsSwipeBackCommits({ dx: t1.clientX - st.cx, dt: Date.now() - st.t, width: surf.clientWidth || window.innerWidth })) goBack(d);
        else springBack(d);
        return;
      }
      if (st.scroll) return;
      const intent = bsSwipeIntent({
        x0: st.x0, y0: st.y0,
        x1: t1.clientX - left, y1: t1.clientY,
        dt: Date.now() - st.t, blocked: false,
      });
      if (!intent) return;
      if (bsSwipeBlocked(st.target, surf)) return;
      // [data-bs-noswipe-left] claims the LEFTWARD swipe only (a chat message's swipe to reply,
      // 2026-11-01): a left swipe that starts on it is its own, never the next tab, and a right swipe
      // on it still goes Back, as on the rest of the page (Codex P2 on #2561: touchAction pan-y, which
      // bsSwipeBlocked reads in both directions, had cost the thread its right-swipe Back).
      if (intent === 'next-tab' && st.target && st.target.closest && st.target.closest('[data-bs-noswipe-left]')) return;
      // A page with its own Back goes back the way that Back does (bsSwipeBackRoute).
      const { back, dialog } = bsPageBackFor(st.target, surf);
      if (bsSwipeBackRoute({ intent, hasPageBack: !!back }) === 'page') {
        bsMarkBack();
        back();
        settleIn(st.cx + 60, st.y0);
        return;
      }
      // On a dialog a swipe is only its Back: never the next tab under it.
      if (dialog) return;
      dispatch(intent);
    };
    const onCancel = () => { if (drag) { springBack(drag); drag = null; } start = null; };
    surf.addEventListener('touchstart', onStart, { capture: true, passive: true });
    surf.addEventListener('touchmove', onMove, { capture: true, passive: true });
    surf.addEventListener('touchend', onEnd, { capture: true, passive: true });
    surf.addEventListener('touchcancel', onCancel, { capture: true, passive: true });
    return () => {
      surf.removeEventListener('touchstart', onStart, true);
      surf.removeEventListener('touchmove', onMove, true);
      surf.removeEventListener('touchend', onEnd, true);
      surf.removeEventListener('touchcancel', onCancel, true);
    };
  }, []);
  return null;
}

Object.assign(window, {
  BSContext, BSProvider, useBS, bsLookTheme, BSBackButton, BSBackRow, BSMastBackSlot, BSPinBackButton, BSPinnedBar, BS_MAST_ROW_H, BS_MAST_LOGO, BS_BACK_ROW_GAP, BS_BACK_ROW_H, BSSettingsCorner, BSNavGestures, BSToastHost, BSConfirmHost,
  BSPage, useBSDetailBar, bsTitleText, bsMastCondenseAt, BSMasthead, BSMastRow, BSPageHeader, BSAvatar, BSEyebrow, BSSection, BSSlab, BSCell, BSTag, BSRow,
  BSHeadlineNumber, BSHalftone, BSTabBar, BS_NAV_SIDES, bsNavSide, bsSetNavSide, useBSNavSide, bsSideNavLength, BS_SIDE_NAV_TAB, BSFooter, BSPhone, BSLogo, BSWordmark, BSPlate, BSMastToolPill,
  DISPLAY_BS, BODY_BS, MONO_BS, makePalette, ShapeUnits, BS_TABBAR_H, BS_TABBAR_CSS, useBSTabbarH, BS_MAST_TOP, BS_MAST_TOP_CSS, BS_BACK_SLOT_TOP_CSS, BS_CORNER_GAP,
  // The settings texture picker paints live pattern-preview tiles with this.
  bsMakeTexture: makeTexture,
  // Back lands where you were: the shells' navBack (the phone's back) marks its Back with this.
  bsMarkBack,
  // The phone's back does what the page in front's ← does (bsNavShell's popstate).
  bsTopPageBack,
});
