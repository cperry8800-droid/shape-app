// A logic check, not a render: every hole resolves, every handler runs, tags balance.
import { readFileSync } from 'node:fs';

const VOID = new Set(['img', 'input', 'br', 'link', 'meta', 'hr']);
const INTERACTIVE = new Set(['a', 'button']);

function parse(tpl) {
  // Tree of { type: 'text' | 'for' | 'if', ... }.
  const re = /<sc-for\s+list="\{\{([^}]+)\}\}"\s+as="([^"]+)"[^>]*>|<\/sc-for>|<sc-if\s+value="\{\{([^}]+)\}\}"[^>]*>|<\/sc-if>/g;
  const root = { type: 'root', kids: [] };
  const stack = [root];
  let last = 0, m;
  while ((m = re.exec(tpl))) {
    if (m.index > last) stack[stack.length - 1].kids.push({ type: 'text', text: tpl.slice(last, m.index) });
    last = re.lastIndex;
    const tok = m[0];
    if (tok.startsWith('<sc-for')) { const n = { type: 'for', list: m[1].trim(), as: m[2], kids: [] }; stack[stack.length - 1].kids.push(n); stack.push(n); }
    else if (tok.startsWith('<sc-if')) { const n = { type: 'if', value: m[3].trim(), kids: [] }; stack[stack.length - 1].kids.push(n); stack.push(n); }
    else { const n = stack.pop(); const want = tok === '</sc-for>' ? 'for' : 'if'; if (!n || n.type !== want) throw new Error('unbalanced ' + tok); }
  }
  if (stack.length !== 1) throw new Error('unclosed sc- tag');
  if (last < tpl.length) root.kids.push({ type: 'text', text: tpl.slice(last) });
  if (/<sc-(for|if)\b/.test(root.kids.filter((k) => k.type === 'text').map((k) => k.text).join(''))) throw new Error('an sc- tag the checker could not read');
  return root;
}

const get = (scopes, path) => {
  const parts = path.split('.');
  for (let i = scopes.length - 1; i >= 0; i--) {
    if (parts[0] in scopes[i]) { let v = scopes[i]; for (const p of parts) { if (v == null) return undefined; v = v[p]; } return v; }
  }
  return undefined;
};

function render(node, scopes, out) {
  for (const k of node.kids) {
    if (k.type === 'text') {
      const re = /(onClick|onChange)="\{\{([^}]+)\}\}"|\{\{([^}]+)\}\}/g;
      let m;
      while ((m = re.exec(k.text))) {
        const path = (m[2] || m[3]).trim();
        if (!/^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/.test(path)) { out.errors.add('not a dotted hole: {{' + path + '}}'); continue; }
        const v = get(scopes, path);
        if (m[1]) { if (typeof v !== 'function') out.errors.add('handler is not a function: ' + path); else out.handlers.push(v); }
        else if (v === undefined || v === null) out.errors.add('hole has no value: ' + path);
        else if (typeof v === 'object' || typeof v === 'function') out.errors.add('hole is not text: ' + path);
        else if (typeof v === 'number' && Number.isNaN(v)) out.errors.add('hole is NaN: ' + path);
        else if (typeof v === 'string' && /undefined|NaN|\[object/.test(v)) out.errors.add('hole text looks broken: ' + path + ' = ' + v);
      }
    } else if (k.type === 'for') {
      const list = get(scopes, k.list);
      if (!Array.isArray(list)) { out.errors.add('list is not an array: ' + k.list); continue; }
      for (const item of list) render(k, scopes.concat([{ [k.as]: item }]), out);
    } else {
      const v = get(scopes, k.value);
      if (typeof v !== 'boolean') out.errors.add('sc-if value is not true/false: ' + k.value + ' (' + typeof v + ')');
      if (v) render(k, scopes, out);
    }
  }
}

function tags(tpl, errors) {
  const re = /<(\/?)([a-zA-Z][\w-]*)\b[^>]*?(\/?)>/g;
  const stack = [];
  let m;
  while ((m = re.exec(tpl))) {
    const name = m[2].toLowerCase();
    if (VOID.has(name) || m[3]) continue;
    if (!m[1]) {
      if (INTERACTIVE.has(name) && stack.some((s) => INTERACTIVE.has(s))) errors.add('<' + name + '> inside a link or button');
      if (name === 'div' && stack.includes('p')) errors.add('<div> inside <p>');
      if ((name === 'div' || name === 'p' || /^h\d$/.test(name)) && (stack.includes('button') || stack.includes('span') && false)) errors.add('<' + name + '> inside <button>');
      if ((name === 'sc-for' || name === 'sc-if') && stack.includes('svg')) errors.add(name + ' inside <svg>');
      stack.push(name);
    } else {
      const open = stack.pop();
      if (open !== name) { errors.add('tag mismatch: <' + open + '> closed by </' + name + '> near ' + tpl.slice(Math.max(0, m.index - 60), m.index + 20).replace(/\n/g, ' ')); return; }
    }
  }
  if (stack.length) errors.add('unclosed: ' + stack.join(' '));
}

export function check(file, walks = 4000) {
  const src = readFileSync(file, 'utf8');
  const errors = new Set();
  if (!src.includes('<script src="./support.js"></script>')) errors.add('no support.js line');
  const body = src.slice(src.indexOf('<x-dc>') + 6, src.indexOf('</x-dc>'));
  const tpl = body.replace(/<helmet>[\s\S]*?<\/helmet>/, '');
  tags(tpl, errors);
  if (/(href|src)="[^"]*\{\{/.test(tpl)) errors.add('a hole inside href or src');
  for (const h of tpl.match(/href="([^"#][^"]*)"/g) || []) { const f = h.slice(6, -1); if (!/^[A-Z][A-Za-z]*\.dc\.html$/.test(f)) errors.add('odd link: ' + f); }
  const links = new Set((tpl.match(/href="([A-Z][A-Za-z]*\.dc\.html)"/g) || []).map((h) => h.slice(6, -1)));
  const sm = src.match(/<script type="text\/x-dc" data-dc-script data-props='([^']*)'>([\s\S]*?)<\/script>/);
  if (!sm) { errors.add('no logic script'); return { errors, links }; }
  const props = JSON.parse(sm[1]);
  const defaults = {};
  for (const k of Object.keys(props)) if (k !== '$preview' && props[k] && 'default' in props[k]) defaults[k] = props[k].default;
  class DCLogic { constructor() { this.props = defaults; this.state = {}; } setState(o) { this.state = Object.assign({}, this.state, o); } }
  const Component = new Function('DCLogic', sm[2] + '\nreturn Component;')(DCLogic);
  const tree = parse(tpl);
  const c = new Component();
  let seedN = 12345;
  const rnd = () => ((seedN = (seedN * 1103515245 + 12345) >>> 0) / 4294967296);
  let renders = 0;
  const seen = new Set();
  for (let i = 0; i <= walks; i++) {
    let vals;
    try { vals = c.renderVals(); } catch (e) { errors.add('renderVals threw: ' + e.message + ' with state ' + JSON.stringify(c.state)); break; }
    const out = { errors: new Set(), handlers: [] };
    render(tree, [vals], out);
    renders++;
    if (vals.is) seen.add(Object.keys(vals.is).find((k) => vals.is[k]));
    for (const e of out.errors) errors.add(e + (vals.is ? ' [screen ' + Object.keys(vals.is).find((k) => vals.is[k]) + ']' : ''));
    if (!out.handlers.length || errors.size > 12) break;
    if (i % 400 === 399) c.state = {};
    try { out.handlers[Math.floor(rnd() * out.handlers.length)]({ target: { value: 'Typed text', checked: true } }); } catch (e) { errors.add('handler threw: ' + e.message); break; }
  }
  return { errors, links, renders, seen: [...seen] };
}

if (process.argv[1] && process.argv[1].endsWith('check.mjs')) {
  const dir = new URL('../project/', import.meta.url);
  const names = process.argv.slice(2);
  let bad = 0;
  const all = new Set(names.map((n) => n + '.dc.html'));
  for (const n of names) {
    const r = check(new URL(n + '.dc.html', dir));
    for (const l of r.links) if (!all.has(l)) r.errors.add('links to a file that is not built: ' + l);
    console.log((r.errors.size ? 'FAIL ' : 'ok   ') + n.padEnd(13), 'renders', r.renders, r.seen && r.seen.length ? 'screens ' + r.seen.join(',') : '', 'links', [...r.links].join(' '));
    for (const e of r.errors) { console.log('   - ' + e); bad++; }
  }
  process.exit(bad ? 1 : 0);
}
