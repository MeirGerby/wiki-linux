// Builds wiki.html from every Markdown page in raw/ and wiki/.
// Usage: node build-wiki.js
const fs = require('fs');
const path = require('path');

const root = __dirname;
const sections = [['wiki', 'Wiki pages'], ['raw', 'Raw sources']];

function listPages(dir) {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) return listPages(rel);
    return entry.name.endsWith('.md') ? [rel] : [];
  }).sort();
}

const pages = sections.flatMap(([dir]) => listPages(dir)).map((file) => ({
  file,
  key: file.replace(/\.md$/, ''),
  id: file.replace(/\.md$/, '').replace(/[^A-Za-z0-9]+/g, '-'),
}));

// A page at "<section>/<folder>/overview.md" or "<section>/<folder>/README.md"
// is also addressable as [[<folder>]], so tool/category pages can be linked
// by their folder name instead of a full raw/wiki path.
const aliases = new Map();
for (const p of pages) {
  const segments = p.key.split('/');
  const leaf = segments[segments.length - 1];
  if ((leaf === 'overview' || leaf === 'README') && segments.length >= 2) {
    const folder = segments[segments.length - 2];
    if (!aliases.has(folder)) aliases.set(folder, p);
  }
}

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// [[name]] resolves, in order: an exact wiki/raw key, a wiki page by short
// name, or a tool/category folder alias (see above).
function findPage(name) {
  return pages.find((p) => p.key === name)
    || pages.find((p) => p.key === `wiki/${name}`)
    || aliases.get(name);
}

function inline(text) {
  const held = [];
  const hold = (html) => `\u0000${held.push(html) - 1}\u0000`;
  let out = text.replace(/`([^`]+)`/g, (_, code) => hold(`<code>${escapeHtml(code)}</code>`));
  out = out.replace(/\[\[([^\]]+)\]\]/g, (_, name) => {
    const page = findPage(name);
    return hold(page ? `<a href="#${page.id}">${escapeHtml(name)}</a>` : escapeHtml(`[[${name}]]`));
  });
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
    (_, label, url) => hold(`<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>`));
  out = escapeHtml(out)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*(?!\s)([^*]+?)(?<!\s)\*(?![*\w])/g, '$1<em>$2</em>');
  // Held fragments can nest (code inside a link label), so restore until none remain.
  while (/\u0000\d+\u0000/.test(out)) out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => held[i]);
  return out;
}

function render(markdown) {
  const html = [];
  let paragraph = [];
  let items = [];
  let code = null;
  let fence = '';

  const flush = () => {
    if (paragraph.length) html.push(`<p>${inline(paragraph.join('\n'))}</p>`);
    if (items.length) html.push(`<ul>${items.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`);
    paragraph = [];
    items = [];
  };

  for (const line of markdown.replace(/\r\n/g, '\n').split('\n')) {
    if (code) {
      if (line.trim() === fence) {
        html.push(`<div class="code-block"><button class="copy-btn" type="button">Copy</button>
<pre><code>${escapeHtml(code.join('\n'))}</code></pre></div>`);
        code = null;
      } else code.push(line);
      continue;
    }
    const open = line.match(/^\s*(`{3,})/);
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    const item = line.match(/^\s*[-*+]\s+(.*)$/);
    if (open) {
      flush();
      fence = open[1];
      code = [];
    } else if (heading) {
      flush();
      // Page titles are h2 in the combined document, so shift levels down by one.
      const level = Math.min(heading[1].length + 1, 6);
      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
    } else if (/^\s*---+\s*$/.test(line)) {
      flush();
      html.push('<hr>');
    } else if (item) {
      if (paragraph.length) flush();
      items.push(item[1]);
    } else if (!line.trim()) {
      flush();
    } else if (items.length) {
      items[items.length - 1] += `\n${line.trim()}`;
    } else paragraph.push(line);
  }
  if (code) html.push(`<div class="code-block"><button class="copy-btn" type="button">Copy</button>
<pre><code>${escapeHtml(code.join('\n'))}</code></pre></div>`);
  flush();
  return html.join('\n');
}

// --- Navigation tree -------------------------------------------------
// Groups pages by folder so a category such as raw/password_cracking
// collapses into one entry per tool instead of one flat, very long list.
// A page named "overview.md" or "README.md" inside a folder is shown
// under that folder's own name rather than as its own nested level.

function prettyLabel(name) {
  const s = name.replace(/[-_]+/g, ' ').trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function navEntry(page, dir) {
  const rel = page.key.slice(dir.length + 1);
  const segments = rel.split('/');
  let label = segments.pop();
  if (label === 'overview' && segments.length) label = segments.pop();
  else if (label === 'README') label = 'Overview';
  return { folders: segments, label, page };
}

function makeNode() {
  return { items: [], folders: new Map() };
}

function insert(node, { folders, label, page }) {
  let here = node;
  for (const name of folders) {
    if (!here.folders.has(name)) here.folders.set(name, makeNode());
    here = here.folders.get(name);
  }
  here.items.push({ label, page });
}

function countNode(node) {
  let n = node.items.length;
  for (const child of node.folders.values()) n += countNode(child);
  return n;
}

function renderNode(node) {
  const items = [...node.items].sort((a, b) => a.label.localeCompare(b.label))
    .map(({ label, page }) => `<li><a href="#${page.id}">${escapeHtml(label)}</a></li>`)
    .join('');
  const folders = [...node.folders.keys()].sort().map((name) => {
    const child = node.folders.get(name);
    return `<li class="nav-folder"><details open><summary>${escapeHtml(prettyLabel(name))}<span class="nav-count">${countNode(child)}</span></summary><ul>${renderNode(child)}</ul></details></li>`;
  }).join('');
  return items + folders;
}

const nav = sections.map(([dir, title]) => {
  const root = makeNode();
  for (const p of pages.filter((pg) => pg.file.startsWith(`${dir}/`))) insert(root, navEntry(p, dir));
  return `<div class="nav-section"><h2>${title}</h2><ul>${renderNode(root)}</ul></div>`;
}).join('\n');

let articles = pages.map((p) => `<article id="${p.id}">
<p class="source">${escapeHtml(p.file)}</p>
${render(fs.readFileSync(path.join(root, p.file), 'utf8'))}
</article>`).join('\n');

const document = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Linux Learning Wiki</title>
<!-- Generated by build-wiki.js. Do not edit by hand. -->
<style>
:root{
  color-scheme:dark;
  --bg:#0b1220;--bg-grad:#101b30;--panel:#121d30;--panel-2:#0f1828;
  --line:#243150;--text:#e8eef8;--muted:#9fb0c7;--accent:#70e1c1;--accent-soft:#1d3a38;
  --radius:14px;--shadow:0 10px 30px -12px rgba(0,0,0,.55);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0;min-height:100vh;color:var(--text);
  background:radial-gradient(1200px 800px at 10% -10%,var(--bg-grad),var(--bg) 60%);
  font:16px/1.6 system-ui,Segoe UI,sans-serif;
  display:grid;grid-template-columns:270px minmax(0,1fr);
}
h1,h2,h3,h4{line-height:1.25}
h1{font-size:1.9rem;margin:.2em 0 .6em}
article h2{font-size:1.5rem;margin:0 0 .3em;padding-bottom:.4em;border-bottom:2px solid var(--accent-soft)}
article h3{font-size:1.15rem;color:var(--text);margin-top:1.6em}
article h4{font-size:1rem;color:var(--muted);margin-top:1.2em}
p{margin:.6em 0}

nav{
  position:sticky;top:0;height:100vh;overflow:auto;padding:18px 16px;
  background:var(--panel-2);border-right:1px solid var(--line);
  transition:transform .25s ease;
}
.nav-section{margin-bottom:18px}
nav h2{font-size:.75rem;text-transform:uppercase;letter-spacing:.12em;color:var(--muted);margin:0 0 8px}
nav ul{list-style:none;padding:0;margin:0}
nav li{margin:1px 0}
nav a{
  display:block;color:var(--text);text-decoration:none;padding:6px 10px;border-radius:8px;
  font-size:.92rem;transition:background .15s ease,color .15s ease,padding-left .15s ease;
}
nav a:hover,nav a:focus-visible{background:var(--accent-soft);color:var(--accent);padding-left:14px}
nav details{border-radius:8px}
nav summary{
  cursor:pointer;list-style:none;padding:6px 10px;border-radius:8px;font-size:.92rem;
  display:flex;align-items:center;gap:8px;color:var(--muted);transition:background .15s ease,color .15s ease;
  user-select:none;
}
nav summary::-webkit-details-marker{display:none}
nav summary::before{content:'▸';display:inline-block;font-size:.7em;transition:transform .18s ease;color:var(--accent)}
nav details[open] summary::before{transform:rotate(90deg)}
nav summary:hover{background:var(--accent-soft);color:var(--text)}
nav details ul{padding-left:16px;margin-top:2px}
.nav-count{margin-left:auto;font-size:.75rem;color:var(--muted);background:var(--panel);border-radius:999px;padding:0 7px;line-height:1.6}

#search{
  width:100%;padding:10px 12px;background:var(--panel);color:var(--text);
  border:1px solid var(--line);border-radius:10px;font:inherit;transition:border-color .15s ease,box-shadow .15s ease;
}
#search:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
#count{color:var(--muted);font-size:.82rem;margin:8px 2px 18px}

main{padding:28px clamp(18px,4vw,40px);max-width:980px}
article{
  background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);
  padding:22px 24px;margin-bottom:26px;overflow-wrap:anywhere;scroll-margin-top:16px;
  box-shadow:var(--shadow);transition:border-color .2s ease;
}
article:target{border-color:var(--accent)}
.source{
  display:inline-block;margin:0 0 14px;color:var(--muted);
  font:.78rem/1 ui-monospace,Consolas,monospace;background:var(--panel-2);
  border:1px solid var(--line);border-radius:999px;padding:4px 10px;
}
a{color:var(--accent)}
a:hover{text-decoration-thickness:2px}
ul{padding-left:1.3em}
li{margin:.25em 0}
code{font-family:ui-monospace,Consolas,monospace;background:#202d40;border-radius:4px;padding:1px 5px;font-size:.92em}
.code-block{position:relative;margin:.8em 0}
.code-block pre{margin:0;overflow:auto;background:var(--panel-2);border:1px solid var(--line);padding:14px;border-radius:10px}
.code-block pre code{background:none;padding:0;overflow-wrap:normal;font-size:.9rem}
.copy-btn{
  position:absolute;top:8px;right:8px;background:var(--panel);color:var(--muted);
  border:1px solid var(--line);border-radius:6px;padding:3px 9px;font:.75rem inherit;
  cursor:pointer;opacity:0;transition:opacity .15s ease,color .15s ease,border-color .15s ease;
}
.code-block:hover .copy-btn,.copy-btn:focus-visible{opacity:1}
.copy-btn:hover{color:var(--accent);border-color:var(--accent)}
.copy-btn.copied{opacity:1;color:var(--accent);border-color:var(--accent)}
hr{border:0;border-top:1px solid var(--line);margin:1.4em 0}
strong{color:#fff}
[hidden]{display:none}

#navToggle{
  display:none;position:fixed;top:14px;left:14px;z-index:20;
  background:var(--panel);color:var(--text);border:1px solid var(--line);
  border-radius:10px;padding:9px 14px;font:inherit;cursor:pointer;box-shadow:var(--shadow);
}
#toTop{
  position:fixed;right:22px;bottom:22px;width:44px;height:44px;border-radius:50%;
  background:var(--panel);color:var(--accent);border:1px solid var(--line);cursor:pointer;
  box-shadow:var(--shadow);font-size:1.1rem;opacity:0;pointer-events:none;
  transition:opacity .2s ease,transform .2s ease;
}
#toTop.show{opacity:1;pointer-events:auto}
#toTop:hover{transform:translateY(-3px)}

@media(max-width:760px){
  body{display:block}
  #navToggle{display:inline-block}
  nav{
    position:fixed;inset:0 25% 0 0;z-index:15;transform:translateX(-100%);
    box-shadow:var(--shadow);
  }
  body.nav-open nav{transform:translateX(0)}
  main{padding:70px 16px 40px}
}
</style>
</head>
<body>
<button id="navToggle" aria-label="Toggle navigation" aria-expanded="false">☰ Menu</button>
<nav>
<input id="search" type="search" placeholder="Search all pages" aria-label="Search all pages">
<p id="count" aria-live="polite">${pages.length} pages</p>
${nav}
</nav>
<main>
<h1>Linux Learning Wiki</h1>
${articles}
</main>
<button id="toTop" aria-label="Back to top" title="Back to top">↑</button>
<script>
const articles = [...document.querySelectorAll('article')];
const search = document.getElementById('search');
function filter() {
  const term = search.value.trim().toLowerCase();
  let shown = 0;
  for (const article of articles) {
    article.hidden = !article.textContent.toLowerCase().includes(term);
    if (!article.hidden) shown++;
  }
  document.getElementById('count').textContent = shown + ' of ' + articles.length + ' pages';
}
search.addEventListener('input', filter);

// A link to a page hidden by the search clears the search first.
// A link into a collapsed nav folder opens it first.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const target = document.getElementById(link.hash.slice(1));
  if (target && target.hidden) {
    search.value = '';
    filter();
  }
  document.body.classList.remove('nav-open');
});

// Copy button on every code block.
document.addEventListener('click', (event) => {
  const button = event.target.closest('.copy-btn');
  if (!button) return;
  const code = button.nextElementSibling.textContent;
  navigator.clipboard?.writeText(code).then(() => {
    const original = button.textContent;
    button.textContent = 'Copied!';
    button.classList.add('copied');
    setTimeout(() => { button.textContent = original; button.classList.remove('copied'); }, 1400);
  }).catch(() => {});
});

// Mobile nav toggle.
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Back-to-top button, shown once the page has scrolled a bit.
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 400);
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'wiki.html'), document);
console.log(`wiki.html: ${pages.length} pages\n${pages.map((p) => `  ${p.file}`).join('\n')}`);
