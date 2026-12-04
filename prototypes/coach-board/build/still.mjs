// A flat picture of one artboard's own markup: the template filled in with its starting
// values and written as plain HTML, so the layout can be looked at without the canvas.
// Usage: node still.mjs <Name> [width] [height]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const get = (scopes, path) => {
  const parts = path.split('.');
  for (let i = scopes.length - 1; i >= 0; i--) {
    if (parts[0] in scopes[i]) { let v = scopes[i]; for (const p of parts) { if (v == null) return undefined; v = v[p]; } return v; }
  }
  return undefined;
};
function parse(tpl) {
  const re = /<sc-for\s+list="\{\{([^}]+)\}\}"\s+as="([^"]+)"[^>]*>|<\/sc-for>|<sc-if\s+value="\{\{([^}]+)\}\}"[^>]*>|<\/sc-if>/g;
  const root = { kids: [] }; const stack = [root]; let last = 0, m;
  while ((m = re.exec(tpl))) {
    if (m.index > last) stack[stack.length - 1].kids.push({ type: 'text', text: tpl.slice(last, m.index) });
    last = re.lastIndex;
    if (m[0].startsWith('<sc-for')) { const n = { type: 'for', list: m[1].trim(), as: m[2], kids: [] }; stack[stack.length - 1].kids.push(n); stack.push(n); }
    else if (m[0].startsWith('<sc-if')) { const n = { type: 'if', value: m[3].trim(), kids: [] }; stack[stack.length - 1].kids.push(n); stack.push(n); }
    else stack.pop();
  }
  if (last < tpl.length) root.kids.push({ type: 'text', text: tpl.slice(last) });
  return root;
}
function fill(node, scopes) {
  let out = '';
  for (const k of node.kids) {
    if (k.type === 'text') out += k.text.replace(/\s(onClick|onChange)="\{\{[^}]+\}\}"/g, '').replace(/\{\{([^}]+)\}\}/g, (_, p) => esc(get(scopes, p.trim())));
    else if (k.type === 'for') for (const item of get(scopes, k.list) || []) out += fill(k, scopes.concat([{ [k.as]: item }]));
    else if (get(scopes, k.value)) out += fill(k, scopes);
  }
  return out;
}

const [name, w = '1440', h = '1200', ...clicks] = process.argv.slice(2);
const dir = new URL('../project/', import.meta.url);
const src = readFileSync(new URL(name + '.dc.html', dir), 'utf8');
const body = src.slice(src.indexOf('<x-dc>') + 6, src.indexOf('</x-dc>'));
const helmet = (body.match(/<helmet>([\s\S]*?)<\/helmet>/) || ['', ''])[1];
const tpl = body.replace(/<helmet>[\s\S]*?<\/helmet>/, '');
const sm = src.match(/<script type="text\/x-dc" data-dc-script data-props='([^']*)'>([\s\S]*?)<\/script>/);
const props = JSON.parse(sm[1]); const d = {};
for (const k of Object.keys(props)) if (k !== '$preview' && props[k] && 'default' in props[k]) d[k] = props[k].default;
class DCLogic { constructor() { this.props = d; this.state = {}; } setState(o) { this.state = Object.assign({}, this.state, o); } }
const C = new Function('DCLogic', sm[2] + '\nreturn Component;')(DCLogic);
const c = new C();
// Optional clicks before the picture: dotted paths to handlers, e.g. periods.2.pick
for (const path of clicks) { const v = c.renderVals(); get([v], path)(); }
let html = '<!doctype html><html><head><meta charset="utf-8">' + helmet + '</head><body>' + fill(parse(tpl), [c.renderVals()]) + '</body></html>';
// NATURAL=1 drops the page's own min-height, so the size printed is what the content needs.
if (process.env.NATURAL) html = html.replace(/min-height: \d+px; /, '');
const outDir = new URL('../still/', import.meta.url);
mkdirSync(outDir, { recursive: true });
const tag = name + (clicks.length ? '-' + clicks.length : '');
writeFileSync(new URL(tag + '.html', outDir), html);
const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(w), height: Number(h) }, deviceScaleFactor: 1 });
await page.goto(new URL(tag + '.html', outDir).href);
await page.waitForTimeout(1200);
await page.screenshot({ path: new URL(tag + '.png', outDir).pathname, fullPage: true });
const size = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }));
console.log(tag, JSON.stringify(size));
await browser.close();
