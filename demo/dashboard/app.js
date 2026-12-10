const D = window.__OPIX_DATA__ || JSON.parse(document.getElementById('data').textContent)
const $ = (s, r = document) => r.querySelector(s)
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const sp = (c, s) => `<span class="${c}">${esc(s)}</span>`
const ORDER = { violated: 0, preexisting: 1, holds: 3 }
const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
const I = {
  repo: '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>',
  ext: '<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M3.75 2h3.5a.75.75 0 0 1 0 1.5h-3.5a.25.25 0 0 0-.25.25v8.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-3.5a.75.75 0 0 1 1.5 0v3.5A1.75 1.75 0 0 1 12.25 14h-8.5A1.75 1.75 0 0 1 2 12.25v-8.5C2 2.784 2.784 2 3.75 2Zm6.854-1h4.146a.25.25 0 0 1 .25.25v4.146a.25.25 0 0 1-.427.177L13.03 4.03 9.28 7.78a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042l3.75-3.75-1.543-1.543A.25.25 0 0 1 10.604 1Z"/></svg>',
  dl: '<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z"/><path d="M7.25 7.689V2a.75.75 0 0 1 1.5 0v5.689l1.97-1.969a.749.749 0 1 1 1.06 1.06l-3.25 3.25a.749.749 0 0 1-1.06 0L4.22 6.78a.749.749 0 1 1 1.06-1.06l1.97 1.969Z"/></svg>',
}
const ic = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
Object.assign(I, {
  home: ic('<rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/>'),
  pr: ic('<circle cx="4" cy="3.5" r="1.6"/><circle cx="4" cy="12.5" r="1.6"/><circle cx="12" cy="12.5" r="1.6"/><path d="M4 5.1v5.8M12 10.9V6.5a2 2 0 0 0-2-2H7.4M8.9 3 7.4 4.5 8.9 6"/>'),
  runs: ic('<path d="M1.5 8.5h2.7l1.8-5 3.4 9.5 1.9-4.5h3.2"/>'),
  file: '<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor"><path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z"/></svg>',
  folder: '<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor"><path d="M.513 1.513A1.75 1.75 0 0 1 1.75 1h3.5c.55 0 1.07.26 1.4.7l.9 1.2a.25.25 0 0 0 .2.1H13a1 1 0 0 1 1 1v.5H2.75a.75.75 0 0 0 0 1.5h11.978a1 1 0 0 1 .994 1.117L15 13.25A1.75 1.75 0 0 1 13.25 15H1.75A1.75 1.75 0 0 1 0 13.25V2.75c0-.464.184-.91.513-1.237Z"/></svg>',
  set: ic('<path d="M2 4.5h6.5M11.5 4.5H14M2 11.5h2.5M7.5 11.5H14"/><circle cx="10" cy="4.5" r="1.5"/><circle cx="6" cy="11.5" r="1.5"/>'),
  col: ic('<rect x="1.75" y="2.25" width="12.5" height="11.5" rx="1.5"/><path d="M6 2.5v11M10.5 6.2 8.7 8l1.8 1.8"/>'),
  menu: ic('<path d="M2.5 4h11M2.5 8h11M2.5 12h11"/>'),
  search: ic('<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3.5 3.5"/>'),
  inv: ic('<path d="M8 1.8 13.5 4v4.2c0 3-2.3 5.3-5.5 6-3.2-.7-5.5-3-5.5-6V4z"/><path d="m5.6 8 1.7 1.7L10.6 6.4"/>'),
  q: ic('<path d="M2.5 3.5h11v7.5H8l-3 2.5V11H2.5z"/><path d="M6.6 5.9a1.5 1.5 0 1 1 2 1.4c-.4.2-.6.5-.6.9v.2M8 9.9v.1"/>'),
  gh: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>',
})
const state = { filter: 'all', srcTab: null, type: 'all' }
$('#logo').innerHTML = D.logo
$('#mark').innerHTML = D.mark
const store = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} } }
if (store.get('olympix.sidebar') === 'collapsed') $('#app').classList.add('collapsed')
const me = D.me || { name: '', initials: '', org: '' }
$('#me').textContent = me.initials
$('#ws').innerHTML = `<span class="wi">${esc(me.org.slice(0, 1).toUpperCase())}</span><span class="wn"><b>${esc(me.org)}</b><small>${D.repos.length} repositor${D.repos.length === 1 ? 'y' : 'ies'} connected</small></span>`
$('#ws').title = me.org
$('#menu').innerHTML = I.menu
$('#pmenu').innerHTML = `<div class="who"><span class="av" style="pointer-events:none">${esc(me.initials)}</span><span><b>${esc(me.name)}</b><small>${esc(me.org)}</small></span></div>
  <a href="#/settings" role="menuitem">${I.set}Settings</a>
  <a href="https://github.com/${esc(me.org)}" target="_blank" rel="noopener" role="menuitem">${I.gh}${esc(me.org)} on GitHub<span class="ext">${I.ext}</span></a>`
function setMenu(open) { $('#pmenu').classList.toggle('on', open); $('#me').setAttribute('aria-expanded', open ? 'true' : 'false') }
$('#me').onclick = (e) => { e.stopPropagation(); setMenu(!$('#pmenu').classList.contains('on')) }
document.addEventListener('click', (e) => { if (!e.target.closest('#pmenu')) setMenu(false) })
$('#pmenu').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false) })
$('#menu').onclick = () => $('#app').classList.add('navopen')
$('#scrim').onclick = () => $('#app').classList.remove('navopen')
function sidebar(view) {
  const blocked = D.prs.filter((p) => p.check.conclusion === 'failure').length
  const item = (h, v, icon, label, extra = '') => `<a href="${h}" class="${view === v ? 'on' : ''}" title="${esc(label)}"${view === v ? ' aria-current="page"' : ''}>${icon}<span class="lbl">${esc(label)}</span>${extra}</a>`
  $('#snav').innerHTML = `${item('#/', 'overview', I.home, 'Overview')}
    ${item('#/prs', 'prs', I.pr, 'Open pull requests', `<span class="cnt${blocked ? ' bad' : ''}" title="${blocked ? `${blocked} of ${D.prs.length} blocked` : `${D.prs.length} open`}">${blocked || D.prs.length}</span>${blocked ? '<span class="cdot"></span>' : ''}`)}
    ${item('#/runs', 'runs', I.runs, 'Check runs')}
    ${item('#/questions', 'questions', I.q, 'Questions', D.questions && qOpen() ? `<span class="cnt" title="${qOpen()} open">${qOpen()}</span>` : '')}
    ${item('#/invariants', 'invariants', I.inv, 'Invariants on main')}`
  const col = $('#app').classList.contains('collapsed')
  $('#sfoot').innerHTML = `${item('#/settings', 'settings', I.set, 'Settings')}
    <button class="colbtn" id="colbtn" title="${col ? 'Expand sidebar' : 'Collapse sidebar'}" aria-label="${col ? 'Expand sidebar' : 'Collapse sidebar'}">${I.col}<span class="lbl">Collapse</span></button>`
  $('#colbtn').onclick = () => { const c = $('#app').classList.toggle('collapsed'); store.set('olympix.sidebar', c ? 'collapsed' : 'open'); sidebar(view); requestAnimationFrame(drawEdges) }
}

// ---------- helpers ----------
const prById = (id) => D.prs.find((p) => p.id === id)
const topBump = (p) => (p.deps.find((d) => d.bump === 'major') || p.deps.find((d) => d.bump === 'minor') || p.deps[0]).bump
const pill = (cls, text) => `<span class="pill ${cls}">${esc(text)}</span>`
const statusPill = (i) => pill(i.verdict, i.status)
const handle = (h) => `<span class="handle">@${esc(h)}</span>`
const fsize = (n) => n > 1024 ? (n / 1024).toFixed(n > 10240 ? 0 : 1) + ' KB' : n + ' B'
const short = (s) => s.slice(0, 7)
const ver = (d) => `<span class="ver"><span class="from">${esc(d.frm)}</span><span class="ar">→</span>${esc(d.to)}</span>`
const PKGS = new Set(['next', 'react', 'sharp', 'superstruct', ...D.prs.flatMap((p) => p.deps.map((d) => d.name))])

// ---------- code highlighting ----------
const JSKW = new Set('const let var function return if else new typeof await async require module exports this class extends import from export default for of in instanceof'.split(' '))
const JSLIT = new Set('true false null undefined'.split(' '))
function jsTok(s) {
  let out = '', i = 0
  while (i < s.length) {
    const c = s[i]
    if (s.startsWith('//', i)) { out += sp('co', s.slice(i)); break }
    if (c === '"' || c === "'" || c === '`') { let j = i + 1; while (j < s.length && s[j] !== c) j += s[j] === '\\' ? 2 : 1; out += sp('st', s.slice(i, j + 1)); i = j + 1; continue }
    const m = s.slice(i).match(/^[A-Za-z_$][\w$]*/)
    if (m) {
      const w = m[0], rest = s.slice(i + w.length)
      const cls = JSLIT.has(w) ? 'nu' : JSKW.has(w) ? 'kw' : /^\s*\(/.test(rest) ? 'fn' : /^\s*:(?!:)/.test(rest) || s[i - 1] === '.' ? 'pr' : ''
      out += cls ? sp(cls, w) : esc(w); i += w.length; continue
    }
    const n = s.slice(i).match(/^\d[\d_.]*/)
    if (n) { out += sp('nu', n[0]); i += n[0].length; continue }
    out += esc(c); i++
  }
  return out
}
function shellTok(s, cont) {
  let first = !cont
  return s.replace(/^\$ /, '\u0000').split(/('[^']*'|"[^"]*"|\s+)/).map((t) => {
    if (!t) return ''
    if (t === '\u0000') return '<span class="pm">$ </span>'
    if (t.startsWith('\u0000')) { first = false; return '<span class="pm">$ </span>' + sp('fn', t.slice(1)) }
    if (/^\s+$/.test(t)) return t
    if (/^['"]/.test(t)) return sp('st', t)
    if (first) { first = false; return sp('fn', t) }
    if (/^--?[\w-]+$/.test(t)) return sp('pr', t)
    if (/\.(dfy|json|txt|js|mjs)$/.test(t)) return sp('cf', t)
    return esc(t)
  }).join('')
}
// inline `code`: files, packages, routes, env vars, values and identifiers each get their own color
function inl(t) {
  let cls = ''
  if (/^[A-Z][A-Z0-9]*_[A-Z0-9_]+$/.test(t)) cls = 'ce'
  else if (PKGS.has(t) || /^@[\w.-]+\/[\w.*-]+$/.test(t)) cls = 'cp'
  else if (/^(https?:\/\/|\/)\S*$/.test(t)) cls = 'cu'
  else if (/^\.?[\w@.\-\/*\[\]<> ]*\.(m?[jt]sx?|json|dfy|xml|txt|py|html|md|mjs|cjs|ya?ml)(:\d+)?$/.test(t) && !/\s/.test(t.replace(/<[^>]*>/g, ''))) cls = 'cf'
  else if (/^[\w.\-]+\/[\w.\-\/*\[\]]+$/.test(t)) cls = 'cf'
  else if (/^-?\d[\d,._]*(\s?(px|s|ms|KB|MB))?$/.test(t) || JSLIT.has(t)) cls = 'nu'
  else if (/^[A-Z][A-Za-z0-9]*_[A-Za-z0-9_]+$/.test(t)) cls = 'fn'
  else if (/^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/.test(t)) cls = 'ci'
  else if (/^(next|npx|pnpm|npm|curl|dafny|node) /.test(t)) return `<code class="ic">${shellTok(t)}</code>`
  if (cls) return `<code class="ic"><span class="${cls}">${esc(t)}</span></code>`
  return `<code class="ic">${jsTok(t)}</code>`
}
const tick = (s) => String(s ?? '').split(/`([^`]+)`/).map((part, k) => k % 2 ? inl(part) : esc(part)).join('')

const DFY = {
  kw: new Set('datatype predicate function lemma method requires ensures decreases forall exists var if then else match case assert assume include returns reads modifies while invariant calc ghost const in'.split(' ')),
  ty: new Set('string bool int nat char set seq map Option'.split(' ')),
  lit: new Set('true false'.split(' ')),
  com: '//',
}
const PY = { kw: new Set('def import from for in return if else elif lambda and or not with as is'.split(' ')), ty: new Set('json re sys os open len set sorted print'.split(' ')), lit: new Set('True False None'.split(' ')), com: '#' }
function tokLine(line, L, st) {
  let out = '', i = 0, prevKw = ''
  while (i < line.length) {
    if (st && st.block) { const e = line.indexOf('*/', i); const j = e < 0 ? line.length : e + 2; out += sp('co', line.slice(i, j)); i = j; if (e >= 0) st.block = false; continue }
    if (L.com && line.startsWith(L.com, i)) { out += sp('co', line.slice(i)); break }
    if (st && line.startsWith('/*', i)) { st.block = true; continue }
    const c = line[i]
    if (c === '"') { let j = i + 1; while (j < line.length && line[j] !== '"') j += line[j] === '\\' ? 2 : 1; out += sp('st', line.slice(i, j + 1)); i = j + 1; continue }
    if (c === "'" && line[i + 2] === "'") { out += sp('st', line.slice(i, i + 3)); i += 3; continue }
    const m = line.slice(i).match(/^[A-Za-z_][A-Za-z0-9_?']*/)
    if (m) {
      const w = m[0]
      const cls = L.kw.has(w) ? 'kw' : L.ty.has(w) ? 'ty' : L.lit.has(w) ? 'nu' : (['lemma', 'method', 'predicate', 'function', 'datatype', 'def'].includes(prevKw) ? 'fn' : '')
      out += cls ? sp(cls, w) : esc(w)
      prevKw = L.kw.has(w) ? w : (cls === 'fn' ? '' : prevKw)
      i += w.length; continue
    }
    const n = line.slice(i).match(/^\d+(\.\d+)?/)
    if (n) { out += sp('nu', n[0]); i += n[0].length; continue }
    out += esc(c); i++
  }
  return out
}
const dfyTok = (l) => tokLine(l, DFY)
function jsonLine(l) {
  return esc(l).replace(/(&quot;(?:[^&]|&(?!quot;))*?&quot;)(\s*:)?/g, (m, s, c) => c ? `<span class="pr">${s}</span>${c}` : `<span class="st">${s}</span>`)
    .replace(/(^|[\s:\[,])(-?\d+(?:\.\d+)?)(?=[\s,\]}]|$)/g, '$1<span class="nu">$2</span>').replace(/\b(true|false|null)\b/g, '<span class="nu">$1</span>')
}
function xmlLine(l) {
  return esc(l).replace(/(&lt;\/?)([\w:-]+)([^&]*?)(\/?&gt;)/g, (m, a, n, attrs, b) => `<span class="mu">${a}</span><span class="kw">${n}</span>${attrs.replace(/([\w:-]+)=(&quot;[^&]*&quot;)/g, '<span class="pr">$1</span>=<span class="st">$2</span>')}<span class="mu">${b}</span>`)
}
function diffLine(l) {
  if (/^(---|\+\+\+) /.test(l)) return `<b>${esc(l)}</b>`
  if (/^@@/.test(l)) return esc(l)
  return `<span class="mu">${esc(l[0] || ' ')}</span>${jsTok(l.slice(1))}`
}
function highlight(text, path) {
  const ext = (path.match(/\.([a-z]+)$/) || [])[1]
  const lines = String(text).replace(/\n$/, '').split('\n')
  if (ext === 'dfy') { const st = { block: false }; return lines.map((l) => tokLine(l, DFY, st)) }
  if (ext === 'py') return lines.map((l) => tokLine(l, PY))
  if (ext === 'json') return lines.map(jsonLine)
  if (ext === 'xml') return lines.map(xmlLine)
  if (ext === 'js' || ext === 'mjs' || ext === 'cjs' || ext === 'ts' || ext === 'tsx') return lines.map(jsTok)
  if (ext === 'diff') return lines.map(diffLine)
  if (ext === 'txt') return lines.map((l) => (/\.dfy\(|verifier finished/.test(text) ? dafnyOut(l) : /^HTTP\/|^\$ curl/m.test(text) ? httpOut(l) : esc(l)))
  return lines.map(esc)
}
function diffView(text) {
  const raw = String(text).replace(/\n$/, '').split('\n'), hl = highlight(text, 'x.diff')
  let a = 0, b = 0
  return raw.map((l, k) => {
    let m, c = '', na = '', nb = ''
    if ((m = l.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/))) { a = +m[1]; b = +m[2]; c = ' hh' }
    else if (/^(---|\+\+\+) /.test(l)) c = ' fh'
    else if (l[0] === '-') { c = ' d'; na = a++ }
    else if (l[0] === '+') { c = ' a'; nb = b++ }
    else { na = a++; nb = b++ }
    return `<div class="ln dl2${c}"><span class="no">${na}</span><span class="no">${nb}</span><span class="tx">${hl[k] || ' '}</span></div>`
  }).join('')
}
function sourceView(text, path, hit) {
  if (/\.diff$/.test(path)) return diffView(text)
  return highlight(text, path).map((h, k) => {
    return `<div class="ln${hit && hit.includes(k + 1) ? ' hit' : ''}" data-l="${k + 1}"><span class="no">${k + 1}</span><span class="tx">${h || ' '}</span></div>`
  }).join('')
}
// tool output, as the tool printed it, only colored
function dafnyOut(l) {
  if (/^\$ /.test(l)) return shellTok(l)
  let m
  if ((m = l.match(/^(\s*)([\w.\/-]+\.dfy)\((\d+),(\d+)\)(:\s*)(Error|Related location)?(.*)$/)))
    return `${m[1]}<span class="ref" data-seekname="${esc(m[2])}" data-seekline="${m[3]}">${sp('cf', m[2])}${sp('mu', `(${m[3]},${m[4]})`)}</span>${esc(m[5])}${m[6] === 'Error' ? sp('er', 'Error') : m[6] ? sp('wa', m[6]) : ''}${esc(m[7])}`
  if (/^\s*Related counterexample:/.test(l)) return sp('wa', l)
  if (/^\s*WARNING:/.test(l)) return sp('mu', l)
  if ((m = l.match(/^(\s*)assume (.*)$/))) return `${m[1]}${sp('kw', 'assume')} ${dfyTok(m[2])}`
  if ((m = l.match(/^(\s*\d+ \|)(.*)$/))) return sp('mu', m[1]) + dfyTok(m[2])
  if ((m = l.match(/^(\s*\|)(\s*)(\^+)\s*$/))) return sp('mu', m[1]) + m[2] + sp('er', m[3])
  if (/^\s*\|\s*$/.test(l)) return sp('mu', l)
  if ((m = l.match(/^Dafny program verifier finished with (\d+) verified, (\d+) errors?$/)))
    return `Dafny program verifier finished with ${sp(+m[1] ? 'okc' : 'mu', `${m[1]} verified`)}, ${sp(+m[2] ? 'er' : 'okc', `${m[2]} error${m[2] === '1' ? '' : 's'}`)}`
  return esc(l)
}
function httpOut(l) {
  if (/^\$ /.test(l)) return shellTok(l)
  if (/^ {2,}[-|]/.test(l)) return shellTok(l, true)
  let m
  if ((m = l.match(/^(HTTP\/[\d.]+) (\d{3})(.*)$/))) return `${sp('mu', m[1])} ${sp(+m[2] < 300 ? 'okc' : +m[2] < 400 ? 'wa' : 'er', m[2] + m[3])}`
  if ((m = l.match(/^([A-Za-z][\w-]*):( ?)(.*)$/))) return `${sp('hn', m[1])}:${m[2]}${esc(m[3])}`
  return l ? sp('st', l) : ''
}
function testOut(l) {
  if (/^\s*×/.test(l)) return sp('er', l)
  if (/^\s*✓/.test(l)) return sp('okc', l)
  if (/^\s*→/.test(l)) return sp('wa', l)
  if (/^-/.test(l.trimStart())) return sp('dl b', l)
  if (/^\+/.test(l.trimStart())) return sp('dl', l)
  if (/^(forgot-password|sign-in) /.test(l)) return sp('mu', l)
  return esc(l)
}
const term = (lines, fn) => `<div class="term">${lines.map(fn).join('\n')}</div>`

// ---------- downloads and file viewer ----------
async function saveBlob(name, data) {
  const blob = data instanceof Blob ? data : new Blob([data], { type: 'application/octet-stream' })
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}
function download(pr, path) { saveBlob(path.split('/').pop(), pr.files[path]) }
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 } return t })()
function crc32(b) { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
function zip(entries) {
  const enc = new TextEncoder(), parts = [], central = []; let off = 0
  const now = new Date()
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()
  for (const [name, text] of entries) {
    const nb = enc.encode(name), db = enc.encode(text), crc = crc32(db)
    const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(8, 0, true); h.setUint16(10, dosTime, true); h.setUint16(12, dosDate, true); h.setUint32(14, crc, true); h.setUint32(18, db.length, true); h.setUint32(22, db.length, true); h.setUint16(26, nb.length, true)
    parts.push(new Uint8Array(h.buffer), nb, db)
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(12, dosTime, true); c.setUint16(14, dosDate, true); c.setUint32(16, crc, true); c.setUint32(20, db.length, true); c.setUint32(24, db.length, true); c.setUint16(28, nb.length, true); c.setUint32(42, off, true)
    central.push(new Uint8Array(c.buffer), nb)
    off += 30 + nb.length + db.length
  }
  const size = central.reduce((a, b) => a + b.length, 0)
  const e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, entries.length, true); e.setUint16(10, entries.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true)
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: 'application/zip' })
}
function openFile(pr, path) {
  openModal(`<div class="dh"><div><b class="mono" style="font-size:12.5px;color:var(--c-file)">${esc(path)}</b> <span class="dim" style="margin-left:8px">${fsize(pr.files[path].length)}</span></div>
    <div><button class="btn" data-dl="${esc(path)}">${I.dl} Download</button> <button class="x" data-close>×</button></div></div>
    <div class="db"><div class="src" style="max-height:none">${sourceView(pr.files[path].length > 200000 ? pr.files[path].slice(0, 200000) : pr.files[path], path)}</div></div>`, pr)
}
function openDiff(pr, nodeId) {
  const n = pr.graph.nodes.find((x) => x.id === nodeId)
  openModal(`<div class="dh"><div><b class="mono" style="font-size:12.5px;color:var(--c-file)">${esc(n.file)}</b>${n.full_diff_note ? ` <span class="dim" style="margin-left:8px">${esc(n.full_diff_note)}</span>` : ''}</div><button class="x" data-close>×</button></div>
    <div class="db"><div class="src" style="max-height:none">${sourceView(n.full_diff.join('\n'), 'x.diff')}</div></div>`, pr)
}
function openModal(html, pr) {
  const m = $('#modal'), d = $('#dlg')
  d.innerHTML = html; m.classList.add('on')
  d.querySelectorAll('[data-close]').forEach((b) => b.onclick = closeModal)
  d.querySelectorAll('[data-dl]').forEach((b) => b.onclick = () => download(pr, b.dataset.dl))
}
function closeModal() { $('#modal').classList.remove('on') }
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal() })
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); setMenu(false); $('#app').classList.remove('navopen') } })

function crumbs(parts) {
  $('#crumbs').innerHTML = (parts || []).map((p, k) => k === parts.length - 1 ? `<span class="cur">${p.html || esc(p.t)}</span>` : `<a href="${p.h}">${p.html || esc(p.t)}</a><span class="sep">/</span>`).join('')
}

// ---------- overview ----------
const METHODS = [
  ['Dafny', 'A proof over every input to a model of the code; when the proof fails, the verifier gives the counterexample'],
  ['Differential run', 'The same requests to the base and head builds, compared'],
  ['Test run', 'Your tests, and witness tests Olympix writes for the change, run at base and head'],
  ['Static check', 'Code, build output and package contents compared without running them'],
  ['Impact analysis', 'Finds the invariants a change reaches; the rest hold because nothing they rest on changed'],
]
const isBlocked = (p) => p.check.conclusion === 'failure'
const prStatus = (p) => isBlocked(p) ? pill('blocked', 'Blocked') : pill('pass', 'Passed')
const runsSorted = () => (D.runs || []).slice().sort((a, b) => b.started.localeCompare(a.started))
const fmtTime = (iso) => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
const prByNum = (n) => D.prs.find((p) => p.number === n)
const lastRun = (p, runs = runsSorted()) => runs.find((r) => r.pr === p.number)
function runRows(list) {
  return list.map((r) => {
    const p = prByNum(r.pr), ok = r.conclusion === 'success'
    return `<tr class="row runrow" data-go="#/pr/${p.id}"><td class="bar" style="--b:${ok ? 'var(--ok-bar)' : 'var(--bad-bar)'}"></td>
      <td>${ok ? pill('pass', 'Passed') : pill('blocked', 'Blocked')}</td>
      <td class="tt"><span class="prn">#${p.number}</span><span class="prt">${esc(p.title)}</span></td>
      <td class="rc"><code class="ic">${short(r.head)}</code></td>
      <td class="rc att">${r.attempt > 1 ? `rerun ${r.attempt - 1}` : 'opened'}</td>
      <td class="rtime">${fmtTime(r.started)}</td>
      <td class="rc rtime">${r.duration_s != null ? `${r.duration_s}s` : ''}</td>
      <td style="text-align:right"><a class="glink" href="${esc(r.url)}" target="_blank" rel="noopener">GitHub ${I.ext}</a></td></tr>`
  }).join('')
}
const runHead = '<thead><tr><th style="width:3px;padding:0"></th><th>Result</th><th>Pull request</th><th class="rc">Commit</th><th class="rc">Trigger</th><th>Started</th><th class="rc">Took</th><th></th></tr></thead>'
const nf = (n) => n.toLocaleString('en-US')
const dur = (h) => h < 48 ? `${h < 10 ? h.toFixed(1) : Math.round(h)} h` : `${Math.round(h / 24)} days`
const sinceLabel = () => shortDate(D.demo.signals.since.slice(0, 10)).replace(/, \d{4}$/, '')
// ---------- charts (inline SVG, drawn after the page is in place so they fit its width) ----------
const SVGNS = 'http://www.w3.org/2000/svg'
const niceStep = (v) => { const raw = Math.max(v, 1) / 5, p = Math.pow(10, Math.floor(Math.log10(raw))); for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= raw) return m * p; return 10 * p }
const niceMax = (v) => { const st = niceStep(v); return Math.ceil(Math.max(v, 1) / st) * st }
const roundTop = (x, y, w, h, r) => { r = Math.min(r, w / 2, h); return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z` }
function tipAt(el, x, y, html) {
  let t = el.querySelector('.tip')
  if (!t) { t = document.createElement('div'); t.className = 'tip'; el.appendChild(t) }
  t.innerHTML = html
  t.classList.add('on')
  const w = t.offsetWidth
  t.style.left = Math.min(Math.max(x, w / 2 + 4), el.clientWidth - w / 2 - 4) + 'px'
  t.style.top = y + 'px'
  t.classList.toggle('below', y < t.offsetHeight + 12)
}
const tipOff = (el) => el.querySelector('.tip')?.classList.remove('on')
function axisY(max, H, top, W, left, right, fmt = nf) {
  let g = ''
  const n = Math.round(max / niceStep(max))
  for (let k = 0; k <= n; k++) { const v = max * k / n, y = top + H - H * k / n; g += `<line x1="${left}" x2="${W - right}" y1="${y}" y2="${y}" stroke="#ececf0" stroke-width="1"/><text class="ax" x="${left - 8}" y="${y + 3.5}" text-anchor="end">${fmt(v)}</text>` }
  return g
}
const CH = { accent: '#5b53ff', bad: '#c8382d', faint: '#b8b9c2', warn: '#d6a632' }
function drawCharts() {
  if (!D.demo) return
  for (const [id, draw] of [['ch-backlog', backlogChart], ['ch-weekly', weeklyChart], ['ch-sec', securityChart]]) { const el = $('#' + id); if (el) draw(el) }
}
// open upgrade PRs, each week
function backlogChart(el) {
  const { accent } = CH
  const wk = D.demo.weeks, W = el.clientWidth - 28, Hh = 180, L = 34, Rr = 30, T = 18, B = 24, ph = Hh - T - B
  const max = niceMax(Math.max(...wk.map((w) => w.backlog))), x = (i) => L + (W - L - Rr) * i / (wk.length - 1), y = (v) => T + ph - ph * v / max
  const ci = wk.findIndex((w) => w.week >= D.demo.connected.slice(0, 10)) - 1
  const pts = wk.map((w, i) => `${x(i)},${y(w.backlog)}`).join(' ')
  let s = `<svg height="${Hh}" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Open upgrade PRs each week, from ${wk[0].backlog} to ${wk[wk.length - 1].backlog}; ${wk[ci].backlog} when Olympix was connected">${axisY(max, ph, T, W, L, Rr)}`
  let lastX = -99
  wk.forEach((w, i) => { const m = +w.week.slice(5, 7); if (+w.week.slice(8) <= 7 && x(i) - lastX >= 30) { s += `<text class="ax" x="${x(i)}" y="${Hh - 6}" text-anchor="middle">${MONTHS[m - 1]}</text>`; lastX = x(i) } })
  s += `<line x1="${x(ci)}" x2="${x(ci)}" y1="${T - 4}" y2="${T + ph}" stroke="#9b9da6" stroke-width="1"/><text class="lbm" x="${x(ci) + 6}" y="${T + 6}">Olympix connected</text>`
  s += `<polygon points="${x(0)},${T + ph} ${pts} ${x(wk.length - 1)},${T + ph}" fill="${accent}" fill-opacity=".1"/><polyline points="${pts}" fill="none" stroke="${accent}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`
  const e = wk.length - 1
  s += `<circle cx="${x(ci)}" cy="${y(wk[ci].backlog)}" r="4" fill="${accent}" stroke="#fff" stroke-width="2"/><text class="lb" x="${x(ci) - 8}" y="${y(wk[ci].backlog) - 8}" text-anchor="end">${wk[ci].backlog}</text>`
  s += `<circle cx="${x(e)}" cy="${y(wk[e].backlog)}" r="4" fill="${accent}" stroke="#fff" stroke-width="2"/><text class="lb" x="${x(e) + 8}" y="${y(wk[e].backlog) + 4}">${wk[e].backlog}</text>`
  s += `<line class="xh" x1="0" x2="0" y1="${T}" y2="${T + ph}" stroke="#6a6c75" stroke-width="1" opacity="0"/><circle class="xd" r="4" fill="${accent}" stroke="#fff" stroke-width="2" opacity="0"/><rect x="${L}" y="${T}" width="${W - L - Rr}" height="${ph}" fill="transparent"/></svg>`
  el.innerHTML = s
  const svg = el.querySelector('svg'), xh = svg.querySelector('.xh'), xd = svg.querySelector('.xd')
  svg.onmousemove = (ev) => {
    const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(e, Math.round((ev.clientX - r.left - L) / (W - L - Rr) * e)))
    xh.setAttribute('x1', x(i)); xh.setAttribute('x2', x(i)); xh.setAttribute('opacity', 1); xd.setAttribute('cx', x(i)); xd.setAttribute('cy', y(wk[i].backlog)); xd.setAttribute('opacity', 1)
    tipAt(el, x(i) + 14, y(wk[i].backlog) + 6, `Week of ${shortDate(wk[i].week).replace(/, \d{4}$/, '')}<br><b>${wk[i].backlog}</b> open upgrade PRs`)
  }
  svg.onmouseleave = () => { xh.setAttribute('opacity', 0); xd.setAttribute('opacity', 0); tipOff(el) }
}
// security fix PRs, median time open by month
function securityChart(el) {
  const { accent, faint } = CH
  const ms = D.demo.security_months.filter((m) => m.median_hours != null), cm = D.demo.connected.slice(0, 7)
  const W = el.clientWidth - 28, Hh = 180, L = 34, Rr = 8, T = 18, B = 24, ph = Hh - T - B
  const days = ms.map((m) => m.median_hours / 24), max = niceMax(Math.max(...days)), band = (W - L - Rr) / ms.length, bw = Math.min(24, band * 0.6)
  const y = (v) => T + ph - ph * v / max
  const peak = days.indexOf(Math.max(...days)), e = ms.length - 1
  let s = `<svg height="${Hh}" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Median time a security fix PR stayed open, by month: ${dur(ms[peak].median_hours)} at the worst before Olympix, ${dur(ms[e].median_hours)} in ${MONTHS[+ms[e].month.slice(5) - 1]}">${axisY(max, ph, T, W, L, Rr, (v) => `${Math.round(v)}d`)}`
  ms.forEach((m, i) => {
    const cx = L + band * i + band / 2, h = Math.max(2, ph * days[i] / max), after = m.month >= cm
    s += `<path d="${roundTop(cx - bw / 2, T + ph - h, bw, h, Math.min(4, h))}" fill="${after ? accent : faint}"/>`
    if (band >= 26 || i % 2 === 0) s += `<text class="ax" x="${cx}" y="${Hh - 6}" text-anchor="middle">${MONTHS[+m.month.slice(5) - 1]}</text>`
    if (i === peak || i === e) s += `<text class="lb" x="${cx}" y="${T + ph - h - 6}" text-anchor="middle">${dur(m.median_hours)}</text>`
    s += `<rect class="hit" data-i="${i}" x="${L + band * i}" y="${T}" width="${band}" height="${ph}" fill="transparent"/>`
  })
  el.innerHTML = s + `</svg><div class="legend" style="margin-top:4px"><span><i style="background:${faint}"></i>Before Olympix</span><span><i style="background:${accent}"></i>With Olympix</span></div>`
  el.querySelectorAll('.hit').forEach((r) => {
    r.onmouseenter = () => { const i = +r.dataset.i, m = ms[i]; tipAt(el, L + band * i + band / 2 + 14, y(days[i]) + 6, `${MONTHS[+m.month.slice(5) - 1]} ${m.month.slice(0, 4)}<br>median <b>${dur(m.median_hours)}</b> open · ${m.n} security PRs`) }
    r.onmouseleave = () => tipOff(el)
  })
}
const TYPES = [['all', 'All changes'], ['code', 'Code changes'], ['upgrade', 'Dependency upgrades']]
const kindOf = (p) => p.kind || 'upgrade'
const KIND_LABEL = { code: 'Code change', upgrade: 'Dependency upgrade' }
const typeTag = (p) => `<span class="ttag ${kindOf(p)}">${KIND_LABEL[kindOf(p)]}</span>`
const isReview = (p) => p.check.conclusion === 'neutral'
const typeOn = (k) => state.type === 'all' || state.type === k
const openPrs = () => D.prs.filter((p) => typeOn(kindOf(p)))
function typeSwitch() {
  return `<div class="seg" role="tablist" aria-label="Change type">${TYPES.map(([k, t]) => `<button role="tab" aria-selected="${state.type === k}" class="${state.type === k ? 'on' : ''}" data-type="${k}">${t}</button>`).join('')}</div>`
}
function sig() {
  const u = D.demo.signals, c = D.demo.changes.signals, up = typeOn('upgrade'), co = typeOn('code')
  const open = openPrs()
  return {
    merged: (up ? u.merged_safe : 0) + (co ? c.merged_safe : 0),
    mergedSplit: state.type === 'all' ? `${nf(c.merged_safe)} code changes · ${nf(u.merged_safe)} upgrades` : 'every invariant held',
    blocked: (up ? u.blocked : 0) + (co ? c.blocked : 0) + open.filter(isBlocked).length,
    fixed: (up ? u.fixed : 0) + (co ? c.fixed : 0), held: up ? u.held : 0, openBlocked: open.filter(isBlocked).length,
    review: co ? c.review + open.filter(isReview).length : 0, openReview: open.filter(isReview).length,
    checked: (up ? u.checked : 0) + (co ? c.checked : 0),
  }
}
function historyStats() {
  const g = sig(), cat = D.demo.catalog
  const tiles = [
    `<div class="stat"><div class="sl"><i class="dot ok"></i>Merged safely</div><div class="sv">${nf(g.merged)}</div><div class="sf">${g.mergedSplit}</div></div>`,
    `<div class="stat"><div class="sl"><i class="dot bad"></i>Breaking changes blocked</div><div class="sv">${nf(g.blocked)}</div><div class="sf">${nf(g.fixed)} fixed, then merged${g.held ? ` · ${g.held} kept on the old version` : ''}${g.openBlocked ? ` · ${g.openBlocked} still open` : ''}</div></div>`,
    state.type === 'upgrade'
      ? `<div class="stat"><div class="sl">Security fixes, time open</div><div class="sv unit">${dur(D.demo.signals.security_hours_now)}</div><div class="sf">median, last 60 days · was ${dur(D.demo.signals.security_hours_before)}</div></div>`
      : `<div class="stat"><div class="sl"><i class="dot warn"></i>Behavior changes confirmed</div><div class="sv">${nf(g.review)}</div><div class="sf">Needs review, then the owner confirmed${g.openReview ? ` · ${g.openReview} waiting` : ''}</div></div>`,
    `<a class="stat link" href="#/invariants"><div class="sl">Invariants on main</div><div class="sv">${nf(cat.n)}</div><div class="sf">every PR is checked against all of them</div></a>`,
  ]
  return `<div class="stats">${tiles.join('')}</div>`
}
function historyCharts() {
  const wide = `<section class="panel wide"><div class="ph"><h3>${state.type === 'upgrade' ? 'Upgrade PRs' : state.type === 'code' ? 'Code change PRs' : 'Pull requests'} checked each week</h3><div class="legend"><span><i style="background:var(--accent)"></i>Merged safely</span>${state.type !== 'upgrade' ? '<span><i style="background:var(--warn-bar)"></i>Behavior change confirmed</span>' : ''}<span><i style="background:var(--bad-bar)"></i>Blocked</span></div></div><div class="chart" id="ch-weekly"></div></section>`
  if (state.type === 'upgrade') return `<div class="charts">
    <section class="panel"><div class="ph"><h3>Open upgrade PRs</h3><span class="note">Each week, ${MONTHS[new Date(Date.parse(D.demo.weeks[0].week) + 6 * 864e5).getUTCMonth()]} to ${MONTHS[+D.demo.now.slice(5, 7) - 1]}</span></div><div class="chart" id="ch-backlog"></div></section>
    <section class="panel"><div class="ph"><h3>Security fix PRs, median time open</h3><span class="note">By month merged</span></div><div class="chart" id="ch-sec"></div></section>
    ${wide}</div>`
  return `<div class="charts">${wide}${byTypePanel()}${catalogPanel()}</div>`
}
function byTypePanel() {
  const u = D.demo.signals, c = D.demo.changes.signals
  const openOf = (k) => D.prs.filter((p) => kindOf(p) === k)
  const rows = [
    { k: 'code', t: 'Code changes', n: c.checked + openOf('code').length, m: c.merged_safe, r: c.review + openOf('code').filter(isReview).length, b: c.blocked + openOf('code').filter(isBlocked).length },
    { k: 'upgrade', t: 'Dependency upgrades', n: u.checked + openOf('upgrade').length, m: u.merged_safe, r: 0, b: u.blocked + openOf('upgrade').filter(isBlocked).length },
  ]
  const max = Math.max(...rows.map((r) => r.n))
  const seg = (n, cls, label) => n ? `<i class="${cls}" style="flex:${n}" title="${nf(n)} ${label}"></i>` : ''
  return `<section class="panel"><div class="ph"><h3>By type of change</h3><span class="note">Since ${sinceLabel()}</span></div>
    <div class="bytype">${rows.map((r) => `<div class="bt${state.type !== 'all' && state.type !== r.k ? ' dimmed' : ''}" data-type="${r.k}" role="button" tabindex="0">
      <div class="btl"><b>${r.t}</b><span>${nf(r.n)} checked</span></div>
      <div class="btbar" style="width:${Math.max(8, 100 * r.n / max)}%">${seg(r.m, 'm', 'merged safely')}${seg(r.r, 'r', 'behavior changes confirmed')}${seg(r.b, 'b', 'blocked')}</div>
      <div class="btn2"><span><i class="dot ok"></i>${nf(r.m)} merged safely</span>${r.k === 'code' ? `<span><i class="dot warn"></i>${nf(r.r)} confirmed</span>` : ''}<span><i class="dot bad"></i>${nf(r.b)} blocked</span></div></div>`).join('')}
    </div></section>`
}
function catalogPanel() {
  const C = D.catalog_summary
  if (!C) return ''
  const max = Math.max(...C.sources.map((s) => s.n))
  return `<section class="panel"><div class="ph"><h3>Invariants on main</h3><a class="glink" href="#/invariants">Browse all ${nf(C.n)}</a></div>
    <div class="srcbars">${C.sources.map((s) => `<a class="sb" href="#/invariants?source=${s.key}"><span class="sbl">${esc(s.label)}</span><span class="sbb"><i style="width:${100 * s.n / max}%"></i></span><span class="sbn">${nf(s.n)}</span></a>`).join('')}</div>
    <p class="note" style="margin:10px 14px 12px">Mined from the repository at <code class="ic">${short(C.sha)}</code>. Each one links to the line it came from.</p></section>`
}
function reposPanel() {
  const rows = D.demo.repos.filter((r) => r.invariants || r.checked).slice().sort((a, b) => b.open - a.open || b.invariants - a.invariants)
  const col = (r, k) => state.type === 'upgrade' ? r['up_' + k] : state.type === 'code' ? r['code_' + k] : r[k]
  const openN = (r) => D.prs.filter((p) => typeOn(kindOf(p)) && (p.dir || '/apps/www') === r.dir).length
  const tot = (f) => rows.reduce((a, r) => a + f(r), 0)
  const last = rows.reduce((a, r) => (r.last_check > a ? r.last_check : a), '')
  const repo = D.repos[0]
  const num = (n, bad) => `<td class="num${bad && n ? ' bad' : ''}">${n ? nf(n) : '<span class="dim">0</span>'}</td>`
  return `<section class="panel"><div class="ph"><h3>Repositories</h3><span class="note">${D.repos.length} connected · ${rows.length} projects</span></div>
    <table class="idx repos"><thead><tr><th>Repository</th><th class="num">Invariants on main</th><th class="num">PRs checked</th><th class="num">Merged safely</th><th class="num">Blocked</th><th class="num">Open</th><th>Last check</th></tr></thead><tbody>
    <tr class="grp"><td><a href="${esc(repo.url)}" target="_blank" rel="noopener">${I.repo}<span class="mono">${esc(repo.name)}</span></a></td>${num(D.catalog_summary ? D.catalog_summary.n : tot((r) => r.invariants))}${num(tot((r) => col(r, 'checked')))}${num(tot((r) => col(r, 'merged')))}${num(tot((r) => col(r, 'blocked')), true)}${num(tot(openN))}<td class="rtime">${fmtTime(last)}</td></tr>
    ${rows.map((r) => `<tr class="row" data-go="#/invariants?area=${encodeURIComponent(r.dir)}"><td class="pj">${I.folder}<span class="mono">${esc(r.dir.replace(/^\//, ''))}</span></td>${num(r.invariants)}${num(col(r, 'checked'))}${num(col(r, 'merged'))}${num(col(r, 'blocked'), true)}${num(openN(r))}<td class="rtime">${r.last_check ? fmtTime(r.last_check) : ''}</td></tr>`).join('')}
    </tbody></table></section>`
}
function prSubline(p) {
  if (kindOf(p) === 'upgrade') return `<span class="mono">${esc(p.deps[0].name)}</span> ${ver(p.deps[0])}`
  return `${esc(p.change.type_label)} · ${p.change.files} file${p.change.files !== 1 ? 's' : ''} changed${p.change.co_authored ? ' · AI co-authored' : ''}`
}
const prOutcome = (p) => isBlocked(p) ? pill('blocked', 'Blocked') : isReview(p) ? pill('review', 'Needs review') : pill('pass', 'Passed')
function recentPanels() {
  const open = openPrs().map((p) => {
    const t = p.counts.violated + p.counts.holds
    return `<div class="rl row" data-go="#/pr/${p.id}">${prOutcome(p)}<div class="rm"><div class="t"><span class="prn">#${p.number}</span><span class="prt">${esc(p.title)}</span></div><div class="m">${typeTag(p)} ${prSubline(p)}</div></div>
      <div class="rr">${p.counts.violated ? `<b class="bad">${p.counts.violated} of ${t} violated</b>` : `<b class="ok">All ${t} held</b>`}</div></div>`
  }).join('')
  const up = typeOn('upgrade') ? D.demo.prs.filter((x) => x.outcome === 'merged').map((x) => ({ ...x, k: 'upgrade' })) : []
  const co = typeOn('code') ? D.demo.changes.prs.filter((x) => x.outcome === 'merged' || x.outcome === 'approved').map((x) => ({ ...x, k: 'code' })) : []
  const safe = up.concat(co).sort((a, b) => b.closed.localeCompare(a.closed)), merged = safe.slice(0, 4)
  const mrow = (x) => `<div class="rl">${x.outcome === 'approved' ? pill('review', 'Confirmed') : pill('pass', 'Merged')}<div class="rm"><div class="t"><span class="prt">${esc(x.k === 'upgrade' ? x.title.replace(/ from \S+ to \S+ in \S+$/, '') : x.title)}</span>${x.num ? `<span class="prn" style="margin-left:6px">#${x.num}</span>` : ''}${x.security ? '<span class="tag">security</span>' : ''}</div>
      <div class="m">${typeTag({ kind: x.k })} <span class="mono">${esc(x.dir.replace(/^\//, ''))}</span>${x.k === 'upgrade' ? ' ' + ver({ frm: x.from, to: x.to }) : ''}</div></div><div class="rr rtime">${fmtTime(x.closed)}</div></div>`
  return `<div class="cols2">
    <section class="panel"><div class="ph"><h3>Open pull requests</h3><a class="glink" href="#/prs">All open</a></div>${open || '<div class="empty">None open.</div>'}</section>
    <section class="panel"><div class="ph"><h3>Recently merged</h3><span class="note">every invariant held, or the owner confirmed the change</span></div>${merged.map(mrow).join('')}${safe.length > merged.length ? `<div class="rl more">… ${nf(safe.length - merged.length)} more</div>` : ''}</section>
  </div>`
}
function weeklySeries() {
  const from = D.demo.connected.slice(0, 10)
  const m = new Map()
  const add = (w, k, n) => { if (!m.has(w)) m.set(w, { week: w, merged: 0, review: 0, blocked: 0 }); m.get(w)[k] += n }
  if (typeOn('upgrade')) D.demo.weeks.forEach((w) => { if (w.week >= '2026-05-25') { add(w.week, 'merged', w.merged); add(w.week, 'blocked', w.blocked) } })
  if (typeOn('code')) D.demo.changes.weeks.forEach((w) => { add(w.week, 'merged', w.merged); add(w.week, 'review', w.approved); add(w.week, 'blocked', w.fixed) })
  return [...m.values()].filter((w) => w.week >= '2026-06-01' || w.week >= from).sort((a, b) => a.week.localeCompare(b.week))
}
// checked each week since connected: merged safely, behavior change confirmed, blocked
function weeklyChart(el) {
  const { accent, bad, warn } = CH
  const wk = weeklySeries()
  const W = el.clientWidth - 28, Hh = 190, L = 40, Rr = 8, T = 14, B = 24, ph = Hh - T - B
  const max = niceMax(Math.max(...wk.map((w) => w.merged + w.review + w.blocked))), band = (W - L - Rr) / wk.length, bw = Math.min(24, band * 0.62)
  const y = (v) => T + ph - ph * v / max
  let s = `<svg height="${Hh}" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Pull requests checked each week since Olympix was connected">${axisY(max, ph, T, W, L, Rr)}`, lastX = -99
  wk.forEach((w, i) => {
    const cx = L + band * i + band / 2, x0 = cx - bw / 2
    const parts = [[w.merged, accent], [w.review, warn], [w.blocked, bad]].filter((p) => p[0] > 0)
    let top = T + ph
    parts.forEach(([n, c], k) => {
      const h = ph * n / max, gap = k ? 2 : 0
      top -= h + gap
      s += k === parts.length - 1 ? `<path d="${roundTop(x0, top, bw, h, Math.min(4, h))}" fill="${c}"/>` : `<rect x="${x0}" y="${top}" width="${bw}" height="${h}" fill="${c}"/>`
    })
    if (+w.week.slice(8) <= 7 && cx - lastX >= 30) { s += `<text class="ax" x="${cx}" y="${Hh - 6}" text-anchor="middle">${MONTHS[+w.week.slice(5, 7) - 1]}</text>`; lastX = cx }
    s += `<rect class="hit" data-i="${i}" x="${L + band * i}" y="${T}" width="${band}" height="${ph}" fill="transparent"/>`
  })
  el.innerHTML = s + '</svg>'
  el.querySelectorAll('.hit').forEach((r) => {
    r.onmouseenter = () => { const i = +r.dataset.i, w = wk[i]; tipAt(el, L + band * i + band / 2 + 14, y(w.merged + w.review + w.blocked) + 6, `Week of ${shortDate(w.week).replace(/, \d{4}$/, '')}<br><span class="k" style="background:${accent}"></span><b>${w.merged}</b> merged safely${state.type !== 'upgrade' ? `<br><span class="k" style="background:${warn}"></span><b>${w.review}</b> behavior change confirmed` : ''}<br><span class="k" style="background:${bad}"></span><b>${w.blocked}</b> blocked`) }
    r.onmouseleave = () => tipOff(el)
  })
}
function overview() {
  if (!D.demo) return prsPage()
  crumbs([])
  const last = runsSorted()[0]
  return `<div class="h1row"><h1>Overview</h1>${typeSwitch()}</div>
  <div class="sub">Every pull request, code changes and dependency upgrades alike, checked against the invariants on main since ${sinceLabel()}.${last ? ` Last check ${fmtTime(last.started)}.` : ''}</div>
  ${historyStats()}
  ${historyCharts()}
  ${reposPanel()}
  ${recentPanels()}
  <p class="fnote">The history on this page is illustrative: the repository's real merged PRs, dependencies and npm release dates, with simulated outcomes. The invariants on main, the open pull requests and their checks are real.</p>`
}

// ---------- invariants on main ----------
const CAT = { rows: null, loading: null, err: null }
function loadCatalog() {
  if (CAT.rows || CAT.loading) return CAT.loading
  if (D.catalog) { setCatalog(D.catalog); return Promise.resolve() }
  CAT.loading = fetch(D.catalog_url, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
    .then((c) => { setCatalog(c); if (parse().view === 'invariants') render() })
    .catch(() => { CAT.err = true; if (parse().view === 'invariants') render() })
  return CAT.loading
}
function setCatalog(c) {
  CAT.meta = c
  CAT.rows = c.rows.map((r) => ({ id: r[0], src: r[1], cat: r[2], s: r[3], f: c.files[r[4]], l: r[5], o: r[6], cr: r[7], t: r[8], lc: r[3].toLowerCase() }))
  CAT.areas = [...new Set(CAT.rows.map((r) => areaOf(r.f)))].sort()
  CAT.owners = [...new Set(CAT.rows.map((r) => r.o).filter(Boolean))].sort()
  CAT.cats = [...new Set(CAT.rows.map((r) => r.cat))].sort()
}
const areaOf = (f) => { const p = f.split('/'); return '/' + (['apps', 'packages', 'e2e'].includes(p[0]) ? p.slice(0, 2).join('/') : p[0]) }
const SRC_LABEL = { tests: 'Test case', validation: 'Form rule', redirect: 'Redirect rule', permission: 'Permission check' }
const SRC_GROUND = { tests: 'Asserted by your tests', validation: 'Written in your code', redirect: 'Written in your code', permission: 'Written in your code' }
const ASK = [
  { q: 'What guards sign in, MFA and password reset?', f: { cat: 'auth' }, kw: ['sign-in', 'signin', 'sign in', 'mfa', 'password', 'recovery', 'totp', 'factor', 'gotrue'] },
  { q: 'What must a member be allowed to do before Studio lets them act?', f: { src: 'permission' } },
  { q: 'Which rules protect billing and compute charges?', f: { cat: 'billing' } },
  { q: 'Which old docs links still have to land somewhere?', f: { src: 'redirect', area: '/apps/docs' } },
  { q: 'What does the database tooling promise about the SQL it writes?', f: { area: '/packages/pg-meta' } },
]
function invQuery() {
  const h = location.hash.split('?')[1] || ''
  const p = new URLSearchParams(h)
  return { src: p.get('source') || '', area: p.get('area') || '', cat: p.get('category') || '', owner: p.get('owner') || '', cr: p.get('criticality') || '', q: p.get('q') || '', ask: p.get('ask'), sort: p.get('sort') || 'id', page: +(p.get('page') || 1) }
}
function invHash(q, patch) {
  const n = { ...q, ...patch }, p = new URLSearchParams()
  if (n.src) p.set('source', n.src); if (n.area) p.set('area', n.area); if (n.cat) p.set('category', n.cat); if (n.owner) p.set('owner', n.owner)
  if (n.cr) p.set('criticality', n.cr); if (n.q) p.set('q', n.q); if (n.ask != null && n.ask !== '') p.set('ask', n.ask); if (n.sort && n.sort !== 'id') p.set('sort', n.sort); if (n.page > 1) p.set('page', n.page)
  const s = p.toString(); return '#/invariants' + (s ? '?' + s : '')
}
function invFilter(q, extra) {
  const words = (q.q || '').toLowerCase().split(/\s+/).filter(Boolean)
  return CAT.rows.filter((r) => (!q.src || r.src === q.src) && (!q.area || areaOf(r.f) === q.area) && (!q.cat || r.cat === q.cat) && (!q.owner || r.o === q.owner) && (!q.cr || r.cr === q.cr)
    && words.every((w) => r.lc.includes(w) || r.f.toLowerCase().includes(w)) && (!extra || extra(r)))
}
const topBy = (rows, key, n = 3) => Object.entries(rows.reduce((a, r) => { const k = key(r); if (k) a[k] = (a[k] || 0) + 1; return a }, {})).sort((a, b) => b[1] - a[1]).slice(0, n)
function askAnswer(q) {
  const a = ASK[+q.ask]
  if (!a) return ''
  const kw = a.kw ? (r) => a.kw.some((w) => r.lc.includes(w) || r.f.toLowerCase().includes(w)) : null
  const rows = invFilter({ ...q, ...a.f, q: '' }, kw)
  const bySrc = topBy(rows, (r) => SRC_LABEL[r.src], 4), byArea = topBy(rows, (r) => areaOf(r.f), 3), byOwner = topBy(rows, (r) => r.o, 3)
  const files = topBy(rows, (r) => r.f.split('/').pop(), 4)
  return `<div class="answer"><div class="aq">${esc(a.q)}</div>
    <p><b>${nf(rows.length)}</b> invariants on main answer this: ${bySrc.map(([k, n]) => `${nf(n)} ${k.toLowerCase()}${n !== 1 ? 's' : ''}`).join(', ')}.
    Most are in ${byArea.map(([k, n]) => `<code class="ic">${esc(k.slice(1))}</code> (${nf(n)})`).join(', ')}${byOwner.length ? `, owned by ${byOwner.map(([k]) => `<span class="mono">@supabase/${esc(k)}</span>`).join(' and ')}` : ''}.
    The files that state the most are ${files.map(([k, n]) => `<code class="ic">${esc(k)}</code> (${n})`).join(', ')}.</p>
    <p class="dim">Answered from the catalog below, which is filtered to these ${nf(rows.length)}. Every PR that reaches one of them is checked against it.</p></div>`
}
function invariantsPage() {
  crumbs([])
  const C = D.catalog_summary
  const head = `<div class="h1row"><h1>Invariants on main</h1><span class="note mono">${short(C.sha)}</span></div>
    <div class="sub">${nf(C.n)} behaviors this repository already states, mined from main. Every pull request is checked against all of them: the ones a change can reach are checked, and the rest hold because the change cannot reach them.</div>`
  loadCatalog()
  if (CAT.err) return head + '<div class="empty" style="margin-top:18px">The catalog could not load. Reload the page to try again.</div>'
  if (!CAT.rows) return head + '<div class="empty" style="margin-top:18px">Loading the catalog…</div>'
  const q = invQuery()
  const a = q.ask != null && ASK[+q.ask]
  const kw = a && a.kw ? (r) => a.kw.some((w) => r.lc.includes(w) || r.f.toLowerCase().includes(w)) : null
  const fq = a ? { ...q, ...a.f, q: '' } : q
  let rows = invFilter(fq, kw)
  const CRO = { High: 0, Medium: 1, Low: 2 }
  const sorts = { id: (x, y) => x.id.localeCompare(y.id), area: (x, y) => x.f.localeCompare(y.f) || x.l - y.l, owner: (x, y) => (x.o || '~').localeCompare(y.o || '~') || x.id.localeCompare(y.id), criticality: (x, y) => CRO[x.cr] - CRO[y.cr] || x.id.localeCompare(y.id), source: (x, y) => x.src.localeCompare(y.src) || x.id.localeCompare(y.id) }
  rows = rows.slice().sort(sorts[q.sort] || sorts.id)
  const per = 50, pages = Math.max(1, Math.ceil(rows.length / per)), page = Math.min(q.page, pages), shown = rows.slice((page - 1) * per, page * per)
  const sel = (key, label, opts, cur) => `<label class="fsel"><span>${label}</span><select data-inv="${key}"><option value="">All</option>${opts.map(([v, t]) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`
  const th = (k, t, cls = '') => `<th class="${cls}"><a href="${invHash(q, { sort: k, page: 1 })}" class="${q.sort === k ? 'on' : ''}">${t}</a></th>`
  const ground = (r) => `<span class="gchip ${r.src === 'tests' ? 'tests' : 'code'}">${SRC_GROUND[r.src]}</span>`
  const bySrc = topBy(rows, (r) => r.src, 4)
  return `${head}
  <section class="panel askp"><div class="askrow"><span class="askic">${I.search}</span><input id="invq" type="search" placeholder="Search ${nf(C.n)} invariants, or pick a question below" value="${esc(q.q)}" autocomplete="off"></div>
    <div class="chips">${ASK.map((x, k) => `<a class="qchip${String(k) === q.ask ? ' on' : ''}" href="${invHash({}, { ask: String(k) })}">${esc(x.q)}</a>`).join('')}</div>
    ${a ? askAnswer(q) : ''}</section>
  <div class="frow">${sel('src', 'Source', Object.entries(SRC_LABEL).map(([k, t]) => [k, t + 's']), q.src)}${sel('area', 'Project', CAT.areas.map((x) => [x, x.slice(1)]), q.area)}${sel('cat', 'Area', CAT.cats.map((x) => [x, x[0].toUpperCase() + x.slice(1)]), q.cat)}${sel('owner', 'Owner', CAT.owners.map((x) => [x, '@supabase/' + x]), q.owner)}${sel('cr', 'Criticality', ['High', 'Medium', 'Low'].map((x) => [x, x]), q.cr)}
    ${q.src || q.area || q.cat || q.owner || q.cr || q.q || a ? `<a class="glink" href="#/invariants">Clear</a>` : ''}</div>
  <section class="panel"><div class="ph"><h3>${nf(rows.length)} invariant${rows.length !== 1 ? 's' : ''}</h3><span class="note">${bySrc.map(([k, n]) => `${nf(n)} ${SRC_LABEL[k].toLowerCase()}${n !== 1 ? 's' : ''}`).join(' · ')}</span></div>
    <table class="idx invt"><thead><tr>${th('id', 'ID')}<th>Invariant</th>${th('source', 'Source')}${th('area', 'Where')}${th('owner', 'Owner')}${th('criticality', 'Criticality')}</tr></thead><tbody>
    ${shown.map((r) => `<tr><td class="mono dim">${r.id}</td><td class="stmt">${tick(r.s)}</td><td>${ground(r)}<div class="dim small">${SRC_LABEL[r.src]}${r.t === 'e2e' ? ', end to end' : ''}</div></td>
      <td><a class="srcl" href="${esc(CAT.meta.url + r.f)}#L${r.l}" target="_blank" rel="noopener">${esc(r.f.split('/').pop())}:${r.l}</a><div class="dim small mono">${esc(areaOf(r.f).slice(1))}</div></td>
      <td class="small">${r.o ? `<span class="mono">@supabase/${esc(r.o)}</span>` : '<span class="dim">none</span>'}</td><td>${pill('cr' + r.cr.toLowerCase(), r.cr)}</td></tr>`).join('')}
    </tbody></table>
    ${pages > 1 ? `<div class="pager"><span class="dim">${nf((page - 1) * per + 1)} to ${nf(Math.min(page * per, rows.length))} of ${nf(rows.length)}</span>${page > 1 ? `<a class="btn" href="${invHash(q, { page: page - 1 })}">Previous</a>` : ''}${page < pages ? `<a class="btn" href="${invHash(q, { page: page + 1 })}">Next</a>` : ''}</div>` : ''}
  </section>
  <p class="fnote">Mined so far from test cases, form rules, redirect rules and permission checks. History, API schemas and documentation add more as the repository is read further. Owners come from CODEOWNERS.</p>`
}
function bindInvariants() {
  const q = invQuery()
  document.querySelectorAll('[data-inv]').forEach((s) => s.onchange = () => { location.hash = invHash({ ...q, ask: null }, { [s.dataset.inv]: s.value, page: 1 }) })
  const box = $('#invq')
  if (box) {
    let t
    box.oninput = () => { clearTimeout(t); t = setTimeout(() => { const pos = box.selectionStart; history.replaceState(null, '', invHash({ ...q, ask: null }, { q: box.value, page: 1 })); render(); const b = $('#invq'); b.focus(); b.setSelectionRange(pos, pos) }, 220) }
  }
}

// ---------- questions and setup ----------
const QK = 'olx-answers', EK = 'olx-enforce', OK_ = 'olx-owners'
const qLoad = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') } catch (e) { return {} } }
const qSave = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
const ANS = { yes: 'Yes, always', no: 'No, not always', unsure: 'Not sure' }
const qOpen = () => { const Q = D.questions; if (!Q) return 0; const a = qLoad(QK); return Q.open - Q.items.filter((q) => a[q.id]).length }
function questionsPage() {
  crumbs([])
  const Q = D.questions, a = qLoad(QK), en = qLoad(EK), ow = qLoad(OK_)
  const blocking = Q.items.filter((q) => q.blocking.length && !a[q.id])
  const tab = state.qtab || 'open'
  const shown = Q.items.filter((q) => tab === 'answered' ? a[q.id] : tab === 'blocking' ? q.blocking.length && !a[q.id] : !a[q.id])
  const cs = D.catalog_summary, conn = fmtDate(D.demo.connected.slice(0, 10))
  const lv = (k) => Q.levels.find((l) => l[0] === k)
  const card = (q) => `<div class="qc${a[q.id] ? ' done' : ''}" data-q="${q.id}">
    <div class="qh">${q.blocking.length ? pill('blocked', `Blocking #${q.blocking.join(', #')}`) : ''}${pill('cr' + q.criticality.toLowerCase(), q.criticality)}
      <span class="kind"><i></i>${esc(q.lead)}</span><span class="qm">Confidence ${esc(q.conf_label.toLowerCase())}</span>
      <span class="qm">Owner <b>${esc(q.owner || 'none')}</b></span>
      <a class="qlink" href="#/pr/${q.pr_id}/${q.inv}">#${q.prs.join(', #')} · ${esc(q.inv)} ›</a></div>
    <div class="qt"><span class="k">Should this always hold?</span> ${tick(q.statement)}</div>
    <div class="qw"><span class="k">Why we ask</span> ${tick(q.why)}</div>
    <div class="qa">${Object.entries(ANS).map(([k, t]) => `<button class="btn sm${a[q.id] === k ? ' on' : ''}" data-ans="${k}">${t}</button>`).join('')}
      ${a[q.id] ? `<span class="qdone">${a[q.id] === 'yes' ? 'Certified. It is enforced at its area\'s level.' : a[q.id] === 'no' ? 'Retired. Olympix stops checking it.' : 'Kept as a warning until an owner decides.'} <button class="lnk" data-undo>Undo</button></span>` : ''}</div>
  </div>`
  const step = (n, t, meta, body) => `<li><span class="qsn">${n}</span><div><div class="qst">${t}<span class="qsm">${meta}</span></div><div class="qsb">${body}</div></div></li>`
  const srcBar = `<div class="srcbar">${cs.sources.map((s) => `<span><b>${nf(s.n)}</b> ${esc(s.label.toLowerCase())}</span>`).join('')}</div>`
  return `<h1>Questions</h1>
  <div class="sub">What Olympix needs from your owners. Invariants your tests assert or your code declares are checked as written. Invariants Olympix infers from history and docs come here first, ordered by what a wrong guess would cost.</div>
  <div class="stats">
    <div class="stat"><div class="sl">${I.q}Open questions</div><div class="sv">${qOpen()}</div><div class="sf">${Q.items.length} on invariants · 2 on setup</div></div>
    <div class="stat"><div class="sl"><i class="dot bad"></i>Blocking a PR</div><div class="sv${blocking.length ? ' bad' : ''}">${blocking.length}</div><div class="sf">answer to unblock or confirm</div></div>
    <div class="stat"><div class="sl">${I.inv}Without an owner</div><div class="sv">${nf(Q.owner_gap_total)}</div><div class="sf">invariants no CODEOWNERS entry covers</div></div>
    <div class="stat"><div class="sl">${I.search}Invariants on main</div><div class="sv">${nf(cs.n)}</div><div class="sf"><a href="#/invariants">browse, filter and ask</a></div></div>
  </div>
  <section class="panel"><div class="ph"><h3>How Olympix was set up</h3><span class="note">${esc(D.repos[0].name)}</span></div>
    <ol class="setup">
      ${step(1, 'Connected the repository', conn, 'Read access through the GitHub App, and one CI step (<code class="ic">.github/workflows/olympix.yml</code>) that runs the check on every pull request. Nothing else to install, and no specs to write.')}
      ${step(2, 'Mined the invariants on main', `<code class="ic">${short(cs.sha)}</code>`, `${nf(cs.n)} invariants from your tests and code, each linked to the line that states it, and an owner from <code class="ic">CODEOWNERS</code> where one matches. Mined again on every merge to main.${srcBar}`)}
      ${step(3, 'Inferred more for each pull request', `${Q.inferred_total} so far`, 'For the code a pull request touches, Olympix reads your history and docs for behavior no test states: kept through many changes, or stated in a commit or PR. These are checked like the rest, and go to their owner below.')}
      ${step(4, 'Asks owners', `${qOpen()} open`, 'One question per inferred invariant, to its owner. A yes certifies it; a no retires it.')}
      ${step(5, 'Enforces by area', `${Q.enforce.length} areas`, 'Each area sets what a violation does: hard block, soft block, warn or ignore.')}
    </ol>
    <table class="kv tech"><thead><tr><th>Where invariants come from</th><th>How Olympix reads it</th><th class="num">Invariants</th><th>Confidence</th><th>Owner asked</th></tr></thead><tbody>
      ${Q.techniques.map((t) => `<tr><td><span class="kind"><i></i>${esc(t.label)}</span></td><td>${esc(t.how)}</td><td class="num">${nf(t.n)}</td><td>${esc(t.conf)}</td><td>${t.ask ? 'Yes' : '<span class="dim">No</span>'}</td></tr>`).join('')}
    </tbody></table>
  </section>
  <section class="panel"><div class="ph"><h3>Questions for owners</h3><div class="tabs">${[['open', 'Open', Q.items.filter((q) => !a[q.id]).length], ['blocking', 'Blocking', blocking.length], ['answered', 'Answered', Q.items.filter((q) => a[q.id]).length]].map(([k, l, c]) => `<button data-qtab="${k}" class="${tab === k ? 'on' : ''}">${l}<span class="n">${c}</span></button>`).join('')}</div></div>
    <div class="qlist">${(state.qall || tab !== 'open' ? shown : shown.slice(0, 6)).map(card).join('') || '<div class="empty">Nothing here.</div>'}</div>
    ${!state.qall && tab === 'open' && shown.length > 6 ? `<div class="qmore"><button class="btn sm" data-qall>Show ${shown.length - 6} more</button></div>` : ''}</section>
  <div class="grid2">
    <section class="panel"><div class="ph"><h3>Who owns these?</h3><span class="note">${nf(Q.owner_gap_total)} invariants without an owner</span></div>
      <table class="kv"><thead><tr><th>Area</th><th class="num">Invariants</th><th>Owner</th></tr></thead><tbody>
      ${Q.owner_gaps.slice(0, 8).map((g) => `<tr><td><a class="mono cp" href="#/invariants?area=${encodeURIComponent(g.dir)}">${esc(g.dir.replace(/^\//, ''))}</a></td><td class="num">${nf(g.n)}</td><td><input class="oin" data-own="${esc(g.dir)}" placeholder="Team or person" value="${esc(ow[g.dir] || '')}"></td></tr>`).join('')}
      </tbody></table>${Q.owner_gaps.length > 8 ? `<div class="foot" style="padding:8px 14px">and ${Q.owner_gaps.length - 8} more areas</div>` : ''}</section>
    <section class="panel"><div class="ph"><h3>What a violation does</h3><span class="note">Proposed per area, for owners to confirm</span></div>
      <table class="kv"><thead><tr><th>Area</th><th class="num">Invariants</th><th>Owner</th><th>Enforcement</th></tr></thead><tbody>
      ${Q.enforce.slice(0, 8).map((e) => `<tr><td><span class="mono cp">${esc(e.dir.replace(/^\//, ''))}</span></td><td class="num">${nf(e.n)}</td><td>${e.owner ? esc(e.owner) : '<span class="dim">none</span>'}</td><td><select class="esel lv-${en[e.dir] || e.level}" data-enf="${esc(e.dir)}">${Q.levels.map(([k, t]) => `<option value="${k}"${(en[e.dir] || e.level) === k ? ' selected' : ''}>${t}</option>`).join('')}</select></td></tr>`).join('')}
      </tbody></table>
      <ul class="plain lvls">${Q.levels.map(([k, t, d]) => `<li><b>${t}</b> ${esc(d)}</li>`).join('')}</ul></section>
  </div>`
}
function bindQuestions() {
  document.querySelectorAll('[data-qtab]').forEach((b) => b.onclick = () => { state.qtab = b.dataset.qtab; render() })
  document.querySelectorAll('[data-qall]').forEach((b) => b.onclick = () => { state.qall = true; render() })
  document.querySelectorAll('.qc').forEach((c) => {
    const id = c.dataset.q
    c.querySelectorAll('[data-ans]').forEach((b) => b.onclick = () => { const a = qLoad(QK); a[id] = b.dataset.ans; qSave(QK, a); render() })
    const u = c.querySelector('[data-undo]'); if (u) u.onclick = () => { const a = qLoad(QK); delete a[id]; qSave(QK, a); render() }
  })
  document.querySelectorAll('[data-enf]').forEach((s) => s.onchange = () => { const e = qLoad(EK); e[s.dataset.enf] = s.value; qSave(EK, e); s.className = 'esel lv-' + s.value })
  document.querySelectorAll('[data-own]').forEach((i) => i.onchange = () => { const o = qLoad(OK_); o[i.dataset.own] = i.value.trim(); qSave(OK_, o) })
}
// ---------- open pull requests, check runs, settings ----------
function prsPage() {
  crumbs([])
  const prs = D.prs
  const sum = (k, ps = prs) => ps.reduce((a, p) => a + p.counts[k], 0)
  const blocked = prs.filter(isBlocked), review = prs.filter(isReview)
  const V = sum('violated'), H = sum('holds'), T = prs.reduce((a, p) => a + (p.reach ? p.reach.total : p.counts.violated + p.counts.holds), 0)
  const sg = (n, c) => (n ? `<i class="${c}" style="flex:${n}"></i>` : '')
  const card = (p) => {
    const bad = isBlocked(p), rv = isReview(p), t = p.counts.violated + p.counts.holds
    return `<div class="prc" data-go="#/pr/${p.id}">
      <div class="st ${bad ? 'bad' : rv ? 'warn' : 'ok'}">${bad ? 'Blocked' : rv ? 'Needs review' : 'Passed'}</div>
      <div class="main">
        <div class="t"><span class="prn">#${p.number}</span><span class="prt">${esc(p.title)}</span></div>
        <div class="m">${typeTag(p)} ${kindOf(p) === 'upgrade' ? `<span class="cp mono">${esc(p.deps[0].name)}</span> ${ver(p.deps[0])}${p.deps.length > 1 ? ` and ${p.deps.length - 1} more` : ''} · ${esc(topBump(p))}` : prSubline(p)}</div>
      </div>
      <div class="res"><div class="ibar" title="${p.counts.violated} violated, ${p.counts.holds} held">${sg(p.counts.violated, 'v')}${sg(p.counts.holds, 'h')}</div>
        <div class="ilab">${p.counts.violated ? `<b class="bad">${p.counts.violated} of ${t} violated</b>` : `<b class="ok">All ${t} held</b>`}${p.reach ? `<div class="dim small">${nf(p.reach.reached)} of ${nf(p.reach.total)} reached</div>` : ''}</div></div>
      <div class="chev">›</div>
    </div>`
  }
  const repos = D.repos.map((r) => {
    const rp = prs.filter((p) => p.repo === r.name)
    const n = rp.reduce((a, p) => a + (p.reach ? p.reach.total : p.counts.violated + p.counts.holds), 0)
    return `<section class="panel repo"><div class="ph"><h3>${I.repo}${esc(r.name)}</h3>
      <div class="rstats"><span><b>${rp.length}</b> open PR${rp.length !== 1 ? 's' : ''}</span><span><b>${nf(n)}</b> invariants checked</span><span><b>${rp.filter(isBlocked).length}</b> blocked</span></div></div>
      ${rp.map(card).join('')}</section>`
  }).join('')
  const what = prs.flatMap((p) => kindOf(p) === 'upgrade'
    ? p.deps.map((d) => `<tr class="row" data-go="#/pr/${p.id}"><td>${typeTag(p)}</td><td><span class="mono cp">${esc(d.name)}</span>${d.transitive ? ' <span class="dim" style="font-size:11.5px">transitive</span>' : ''} ${ver(d)}</td><td class="pr"><span class="prn">#${p.number}</span>${prOutcome(p)}</td></tr>`)
    : [`<tr class="row" data-go="#/pr/${p.id}"><td>${typeTag(p)}</td><td>${esc(p.change.summary_short)}</td><td class="pr"><span class="prn">#${p.number}</span>${prOutcome(p)}</td></tr>`])
  const recent = runsSorted().slice(0, 5)
  const last = runsSorted()[0]
  return `<h1>Open pull requests</h1>
  <div class="sub">Pull requests open now, code changes and dependency upgrades, checked against the invariants on main.${last ? ` Last check ${fmtTime(last.started)}.` : ''}</div>
  <div class="stats">
    <div class="stat"><div class="sl">${I.pr}Open PRs</div><div class="sv">${prs.length}</div><div class="sf">${prs.filter((p) => kindOf(p) === 'code').length} code changes · ${prs.filter((p) => kindOf(p) === 'upgrade').length} upgrades</div></div>
    <div class="stat"><div class="sl"><i class="dot bad"></i>Blocked</div><div class="sv${blocked.length ? ' bad' : ''}">${blocked.length}</div><div class="sf">${blocked.length ? 'a violated invariant stops the merge' : 'nothing stops a merge'}</div></div>
    <div class="stat"><div class="sl"><i class="dot ok"></i>Passed</div><div class="sv">${prs.length - blocked.length - review.length}</div><div class="sf">every invariant checked held${review.length ? ` · ${review.length} need review` : ''}</div></div>
    <div class="stat"><div class="sl">Invariants checked</div><div class="sv">${nf(T)}<small>${V} violated · ${nf(T - V)} held</small></div>
      <div class="meter" role="img" aria-label="${V} violated, ${nf(T - V)} held">${V ? `<i class="v" style="flex:${Math.max(V / T * 100, 2)}"></i>` : ''}<i class="h" style="flex:${(T - V) / T * 100}"></i></div></div>
  </div>
  ${repos}
  <div class="cols2">
    <section class="panel"><div class="ph"><h3>Recent check runs</h3><a class="glink" href="#/runs">All runs</a></div>
      ${recent.length ? `<table class="idx">${runHead.replace(/<th class="rc">(Commit|Trigger|Took)<\/th>/g, '')}<tbody>${runRows(recent).replace(/<td class="rc[^"]*">.*?<\/td>/g, '')}</tbody></table>` : '<div class="empty">No runs yet.</div>'}</section>
    <section class="panel"><div class="ph"><h3>What the open PRs change</h3><span class="note">${prs.length} PRs</span></div>
      <table class="pk"><thead><tr><th>Type</th><th>Change</th><th>PR</th></tr></thead><tbody>${what.join('')}</tbody></table></section>
  </div>`
}
function runsPage() {
  crumbs([])
  const list = runsSorted()
  return `<h1>Check runs</h1><div class="sub">Every run of the Invariant check on open PRs, newest first. Each run reads the result for the PR's head commit.</div>
  <section class="panel" style="margin-top:18px"><div class="ph"><h3>${I.repo}${esc(D.repos[0].name)}</h3><span class="note">${list.length} run${list.length !== 1 ? 's' : ''}</span></div>
    ${list.length ? `<table class="idx">${runHead}<tbody>${runRows(list)}</tbody></table>` : '<div class="empty">No runs yet.</div>'}</section>`
}
function settingsPage() {
  crumbs([])
  const r = D.repos[0]
  return `<h1>Settings</h1><div class="sub">How Olympix checks pull requests in ${esc(me.org)}.</div>
  <section class="panel" style="margin-top:18px"><div class="ph"><h3>Repositories</h3><span class="note">${D.repos.length} connected</span></div>
    <div class="setg">
      <div class="k"><a href="${esc(r.url)}" target="_blank" rel="noopener" style="display:inline-flex;gap:7px;align-items:center">${I.repo}<span class="mono" style="font-size:12.5px">${esc(r.name)}</span></a><small>GitHub</small></div>
      <div class="v"><span class="on-pill">Connected</span><span>Checks pull requests into <code class="ic"><span class="ci">base/**</span></code> branches and comments on each one.</span></div>
    </div></section>
  <section class="panel"><div class="ph"><h3>Merge rule</h3></div>
    <div class="setg">
      <div class="k">Block on a violated invariant<small>Required check <code class="ic">Invariant check</code></small></div>
      <div class="v"><span class="on-pill">On</span><span>A PR can merge only when every invariant it is checked against holds, at the level each area sets in <a href="#/questions">Questions</a>.</span></div>
      <div class="k">Invariants checked<small>Per pull request</small></div>
      <div class="v"><span>Every invariant on main at the PR's base. The ones the change reaches are decided by the methods below; the rest hold, decided by impact analysis.</span></div>
    </div></section>
  <section class="panel"><div class="ph"><h3>Methods</h3><span class="note">Each invariant is decided by the first method in this order that reaches it</span></div>
    <div style="padding:8px 14px 10px"><table class="mlist">${METHODS.map(([m, desc], k) => `<tr><td class="o">${k + 1}</td><td class="n">${esc(m)}${m === 'Dafny' ? ' <span class="dim" style="font-weight:400">4.11.0</span>' : ''}</td><td class="d">${esc(desc)}</td></tr>`).join('')}</table></div></section>
  <section class="panel"><div class="ph"><h3>Account</h3></div>
    <div class="setg">
      <div class="k">${esc(me.name)}</div>
      <div class="v"><span>Member of <b style="color:var(--ink);font-weight:600">${esc(me.org)}</b></span></div>
    </div></section>`
}

// ---------- impact graph ----------
function graphHTML(pr, onlyInv) {
  const g = pr.graph
  let nodes = g.nodes, edges = g.edges
  if (onlyInv) {
    const keep = new Set([onlyInv]); let grew = true
    while (grew) { grew = false; for (const [a, b] of g.edges) if (keep.has(b) && !keep.has(a)) { keep.add(a); grew = true } }
    nodes = nodes.filter((n) => keep.has(n.id)); edges = edges.filter(([a, b]) => keep.has(a) && keep.has(b))
  }
  const inv = (id) => pr.invariants.find((i) => i.id === id)
  const cols = pr.layers.map((_, L) => nodes.filter((n) => n.layer === L))
  const node = (n) => {
    if (n.inv) { const i = inv(n.inv); return `<div class="gn inv ${i.verdict}${onlyInv ? ' focus' : ''}" data-n="${n.id}" data-go="#/pr/${pr.id}/${i.id}"><div class="l">${esc(i.id)} ${esc(i.status.toLowerCase())}</div><div class="s">${esc(i.name)}</div></div>` }
    if (n.layer === 0) {
      const [pkg, ...rest] = n.label.split('/')
      const head = kindOf(pr) === 'code'
        ? `<div class="pkg">${esc(n.label.split('/').slice(0, -1).join('/'))}/ <span class="dtag">${esc(n.tag || '')}</span></div><div class="l">${esc(n.label.split('/').pop())}</div>`
        : `<div class="pkg">${esc(pkg)} ${ver(pr.deps[0])}</div><div class="l">${esc(rest.join('/'))}</div>`
      return `<div class="gn dep" data-n="${n.id}">${head}<div class="s">${tick(n.sub)}</div>
        ${n.diff ? `<div class="gdiff${n.diff_lines ? ' ln' : ''}">${n.diff.map((l) => `<div class="${l[0] === '-' ? 'd' : 'a'}">${n.diff_lines ? `<span class="lno">${n.diff_lines[l[0] === '-' ? 0 : 1]}</span>` : ''}<span class="sg">${esc(l[0])}</span> ${jsTok(l.slice(1).trimStart()).replace(/([.(,])(?![^<]*>)/g, '$1<wbr>')}</div>`).join('')}</div>` : ''}
        ${n.full_diff ? `<div class="gfoot"><button class="btn sm" data-diff="${n.id}">Full diff</button></div>` : ''}</div>`
    }
    const isPath = /[\/.]\w/.test(n.label) && !/\s/.test(n.label)
    return `<div class="gn" data-n="${n.id}"><div class="l${isPath ? '' : ' nl'}">${n.dir ? `<span class="fold">${I.folder}</span>` : n.layer === 1 && isPath ? `<span class="fold">${I.file}</span>` : ''}${esc(n.label)}</div><div class="s">${tick(n.sub)}</div>
      ${n.items ? `<ul class="gitems${n.steps ? ' steps' : ''}">${n.items.map((x) => /^and \d+ more$/.test(x) ? `<li class="more">${esc(x)}</li>` : `<li>${x.includes('`') ? tick(x) : esc(x)}</li>`).join('')}</ul>` : ''}</div>`
  }
  return `<div class="graph" data-edges='${esc(JSON.stringify(edges))}'>
    <div class="colh">${pr.layers.map((l) => `<div class="lh">${esc(l)}</div>`).join('')}</div>
    <div class="gcols">${cols.map((c) => `<div class="col">${c.map(node).join('')}</div>`).join('')}</div>
    <svg class="edges"></svg></div>`
}
function drawEdges() {
  document.querySelectorAll('.graph').forEach((g) => {
    const svg = g.querySelector('svg.edges'), box = g.getBoundingClientRect()
    const pos = (id, side) => { const el = g.querySelector(`[data-n="${id}"]`); if (!el) return null; const r = el.getBoundingClientRect(); return { x: (side ? r.right : r.left) - box.left + g.scrollLeft, y: r.top + r.height / 2 - box.top } }
    const edges = JSON.parse(g.dataset.edges)
    svg.innerHTML = edges.map(([a, b]) => { const p = pos(a, 1), q = pos(b, 0); if (!p || !q) return ''; const mx = (p.x + q.x) / 2; return `<path d="M${p.x},${p.y} C${mx},${p.y} ${mx},${q.y} ${q.x - 1},${q.y}"/>` }).join('')
  })
}
let edgeFrame = 0
window.addEventListener('resize', () => { cancelAnimationFrame(edgeFrame); edgeFrame = requestAnimationFrame(() => { drawEdges(); drawCharts() }) })

// ---------- PR page ----------
function changePanel(pr) {
  const c = pr.change
  const st = { added: 'new', modified: '', removed: 'deleted', renamed: 'renamed' }
  return `<section class="panel"><div class="ph"><h3>Code changed</h3><span class="note">${c.files} files · <span class="add">+${nf(c.additions)}</span> <span class="del">−${nf(c.deletions)}</span></span></div>
    ${c.intent ? `<p class="intent"><span class="k">Stated intent</span>${tick(c.intent)}</p>` : ''}
    <table class="kv files"><thead><tr><th>File</th><th class="num">Lines</th></tr></thead><tbody>
    ${c.files_changed.map((f) => `<tr><td><a class="mono cp" href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.path.replace(/^apps\/[^/]+\//, ''))}</a>${st[f.status] ? ` <span class="dim" style="font-size:11.5px">${st[f.status]}</span>` : ''}</td><td class="num mono"><span class="add">+${f.additions}</span>${f.deletions ? ` <span class="del">−${f.deletions}</span>` : ''}</td></tr>`).join('')}
    </tbody></table></section>`
}
function reachPanel(pr) {
  const r = pr.reach
  const seg = (n, c, t) => n ? `<i class="${c}" style="flex:${Math.max(n / r.total * 100, 0.6)}" title="${esc(t)}"></i>` : ''
  return `<section class="panel"><div class="ph"><h3>Scope</h3><span class="note">Every invariant at <code class="ic">${short(pr.sourced_at)}</code>, decided for this change</span></div>
    <div class="reach">
      <div class="rn"><div><b>${nf(r.total)}</b><span>invariants checked</span></div><div><b>${nf(r.reached)}</b><span>reached by the change</span></div><div><b class="bad">${nf(r.violated)}</b><span>violated</span></div><div><b>${nf(r.held)}</b><span>held when reached</span></div><div><b>${nf(r.not_reached)}</b><span>held, not reached</span></div></div>
      <div class="rbar">${seg(r.violated, 'v', `${r.violated} violated`)}${seg(r.held, 'h', `${r.held} held when reached`)}${seg(r.not_reached, 'n', `${nf(r.not_reached)} not reached`)}</div>
      <p class="note">${nf(r.mined)} invariants mined from your tests and code, and ${r.inferred} inferred from history for the flows this change touches. The PR changes ${r.files_changed} files; ${r.modules_affected} of ${nf(r.modules_total)} Studio modules are those files or import them. ${esc(r.rule)} The rest cannot change behavior with this PR, so they hold. Decided by impact analysis.
      <a href="#/invariants?area=${encodeURIComponent(pr.dir)}">Browse the invariants on main</a></p>
    </div></section>`
}
function prPage(pr) {
  crumbs([{ t: 'Open pull requests', h: '#/prs' }, { t: `#${pr.number} ${pr.title}` }])
  const items = pr.invariants.slice().sort((a, b) => ORDER[a.verdict] - ORDER[b.verdict] || a.id.localeCompare(b.id))
  const n = (v) => pr.invariants.filter((i) => i.verdict === v).length
  const tabs = [['all', 'All', pr.invariants.length], ['violated', 'Violated', n('violated')], ['holds', 'Held', n('holds')]].filter((t) => t[0] === 'all' || t[2])
  const shown = items.filter((i) => state.filter === 'all' || i.verdict === state.filter)
  const chips = (ts) => `<div class="chips">${ts.map((t) => `<span class="chip" title="${esc(t)}">${esc(t)}</span>`).join('')}</div>`
  return `<div class="prhead"><div>
      <h1>${esc(pr.title)} <span class="prn" style="font-size:14px">#${pr.number}</span></h1>
      <div class="meta">${prStatus(pr)}
        <span style="display:inline-flex;gap:5px;align-items:center">${I.repo}<a class="mono" style="font-size:12px" href="${esc(D.repos.find((r) => r.name === pr.repo).url)}" target="_blank" rel="noopener">${esc(pr.repo)}</a></span><span class="dim">·</span>
        <span>${handle(pr.author)} wants to merge <span class="br">${esc(pr.head_branch)}</span> into <span class="br">${esc(pr.base_branch)}</span></span>
        <span class="dim">·</span><span>commit <code class="ic">${short(pr.head)}</code></span><span class="dim">·</span><span>opened ${fmtDate(pr.opened)}</span></div>
    </div><a class="btn" href="${esc(pr.url)}" target="_blank" rel="noopener">View on GitHub ${I.ext}</a></div>
  <div class="grid2">
    ${kindOf(pr) === 'code' ? changePanel(pr) : `<section class="panel"><div class="ph"><h3>Dependencies upgraded</h3><span class="note">${pr.deps.length} package${pr.deps.length > 1 ? 's' : ''}</span></div>
      <table class="kv"><thead><tr><th>Package</th><th>From</th><th>To</th><th>Bump</th></tr></thead><tbody>
      ${pr.deps.map((d) => `<tr><td><span class="mono cp">${esc(d.name)}</span>${d.transitive ? ' <span class="dim" style="font-size:11.5px">transitive</span>' : ''}</td><td class="mono dim">${esc(d.frm)}</td><td class="mono">${esc(d.to)}</td><td>${pill(d.bump, d.bump)}</td></tr>`).join('')}
      </tbody></table></section>`}
    <section class="panel"><div class="ph"><h3>What changed</h3></div><ul class="bul">${pr.what_changed.map((w) => `<li>${tick(w)}</li>`).join('')}</ul></section>
  </div>
  ${pr.counts.violated ? `<section class="panel"><div class="ph"><h3>Impact</h3><span class="note">How the ${kindOf(pr) === 'code' ? 'change' : 'upgrade'} reaches each violated invariant</span></div>${graphHTML(pr)}</section>` : ''}
  ${pr.reach ? reachPanel(pr) : ''}
  <section class="panel">
    <div class="ph"><h3>Invariants</h3><div class="tabs">${tabs.map(([k, l, c]) => `<button data-filter="${k}" class="${state.filter === k ? 'on' : ''}">${l}<span class="n">${c}</span></button>`).join('')}</div></div>
    <table class="idx"><thead><tr><th style="width:3px;padding:0"></th><th>ID</th><th>Invariant</th><th>Status</th><th>Affected targets</th><th></th></tr></thead>
    <tbody>${shown.map((i) => `<tr class="row" data-go="#/pr/${pr.id}/${i.id}">
      <td class="bar" style="--b:${{ violated: 'var(--bad-bar)', holds: 'var(--ok-bar)', preexisting: 'var(--pre-bar)' }[i.verdict]}"></td>
      <td class="idcell">${esc(i.id)}</td><td><span class="nm">${esc(i.name)}</span></td><td>${statusPill(i)}</td>
      <td>${chips(i.targets)}</td><td class="chev">›</td></tr>`).join('') || '<tr><td colspan="6" class="empty">Nothing here.</td></tr>'}</tbody></table>
  </section>
  ${pr.coverage ? `<div class="foot">${tick(pr.coverage)}</div>` : ''}
  <div class="foot">Checked <code class="ic">${short(pr.head)}</code> against <code class="ic">${short(pr.base)}</code>. Invariants derived from <code class="ic">${short(pr.sourced_at)}</code>.</div>`
}

// ---------- invariant page ----------
const mchip = (t) => `<span class="mchip">${esc(t)}</span>`
function cexPanel(c, title) {
  if (c.kind === 'dafny') return `<section class="panel"><div class="ph"><h3>${title}</h3><span class="note">Dafny verifier output</span></div>
    <p class="cap">${tick(c.caption)}</p><div class="tl"><span class="mono" style="font-size:11.75px">${shellTok(c.cmd)}</span><span class="f">${esc(c.file)}</span></div>${term(c.lines, dafnyOut)}</section>`
  if (c.kind === 'tests') {
    const cell = (x) => x === 'passed' ? pill('holds', 'passed') : x === 'failed' ? pill('violated', 'failed') : `<span class="dim">${esc(x || 'not run')}</span>`
    return `<section class="panel"><div class="ph"><h3>${title}</h3><span class="note">${esc(c.note || '')}</span></div>
      <p class="cap">${tick(c.caption)}</p>
      <table class="kv trun"><thead><tr><th>Test</th>${c.cols.map((k) => `<th>${esc(k.label)} <code class="ic">${short(k.sha)}</code></th>`).join('')}</tr></thead>
      <tbody>${c.rows.map((r) => `<tr><td class="mono">${esc(r.name)}</td>${r.res.map((x) => `<td>${cell(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <div class="tl"><span class="mono" style="font-size:11.75px">${shellTok(c.cmd)}</span><span class="f">${esc(c.file)}</span></div>${term(c.lines, testOut)}</section>`
  }
  if (c.kind === 'http') {
    const sets = c.sides.map((s) => new Set(s.lines.slice(1)))
    const side = (s, k) => {
      const other = sets[1 - k]
      const body = s.lines.map((l, j) => { const h = httpOut(l); return j && (c.mark || []).some((m) => l.startsWith(m)) && !other.has(l) ? `<span class="dl${k ? '' : ' b'}">${h}</span>` : h }).join('\n')
      return `<div><div class="pside ${k ? 'h' : 'b'}">${esc(s.label)}<span class="f">${esc(s.file)}</span></div><div class="term">${body}</div></div>`
    }
    return `<section class="panel"><div class="ph"><h3>${title}</h3><span class="note">The same request to both builds, as curl printed it</span></div>
      <p class="cap">${tick(c.caption)}</p><div class="pair">${c.sides.map(side).join('')}</div></section>`
  }
  return `<section class="panel"><div class="ph"><h3>${title}</h3><span class="note">${esc(c.sender || '')}</span></div><div class="term">${(c.request || []).map((r) => httpOut(r)).join('\n')}\n\n${(c.rows || []).map(([a, b]) => `${sp('mu', a.padEnd(14))}${esc(b)}`).join('\n')}</div></section>`
}
function evidence(pr, files, inv) {
  if (!files.length) return ''
  return `<section class="panel"><div class="ph"><h3>Evidence</h3><span><span class="note">${files.length} file${files.length > 1 ? 's' : ''}</span><button class="lnk" data-zip="${esc(files.join('|'))}" data-zipname="${esc(`olympix-${pr.repo.split('/')[1]}-${pr.number}-${inv}.zip`)}">${I.dl} Download all (.zip)</button></span></div><table class="ev">${files.map((f) => `<tr><td class="mono">${esc(f)}</td><td class="sz">${fsize(pr.files[f].length)}</td><td class="ac"><button class="lnk" data-view="${esc(f)}">View</button><button class="lnk" data-dl="${esc(f)}">Download</button></td></tr>`).join('')}</table></section>`
}
const sources = (pr, list, extra) => `<section class="panel"><div class="ph"><h3>Sourced from</h3><span class="note">At <code class="ic">${short(pr.sourced_at)}</code></span></div><ul class="srcs">${list.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a><span class="note">${s.note ? tick(s.note) : ''}</span></li>`).join('')}${(extra || []).map((s) => `<li><span class="mono" style="font-size:12px;color:var(--c-pkg)">${esc(s.split(': ')[0])}</span><span class="note">${tick(s.split(': ').slice(1).join(': '))}</span></li>`).join('')}</ul></section>`
const KIND = { history: 'Kept in your history', tests: 'Asserted by your tests', code: 'Written in your code', docs: 'Documented behavior' }
const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
const shortDate = (s) => `${MONTHS[+s.slice(5, 7) - 1]} ${+s.slice(8, 10)}, ${s.slice(0, 4)}`
function inferredHead(inv) {
  const f = inv.inferred
  if (!f) return ''
  return `<div class="inf"><div class="ih"><b>How this was inferred</b>${Object.keys(KIND).filter((k) => f.kinds.includes(k)).map((k) => `<span class="kind"><i></i>${KIND[k]}</span>`).join('')}<button class="more" data-seekinf>Evidence ↓</button></div><p>${tick(f.summary)}</p></div>`
}
function inferredPanel(pr, inv) {
  const f = inv.inferred
  if (!f) return sources(pr, inv.sources)
  const by = (k) => f.items.filter((it) => it.kind === k)
  const group = (k, body) => body ? `<div class="infg"><h4>${KIND[k]}</h4>${body}</div>` : ''
  const commits = (cs) => `<ul class="cm">${cs.map((c) => `<li><span class="dt">${shortDate(c.date)}</span><span class="msg">${esc(c.msg)}</span>${c.pr ? `<a class="pr" href="${esc(c.url)}" target="_blank" rel="noopener">#${esc(c.pr)}</a>` : `<a class="pr" href="${esc(c.url)}" target="_blank" rel="noopener">commit</a>`}</li>`).join('')}</ul>`
  const body = {
    history: by('history').map((it) => `<div class="it">${tick(it.text)}</div>${commits(it.commits)}`).join(''),
    tests: by('tests').map((it) => `<div class="it">${tick(it.text)} <a class="dl mono" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.file.replace(/^apps\/[^/]+\//, ''))}:${it.line}</a></div><ul class="cases">${it.cases.map((c) => `<li>'${esc(c)}'</li>`).join('')}</ul>`).join(''),
    code: `<ul class="srcs" style="padding:2px 0 0">${inv.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a><span class="note">${s.note ? tick(s.note) : ''}</span></li>`).join('')}</ul>`,
    docs: by('docs').map((it) => `<div class="it"><a class="dl" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.title)} ${I.ext}</a></div><blockquote class="doc">${esc(it.quote)}</blockquote>`).join(''),
  }
  return `<section class="panel" id="inferred"><div class="ph"><h3>How this invariant was inferred</h3><span class="note">From the repository at <code class="ic">${short(pr.sourced_at)}</code>, before this ${kindOf(pr) === 'code' ? 'change' : 'upgrade'} was checked</span></div>
    ${Object.keys(KIND).filter((k) => f.kinds.includes(k)).map((k) => group(k, body[k])).join('')}</section>`
}
function invPage(pr, inv) {
  crumbs([{ t: 'Open pull requests', h: '#/prs' }, { t: `#${pr.number}`, h: `#/pr/${pr.id}` }, { t: `${inv.id} ${inv.name}` }])
  const bad = inv.verdict === 'violated'
  const by = inv.method ? `<span><span class="k">${bad ? 'Found by' : 'Decided by'}</span>${mchip(inv.method)}</span>` : ''
  const pf = inv.proof
  const evFiles = [...new Set([...inv.methods.flatMap((m) => m.files), ...(pf ? [pf.file, pf.attempt_file, ...(pf.runs || []).map((r) => r.file)] : []), ...(inv.cex && inv.cex.sides ? inv.cex.sides.map((s) => s.file) : []), ...(inv.repro ? (inv.repro.sides ? inv.repro.sides.map((s) => s.file) : inv.repro.files || [inv.repro.file]) : [])].filter((f) => f && pr.files[f] != null))]
  let h = `<div class="invhead"><div class="idl"><span class="id">${esc(inv.id)}</span>${statusPill(inv)}</div>
    <h1>${esc(inv.name)}</h1><p class="stmt">${tick(inv.statement)}</p>
    <div class="byline">${by}</div>
    ${inferredHead(inv)}
  </div>`
  if (bad && pr.graph.nodes.some((n) => n.inv === inv.id)) h += `<section class="panel"><div class="ph"><h3>Impact</h3></div>${graphHTML(pr, inv.id)}</section>`
  if (inv.cex) h += cexPanel(inv.cex, 'Counterexample')
  if (inv.repro) h += cexPanel(inv.repro, 'Reproduction')
  if ((inv.recordings || []).length) h += `<section class="panel"><div class="ph"><h3>Recording</h3><span class="note">${esc(inv.recordings[0].note || 'The counterexample in two browsers, side by side')}</span></div>${inv.recordings.map((v) => `<div class="rec"><video controls playsinline muted autoplay loop preload="auto" src="${D.media[v.media]}"></video>${v.caption ? `<p class="rcap">${tick(v.caption)}</p>` : ''}</div>`).join('')}</section>`
  if (pf) h += proofSection(pr, inv)
  if (inv.verdict === 'holds') h += `<section class="panel"><div class="ph"><h3>How it was decided</h3></div>${inv.methods.map((m) => `<div class="method"><div class="mh">${mchip(m.label)}</div><p>${tick(m.summary)}</p></div>`).join('') || '<div class="empty">No run reached this invariant.</div>'}</section>`
  if (inv.assumptions.length) h += `<section class="panel"><div class="ph"><h3>Assumptions</h3><span class="note">What has to be true for this result to matter</span></div><ul class="plain">${inv.assumptions.map((a) => `<li>${tick(a)}</li>`).join('')}</ul></section>`
  h += inferredPanel(pr, inv)
  h += evidence(pr, evFiles, inv.id)
  return h
}
function proofSection(pr, inv) {
  const p = inv.proof, bad = inv.verdict === 'violated'
  const tabs = [p.file, p.attempt_file].filter(Boolean)
  state.srcTab = tabs.includes(state.srcTab) ? state.srcTab : (bad && p.attempt_file ? p.attempt_file : p.file)
  const runs = p.runs || []
  const res = (r) => { const last = r.lines.filter((l) => /verifier finished/.test(l)).pop() || ''; const m = last.match(/(\d+) verified, (\d+) error/); return m ? `<span class="res">${+m[2] ? `<span class="er">${m[2]} error${m[2] === '1' ? '' : 's'}</span>` : `<span class="okc">${m[1]} verified, 0 errors</span>`}</span>` : '' }
  const out = (rs) => rs.map((r) => `<details class="out"><summary><span class="cmd">${shellTok(r.cmd)}</span>${res(r)}</summary>${term(r.lines, dafnyOut)}</details>`).join('')
  const fileC = (f) => `<code class="ic"><span class="cf">${esc(f.split('/').pop())}</span></code>`
  const lemC = (n) => `<code class="ic"><span class="fn">${esc(n)}</span></code>`
  const lem = `<table class="lem"><thead><tr><th>Lemma</th><th>What it proves</th><th>Status</th></tr></thead><tbody>
      ${p.lemmas.map((l) => `<tr class="go" data-lemma="${l.line}" title="Show it in ${esc(p.file.split('/').pop())}"><td><code>${esc(l.name)}</code></td><td>${esc(l.says)}</td><td>${pill('holds', 'verified')}</td></tr>`).join('')}
    </tbody></table>`
  const step = (n, title, body, extra) => `<div class="blk"><div class="stp"><span class="sn">${n}</span><div><div class="stt">${title}</div><p>${body}</p></div></div>${extra}</div>`
  let steps
  if (bad) {
    const errs = p.attempt_check ? p.attempt_check.errors : 0
    const also = pr.invariants.filter((o) => o !== inv && o.proof && o.proof.attempt_file === p.attempt_file).map((o) => o.id)
    const shared = also.length ? ` The same file also states ${also.map(esc).join(' and ')}, so the run reports the errors of both.` : ''
    steps = step(1, 'Proof attempt, which sources the counterexample',
        `${lemC(p.obligation)} in ${fileC(p.attempt_file)} states ${esc(inv.id)} at head as a proof obligation over every input. The verifier cannot prove it (${errs} error${errs !== 1 ? 's' : ''}). Each error comes with a counterexample, and the one above is taken from this output.${shared}`,
        out(runs.filter((r) => r.attempt)))
      + step(2, 'Counterexample confirmed',
        `Dafny warns that the counterexamples it extracts may be inconsistent, so the model in ${fileC(p.file)} proves the case directly. These lemmas verify, so the counterexample is real and the obligation is false at head.`,
        lem + out(runs.filter((r) => !r.attempt)))
  } else {
    steps = step(1, 'Proof',
        `${p.lemmas.map((l) => lemC(l.name)).join(', ')} in ${fileC(p.file)} states ${esc(inv.id)} for this ${kindOf(pr) === 'code' ? 'change' : 'upgrade'} over every input, and the verifier proves it.`,
        lem + out(runs))
  }
  steps += step(bad ? 3 : 2, 'Conclusion', tick(p.conclusion || p.summary), '')
  return `<section class="panel vsteps" id="proof"><div class="ph"><h3>Verification</h3><span class="note">Dafny 4.11.0</span></div>
    ${steps}
    <div class="viewer" id="viewer"><div class="vbar"><div class="tabs">${tabs.map((t) => `<button data-src="${esc(t)}" class="${state.srcTab === t ? 'on' : ''}">${esc(t.split('/').pop())}</button>`).join('')}</div>
      <button class="lnk" data-dl="${esc(state.srcTab)}">${I.dl} Download</button></div>
      <div class="src" id="srcview">${sourceView(pr.files[state.srcTab], state.srcTab)}</div></div></section>`
}

// ---------- router ----------
function parse() {
  const h = location.hash.replace(/^#/, '') || '/'
  const path = h.split('?')[0]
  const m = path.match(/^\/pr\/([^/]+)(?:\/([^/]+))?/)
  if (m && prById(m[1])) return { view: m[2] ? 'inv' : 'pr', pr: m[1], inv: m[2] }
  const top = { '/prs': 'prs', '/runs': 'runs', '/settings': 'settings', '/invariants': 'invariants', '/questions': 'questions' }[path.replace(/\/$/, '') || '/']
  if (top) return { view: top }
  const legacy = path.replace(/^\//, '')
  if (prById(legacy)) return { view: 'pr', pr: legacy }
  return { view: 'overview' }
}
let lastPr = null
function render() {
  const r = parse()
  const page = $('#page')
  if (r.pr !== lastPr) { state.filter = 'all'; state.srcTab = null; lastPr = r.pr }
  sidebar({ inv: 'prs', pr: 'prs' }[r.view] || r.view)
  $('#app').classList.remove('navopen')
  if (r.view === 'overview') page.innerHTML = overview()
  else if (r.view === 'prs') page.innerHTML = prsPage()
  else if (r.view === 'runs') page.innerHTML = runsPage()
  else if (r.view === 'settings') page.innerHTML = settingsPage()
  else if (r.view === 'invariants') page.innerHTML = invariantsPage()
  else if (r.view === 'questions') page.innerHTML = questionsPage()
  else if (r.view === 'pr') page.innerHTML = prPage(prById(r.pr))
  else { const pr = prById(r.pr), inv = pr.invariants.find((i) => i.id === r.inv); page.innerHTML = inv ? invPage(pr, inv) : prPage(pr) }
  document.title = ({ overview: 'Overview', prs: 'Open pull requests', runs: 'Check runs', settings: 'Settings', invariants: 'Invariants on main', questions: 'Questions' }[r.view] || (r.pr ? `#${prById(r.pr).number} ${prById(r.pr).title}` : 'Overview')) + ' · Olympix'
  bind(r)
  requestAnimationFrame(drawEdges)
}
function bind(r) {
  const pr = r.pr && prById(r.pr)
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.tabIndex = 0
    el.setAttribute('role', 'link')
    el.onclick = (e) => { if (e.target.closest('a, button')) return; location.hash = el.dataset.go }
    el.onkeydown = (e) => { if (e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); location.hash = el.dataset.go } }
  })
  document.querySelectorAll('[data-filter]').forEach((b) => b.onclick = () => { state.filter = b.dataset.filter; render() })
  document.querySelectorAll('[data-type]').forEach((b) => { const go = () => { state.type = state.type === b.dataset.type && b.classList.contains('bt') ? 'all' : b.dataset.type; render() }; b.onclick = go; b.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } } })
  document.querySelectorAll('[data-seekinf]').forEach((b) => b.onclick = () => $('#inferred')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  if (r.view === 'overview') drawCharts()
  if (r.view === 'invariants') bindInvariants()
  if (r.view === 'questions') bindQuestions()
  if (!pr) return
  document.querySelectorAll('#page [data-view]').forEach((b) => b.onclick = () => openFile(pr, b.dataset.view))
  document.querySelectorAll('#page [data-dl]').forEach((b) => b.onclick = () => download(pr, b.dataset.dl))
  document.querySelectorAll('#page [data-diff]').forEach((b) => b.onclick = () => openDiff(pr, b.dataset.diff))
  document.querySelectorAll('#page [data-zip]').forEach((b) => b.onclick = () => saveBlob(b.dataset.zipname, zip(b.dataset.zip.split('|').map((f) => [f, pr.files[f]]))))
  document.querySelectorAll('[data-src]').forEach((b) => b.onclick = () => { state.srcTab = b.dataset.src; render(); $('#proof').scrollIntoView({ block: 'start' }) })
  const inv = r.inv && pr.invariants.find((i) => i.id === r.inv)
  document.querySelectorAll('[data-lemma]').forEach((tr) => tr.onclick = () => seekTo(pr, inv.proof.file, +tr.dataset.lemma, true))
  const pf = inv && inv.proof
  if (!pf) return
  const tabs = [pf.file, pf.attempt_file].filter(Boolean)
  const byName = Object.fromEntries(tabs.map((t) => [t.split('/').pop(), t]))
  const lemmaAt = (name) => { for (const t of tabs) { const k = pr.files[t].split('\n').findIndex((l) => new RegExp(`^lemma ${name}\\b`).test(l)); if (k >= 0) return [t, k + 1] } return null }
  const hook = (el, fn, title) => { el.classList.add('seek'); el.title = title; el.onclick = (e) => { e.stopPropagation(); fn() } }
  document.querySelectorAll('#page [data-seekname]').forEach((el) => { const t = byName[el.dataset.seekname]; if (t) hook(el, () => seekTo(pr, t, +el.dataset.seekline), `Show line ${el.dataset.seekline} of ${el.dataset.seekname}`) })
  document.querySelectorAll('#page code.ic').forEach((el) => {
    if (el.closest('.viewer')) return
    const tx = el.textContent.trim()
    if (byName[tx]) return hook(el, () => seekTo(pr, byName[tx]), `Show ${tx}`)
    const at = /^\w+$/.test(tx) && lemmaAt(tx)
    if (at) hook(el, () => seekTo(pr, at[0], at[1], true), `Show ${tx} in ${at[0].split('/').pop()}`)
  })
}
// open a file in the viewer below, and mark a line or a whole lemma
function seekTo(pr, path, line, block) {
  if (state.srcTab !== path) { state.srcTab = path; render() }
  const view = $('#srcview')
  $('#viewer').scrollIntoView({ behavior: 'smooth', block: 'start' })
  view.querySelectorAll('.hit').forEach((x) => x.classList.remove('hit'))
  if (!line) { view.scrollTop = 0; return }
  const el = view.querySelector(`[data-l="${line}"]`)
  if (!el) return
  const lines = pr.files[path].split('\n')
  let k = line
  do { view.querySelector(`[data-l="${k}"]`)?.classList.add('hit'); if (!block || /^\}/.test(lines[k - 1])) break; k++ } while (k <= lines.length)
  view.scrollTop = Math.max(0, el.offsetTop - view.clientHeight / 3)
}
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0) })
render()
