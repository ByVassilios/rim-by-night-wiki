// The wiki's script: search, list filters, the contents rail and the menu. Every page can be read without it.
const base = document.body.dataset.base, stamp = document.body.dataset.stamp;
const $ = id => document.getElementById(id);
const element = (tag, props = {}, ...inside) => { const e = Object.assign(document.createElement(tag), props); e.append(...inside); return e; };
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').toLowerCase();
const slug = s => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-');

// Old addresses. A part that moved to a page of its own is looked up, and #find=Name, which the Discord bot and the old
// site used, becomes the name's own address, or a search for it.
function arrive() {
  const find = new URLSearchParams(location.hash.slice(1)).get('find');
  const anchor = find ? slug(find) : decodeURIComponent(location.hash.slice(1));
  if (document.getElementById(anchor) && !find) return;
  const moved = $('moved') && JSON.parse($('moved').textContent)[anchor];
  if (moved) location.replace(moved);
  else if (anchor && document.getElementById(anchor)) location.replace('#' + anchor);
  else if (find) location.replace(`${base}search.html?q=${encodeURIComponent(find)}`);
}
arrive();
addEventListener('hashchange', arrive);

// Theme toggle: Dark Slate (default) <-> Light
const themeBtn = $('theme-toggle');
if (themeBtn) {
  const syncTheme = () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    themeBtn.textContent = isLight ? 'Dark' : 'Light';
    themeBtn.setAttribute('aria-pressed', String(isLight));
  };
  syncTheme();
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    if (next === 'light') document.documentElement.dataset.theme = 'light';
    else delete document.documentElement.dataset.theme;
    localStorage.setItem('rbn-theme', next);
    syncTheme();
  });
}

// One-click copy link on # anchor buttons (handy for sharing Bestiary/Quest/How-To links on Discord)
document.addEventListener('click', e => {
  const a = e.target.closest('a.anchor');
  if (!a || !navigator.clipboard) return;
  navigator.clipboard.writeText(new URL(a.getAttribute('href'), location.href).href).then(() => {
    a.classList.add('copied');
    const old = a.textContent;
    a.textContent = '✓';
    setTimeout(() => { a.textContent = old; a.classList.remove('copied'); }, 1200);
  }).catch(() => {});
});

// Menus
const menuButton = document.querySelector('.menu-button');
menuButton?.addEventListener('click', () => menuButton.setAttribute('aria-expanded', $('menu').classList.toggle('open')));
const mods = document.querySelector('.mods');
document.addEventListener('click', e => { if (!mods.contains(e.target)) mods.open = false; });
mods.addEventListener('keydown', e => { if (e.key === 'Escape') { mods.open = false; mods.firstElementChild.focus(); } });
document.querySelector('.side li [aria-current]')?.scrollIntoView({ block: 'nearest' });
if (!location.hash) scrollTo(0, 0);

// On this page: the part being read
const railLinks = [...document.querySelectorAll('.toc a')];
if (railLinks.length) {
  const parts = railLinks.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  const light = () => {
    const at = Math.max(0, parts.findLastIndex(p => p.getBoundingClientRect().top < innerHeight / 3));
    railLinks.forEach((a, i) => a.classList.toggle('here', i === at));
  };
  addEventListener('scroll', light, { passive: true });
  light();
}

// Filters over a long run of entries: words, and a choice for each column with few enough values.
const COLUMNS = { dot: 'Dots', dots: 'Dots', level: 'Level', rank: 'Rank', kind: 'Kind', 'who-learns-it': 'Learned by', practice: 'Practice', sect: 'Sect', virtue: 'Virtue', faction: 'Faction' };
const runs = [...document.querySelectorAll('.entries')];
const entries = runs.flatMap(run => [...run.children]);
if (entries.length > 12) {
  const bar = element('form', { className: 'sift' });
  bar.setAttribute('aria-label', 'Filter this list');
  const words = element('input', { type: 'search' });
  bar.append(element('label', {}, 'Filter by word', words));
  const values = (e, key) => (e.getAttribute('data-' + key) || '').split(', ').filter(Boolean);
  const picks = [];
  for (const [key, title] of Object.entries(COLUMNS)) {
    const all = [...new Set(entries.flatMap(e => values(e, key)))].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    if (all.length < 2 || all.length > 40) continue;
    const pick = element('select', {}, element('option', { value: '' }, 'All'), ...all.map(v => element('option', { value: v }, v)));
    picks.push([key, pick]);
    bar.append(element('label', {}, title, pick));
  }
  const count = element('output');
  bar.append(count);
  const sift = () => {
    const wanted = fold(words.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const e of entries) {
      const text = wanted.length ? fold(e.textContent) : '';
      e.hidden = !(wanted.every(w => text.includes(w)) && picks.every(([key, pick]) => !pick.value || values(e, key).includes(pick.value)));
      shown += !e.hidden;
    }
    count.textContent = shown === entries.length ? `${shown} entries` : `${shown} of ${entries.length} entries`;
  };
  bar.addEventListener('input', sift);
  bar.addEventListener('submit', e => e.preventDefault());
  sift();
  // Above everything it filters, headings included.
  let first = runs[0];
  while (first.previousElementSibling?.matches('h2, h3, h4')) first = first.previousElementSibling;
  first.before(bar);
}

// Multi-facet filter bar on cross-mod hubs (Bestiary, Quests & Missions, How-To & Q&A).
const hubForm = document.querySelector('.hub-sift');
if (hubForm) {
  const container = document.querySelector('.statblocks, .quest-cards, .qa-list');
  const cards = [...document.querySelectorAll('.statblock, .quest-card, .qa-item')];
  const qInput = hubForm.elements.q;
  const hideUnreleased = hubForm.elements['hide-unreleased'];
  const selects = [...hubForm.querySelectorAll('select')];
  const chips = [...hubForm.querySelectorAll('.chip')];
  const viewBtns = [...hubForm.querySelectorAll('.view-toggle button')];
  const out = hubForm.querySelector('.hub-count');
  const noun = hubForm.dataset.hub === 'bestiary' ? 'creatures' : hubForm.dataset.hub === 'quests' ? 'quests' : hubForm.dataset.hub === 'items' ? 'items' : 'answers';
  let activeMod = '';
  const asked = new URLSearchParams(location.search);
  if (asked.get('q')) qInput.value = asked.get('q');
  if (asked.get('mod')) {
    activeMod = asked.get('mod');
    chips.forEach(c => c.classList.toggle('active', c.dataset.mod === activeMod));
  }
  for (const sel of selects) if (asked.get(sel.name)) sel.value = asked.get(sel.name);
  if (asked.get('unreleased') === '0') hideUnreleased.checked = true;
  const filterHub = () => {
    const wanted = fold(qInput.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      let ok = !(hideUnreleased.checked && card.dataset.unreleased === 'true');
      if (ok && activeMod) {
        const mods = (card.getAttribute('data-mod') || '').split(', ').filter(Boolean);
        ok = mods.includes(activeMod);
      }
      if (ok) {
        for (const sel of selects) {
          if (!sel.value) continue;
          const vals = (card.getAttribute('data-' + sel.name) || '').split(', ').filter(Boolean);
          if (!vals.includes(sel.value)) { ok = false; break; }
        }
      }
      if (ok && wanted.length) {
        const hay = fold(card.textContent + ' ' + (card.dataset.tags || ''));
        ok = wanted.every(w => hay.includes(w));
      }
      card.hidden = !ok;
      if (ok) shown++;
    }
    out.textContent = shown === cards.length ? `${shown} ${noun}` : `${shown} of ${cards.length} ${noun}`;
  };
  chips.forEach(chip => chip.addEventListener('click', () => {
    activeMod = chip.dataset.mod;
    chips.forEach(c => c.classList.toggle('active', c === chip));
    filterHub();
  }));
  viewBtns.forEach(btn => btn.addEventListener('click', () => {
    const compact = btn.dataset.view === 'compact';
    container?.classList.toggle('compact', compact);
    viewBtns.forEach(b => b.classList.toggle('active', b === btn));
  }));
  hubForm.addEventListener('input', filterHub);
  hubForm.addEventListener('change', filterHub);
  hubForm.addEventListener('submit', e => e.preventDefault());
  filterHub();
}

// Search. The names load when a search box is first used, the full text when the names aren't enough.
let names, texts;
const load = file => fetch(`${base}assets/${file}?v=${stamp}`).then(r => { if (!r.ok) throw new Error(file); return r.json(); });
const loadNames = () => names ??= load('search.json').then(index => { index.folded = index.rows.map(r => fold(r[0])); return index; });
const loadTexts = () => texts ??= load('search-text.json').then(all => ({ all, folded: all.map(fold) }));

// The name said exactly beats one that starts with it, then one with a word that starts with it, then one holding every
// word, then a text that does. On a tie a page beats a part of one, and a mod's own pages beat its reference lists.
function search(index, query, full) {
  const q = fold(query).trim(), words = q.split(/\s+/), found = [];
  if (!q) return found;
  index.folded.forEach((name, i) => {
    let score = name === q ? 0 : name.startsWith(q) ? 1 : name.includes(' ' + q) ? 2 : words.every(w => name.includes(w)) ? 3 : -1;
    if (score < 0 && full && words.every(w => name.includes(w) || full.folded[i].includes(w))) score = full.folded[i].includes(q) ? 4 : 5;
    if (score < 0) return;
    const row = index.rows[i], page = index.pages[row[1]];
    found.push([score + (row[2] ? .2 : 0) + (page[0].includes('/Reference-') ? .5 : 0) + (index.kinds[row[3]] === 'Term' ? .3 : 0), i]);
  });
  return found.sort((a, b) => a[0] - b[0]).map(f => f[1]);
}

// A name's address. A match in the text also names the words, and the browser scrolls to them and marks them.
function address(index, row, query, inText) {
  const words = inText && query.trim();
  return base + index.pages[row[1]][0] + (row[2] || words ? '#' + row[2] : '') + (words ? ':~:text=' + encodeURIComponent(words).replaceAll('-', '%2D') : '');
}
const where = (index, row) => {
  const [, title, section] = index.pages[row[1]];
  return `${index.sections[section]}${row[2] ? ' · ' + title : ''} · ${index.kinds[row[3]]}`;
};

function marked(text, query) {
  const words = query.trim().split(/\s+/).filter(Boolean).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const out = document.createDocumentFragment();
  text.split(new RegExp(`(${words.join('|')})`, 'gi')).forEach((part, i) => out.append(i % 2 ? element('mark', {}, part) : part));
  return out;
}

// The box in the header
const box = $('q'), hits = $('hits');
let picked = -1, asked = 0;
const close = () => { hits.hidden = true; picked = -1; box.setAttribute('aria-expanded', 'false'); box.removeAttribute('aria-activedescendant'); };
async function suggest() {
  const query = box.value, turn = ++asked;
  if (!query.trim()) return close();
  let index, found, full;
  try {
    index = await loadNames();
    found = search(index, query);
    if (found.length < 3) { full = await loadTexts(); found = search(index, query, full); }
  } catch { hits.replaceChildren(element('p', {}, 'The search index didn’t load. Check your connection and try again.')); hits.hidden = false; return; }
  if (turn !== asked) return;
  hits.replaceChildren(...found.slice(0, 8).map((i, n) => {
    const row = index.rows[i];
    const a = element('a', { className: 'hit', id: 'hit-' + n, href: address(index, row, query, !search({ ...index, folded: [index.folded[i]] }, query).length), tabIndex: -1 },
      element('b', {}, row[0]), ' ', element('span', { className: 'where' }, where(index, row)), element('small', {}, row[4]));
    a.setAttribute('role', 'option');
    return a;
  }), element('p', {}, found.length ? element('a', { href: `${base}search.html?q=${encodeURIComponent(query.trim())}` }, found.length > 8 ? `All ${found.length} results` : 'Search the full text') : `Nothing found for “${query}”.`));
  hits.hidden = false;
  box.setAttribute('aria-expanded', 'true');
  picked = -1;
}
box.addEventListener('input', suggest);
box.addEventListener('focus', () => { loadNames().catch(() => { names = undefined; }); if (box.value.trim()) suggest(); });
box.addEventListener('keydown', e => {
  const all = [...hits.querySelectorAll('.hit')];
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && all.length) {
    e.preventDefault();
    picked = e.key === 'ArrowDown' ? (picked + 1) % all.length : (picked <= 0 ? all.length : picked) - 1;
    all.forEach((a, i) => a.setAttribute('aria-selected', i === picked));
    box.setAttribute('aria-activedescendant', all[picked].id);
    all[picked].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter' && picked >= 0 && all[picked]) {
    e.preventDefault();
    all[picked].click();
  } else if (e.key === 'Escape') close();
});
document.addEventListener('click', e => { if (!e.target.closest('.find') || e.target.closest('.hit')) close(); });
addEventListener('keydown', e => {
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.target.closest('input, textarea, select')) { e.preventDefault(); ($('full-q') || box).focus(); }
});

// The search page: every result, filtered by mod and by kind. The address holds the whole search, so it can be shared.
if ($('full-search')) {
  const form = $('full-search'), query = $('full-q'), results = $('results'), more = $('more');
  const PER_PAGE = 40;
  let shown = PER_PAGE;
  const setUp = async () => {
    const index = await loadNames();
    const choice = (name, value, text) => element('label', {}, element('input', { type: 'radio', name, value, checked: !value }), text);
    $('in-section').append(choice('in', '', 'Everything'), ...Object.entries(index.sections).map(([key, name]) => choice('in', key, name)));
    $('of-kind').append(choice('kind', '', 'Any'), ...index.kinds.map((kind, i) => choice('kind', String(i), kind)));
    const asked = new URLSearchParams(location.search);
    query.value = asked.get('q') || '';
    for (const name of ['in', 'kind']) if (form.elements[name].length && asked.get(name)) form.elements[name].value = asked.get(name);
    draw();
  };
  const draw = async () => {
    const [index, full] = await Promise.all([loadNames(), loadTexts()]);
    const q = query.value, section = form.elements.in.value, kind = form.elements.kind.value;
    const all = search(index, q, full);
    const inSection = i => !section || index.pages[index.rows[i][1]][2] === section, ofKind = i => !kind || index.rows[i][3] === +kind;
    const found = all.filter(i => inSection(i) && ofKind(i));
    // A filter that would leave nothing is faded, not taken away.
    for (const input of form.elements.in) input.parentNode.classList.toggle('none', !!q && !all.some(i => ofKind(i) && (!input.value || index.pages[index.rows[i][1]][2] === input.value)));
    for (const input of form.elements.kind) input.parentNode.classList.toggle('none', !!q && !all.some(i => inSection(i) && (!input.value || index.rows[i][3] === +input.value)));
    $('count').textContent = q.trim() ? `${found.length} ${found.length === 1 ? 'result' : 'results'} for “${q.trim()}”` : 'Type a word to search every page.';
    results.replaceChildren(...found.slice(0, shown).map(i => {
      const row = index.rows[i], text = full.all[i], first = fold(q).trim().split(/\s+/)[0];
      const inText = !fold(row[0]).includes(first), at = inText ? Math.max(0, full.folded[i].indexOf(first) - 60) : 0;
      return element('li', {}, element('a', { href: address(index, row, q, inText) }, marked(row[0], q)), element('small', {}, where(index, row)),
        element('p', {}, at ? '…' : '', marked(text.slice(at, at + 220), q), text.length > at + 220 ? '…' : ''));
    }));
    more.hidden = found.length <= shown;
    const state = new URLSearchParams(Object.entries({ q: q.trim(), in: section, kind }).filter(([, v]) => v));
    history.replaceState(null, '', state.size ? '?' + state : location.pathname);
    document.title = (q.trim() ? q.trim() + ' · ' : '') + document.title.replace(/^.*(?=Search ·)/, '');
  };
  const failed = () => { $('count').textContent = 'The search index didn’t load. Check your connection and reload the page.'; };
  let wait;
  form.addEventListener('input', () => { shown = PER_PAGE; clearTimeout(wait); wait = setTimeout(() => draw().catch(failed), 120); });
  form.addEventListener('submit', e => { e.preventDefault(); draw().catch(failed); });
  more.addEventListener('click', () => { shown += PER_PAGE; draw(); });
  setUp().catch(failed);
}
