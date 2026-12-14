// Claviers dessinés à l'écran : lettres (AZERTY + accents) et pavé numérique.
// On n'utilise pas le clavier d'Android : touches plus grosses, accents toujours visibles.

import { h } from './ui.js';
import { sfx, buzz } from './audio.js';

const ACCENTS = ['é', 'è', 'ê', 'à', 'ù', 'ç', 'â', 'î', 'ô', 'û', 'œ'];
const ROWS = [['a', 'z', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm'], ['w', 'x', 'c', 'v', 'b', 'n', '\'', '-']];
const SIMILAR = { a: 'eoà', b: 'dp', c: 'ksç', d: 'bt', e: 'éèa', é: 'eè', è: 'éê', ê: 'èé', f: 'v', g: 'jq', h: 'n', i: 'yl', j: 'g', k: 'c', l: 'ri', m: 'n', n: 'mu', o: 'au', p: 'bq', q: 'gk', r: 'l', s: 'cz', t: 'd', u: 'on', v: 'f', x: 's', y: 'i', z: 's', à: 'a', ç: 'cs', ô: 'o', â: 'a', î: 'i', û: 'u', ù: 'u', œ: 'oe' };

function attachPointer(container, commit) {
  const active = new Map();
  let preview = null;
  const showPreview = (key) => {
    if (!preview) { preview = h('div', { class: 'key-preview' }); container.append(preview); }
    if (!key || !key.dataset.k || key.dataset.k.length > 2) { preview.style.display = 'none'; return; }
    const r = key.getBoundingClientRect(), c = container.getBoundingClientRect();
    preview.textContent = key.textContent;
    preview.style.display = 'flex';
    preview.style.left = (r.left - c.left + r.width / 2) + 'px';
    preview.style.top = (r.top - c.top) + 'px';
  };
  const setActive = (id, key) => {
    const old = active.get(id); if (old) old.classList.remove('down');
    active.set(id, key); if (key) key.classList.add('down');
    showPreview(key);
  };
  container.addEventListener('pointerdown', (e) => {
    const key = e.target.closest('.key'); if (!key) return;
    e.preventDefault();
    try { container.setPointerCapture(e.pointerId); } catch (_) {}
    setActive(e.pointerId, key);
  });
  container.addEventListener('pointermove', (e) => {
    if (!active.has(e.pointerId)) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const key = el && el.closest('.key');
    if (key && container.contains(key) && key !== active.get(e.pointerId)) setActive(e.pointerId, key);
  });
  const end = (e, ok) => {
    const key = active.get(e.pointerId); if (!active.has(e.pointerId)) return;
    if (key) key.classList.remove('down');
    active.delete(e.pointerId);
    if (preview) preview.style.display = 'none';
    if (ok && key) { sfx.tap(); buzz(12); commit(key.dataset.k, key); }
  };
  container.addEventListener('pointerup', (e) => end(e, true));
  container.addEventListener('pointercancel', (e) => end(e, false));
  container.addEventListener('contextmenu', (e) => e.preventDefault());
}

/**
 * Clavier de lettres.
 * mode 'full' : AZERTY complet ; mode 'reduced' : seulement les lettres du mot + quelques lettres pièges.
 */
export function letterKeyboard({ mode = 'full', target = '', shift = false, punct = false, onKey, onBack, onEnter, enterLabel = '✔' }) {
  let upper = false;
  const kb = h('div', { class: 'kb kb-' + mode });
  const key = (k, label = k, cls = '') => h('button', { class: 'key ' + cls, 'data-k': k, type: 'button', tabindex: -1 }, label);

  if (mode === 'reduced') {
    const set = new Set([...target.toLowerCase()].filter(c => c !== ' '));
    for (const c of [...set]) for (const s of (SIMILAR[c] || '')) if (set.size < [...new Set(target)].length + 5) set.add(s);
    const extra = 'aeioutrsnl';
    for (const s of extra) if (set.size < 12) set.add(s);
    const letters = [...set].filter(c => c !== '\'' && c !== '-').sort((a, b) => a.localeCompare(b, 'fr'));
    const grid = h('div', { class: 'kb-grid' }, letters.map(c => key(c, c, 'big')));
    if (target.includes('\'')) grid.append(key('\'', '\'', 'big'));
    if (target.includes('-')) grid.append(key('-', '-', 'big'));
    kb.append(grid);
    kb.append(h('div', { class: 'kb-row' },
      target.includes(' ') ? key(' ', 'espace', 'space') : null,
      key('BACK', '⌫', 'back'), key('ENTER', enterLabel, 'enter')));
  } else {
    kb.append(h('div', { class: 'kb-row kb-accents' }, ACCENTS.map(c => key(c, c, 'acc'))));
    ROWS.forEach((row, i) => {
      const r = h('div', { class: 'kb-row' });
      if (i === 2 && shift) r.append(key('SHIFT', '⇧', 'shift'));
      row.forEach(c => r.append(key(c)));
      if (i === 2) r.append(key('BACK', '⌫', 'back'));
      kb.append(r);
    });
    kb.append(h('div', { class: 'kb-row' },
      punct ? ['.', ',', '!', '?', ':'].map(p => key(p, p, 'punct')) : null,
      key(' ', 'espace', 'space'), key('ENTER', enterLabel, 'enter')));
  }

  const setUpper = (v) => {
    upper = v;
    kb.classList.toggle('upper', v);
    kb.querySelectorAll('.key').forEach(b => {
      const k = b.dataset.k;
      if (k.length === 1 && /\p{L}/u.test(k)) b.textContent = v ? k.toUpperCase() : k;
    });
  };
  attachPointer(kb, (k) => {
    if (k === 'BACK') return onBack && onBack();
    if (k === 'ENTER') return onEnter && onEnter();
    if (k === 'SHIFT') return setUpper(!upper);
    let ch = k;
    if (upper && /\p{L}/u.test(k)) { ch = k.toUpperCase(); setUpper(false); }
    onKey && onKey(ch);
  });
  kb.setUpper = setUpper;
  return kb;
}

export function numpad({ onDigit, onBack, onEnter, enter = true }) {
  const pad = h('div', { class: 'numpad' });
  const key = (k, label = k, cls = '') => h('button', { class: 'key ' + cls, 'data-k': k, type: 'button', tabindex: -1 }, label);
  ['7', '8', '9', '4', '5', '6', '1', '2', '3'].forEach(d => pad.append(key(d)));
  pad.append(key('BACK', '⌫', 'back'), key('0'), enter ? key('ENTER', '✔', 'enter') : h('span'));
  attachPointer(pad, (k) => {
    if (k === 'BACK') return onBack && onBack();
    if (k === 'ENTER') return onEnter && onEnter();
    onDigit && onDigit(k);
  });
  return pad;
}

/** Zone d'affichage de la saisie avec un curseur clignotant. */
export function typedLine(cls = '') {
  const el = h('div', { class: 'typed ' + cls });
  let value = '';
  const draw = () => { el.innerHTML = ''; el.append(h('span', {}, value), h('span', { class: 'caret' })); };
  draw();
  return {
    el,
    get value() { return value; },
    set value(v) { value = v; draw(); },
    add(c) { value += c; draw(); },
    back() { value = [...value].slice(0, -1).join(''); draw(); },
  };
}
