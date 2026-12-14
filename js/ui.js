// Petits outils d'interface : création d'éléments, navigation, fenêtres, confettis.

import { sfx, speak } from './audio.js';
import { miloSVG } from './art.js';
import { ANIMALS } from './data/animals.js';

export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
export const $ = (sel, root = document) => root.querySelector(sel);

// ---------- Navigation ----------
const screens = {};
let current = null;
let leaveGuard = null;
export function registerScreen(name, fn) { screens[name] = fn; }
export function setLeaveGuard(fn) { leaveGuard = fn; }

export function go(name, params = {}, { replace = false } = {}) {
  const st = { screen: name, params };
  if (replace) history.replaceState(st, ''); else history.pushState(st, '');
  render(name, params);
}
export function back() { history.back(); }
export function render(name, params = {}) {
  const app = document.getElementById('app');
  if (current && current.cleanup) current.cleanup();
  leaveGuard = null;
  app.innerHTML = '';
  window.scrollTo(0, 0);
  const fn = screens[name] || screens.home;
  current = fn(params) || {};
  if (current.el) app.append(current.el);
  app.dataset.screen = name;
}
window.addEventListener('popstate', (e) => {
  if (leaveGuard) {
    const g = leaveGuard;
    history.pushState(history.state, '');
    g();
    return;
  }
  const st = e.state || { screen: 'home', params: {} };
  render(st.screen, st.params);
});

// ---------- Composants ----------
export function topBar(title, { onBack, right } = {}) {
  return h('header', { class: 'topbar' },
    h('button', { class: 'icon-btn', 'aria-label': 'Retour', onclick: () => { sfx.tap(); onBack ? onBack() : back(); } }, '‹'),
    h('h1', {}, title),
    right || h('span', { class: 'topbar-spacer' }));
}

export function milo(text, { say = true, small = false } = {}) {
  const el = h('div', { class: 'milo' + (small ? ' milo-small' : '') },
    h('div', { class: 'milo-pic', html: miloSVG(ANIMALS) }),
    text ? h('div', { class: 'bubble', onclick: () => speak(text) }, text) : null);
  if (say && text) setTimeout(() => speak(text), 50);
  return el;
}

export function modal(content, { onClose, closable = true } = {}) {
  const close = () => { wrap.remove(); onClose && onClose(); };
  const wrap = h('div', { class: 'modal-wrap', onclick: (e) => { if (closable && e.target === wrap) close(); } },
    h('div', { class: 'modal' }, closable ? h('button', { class: 'modal-x', 'aria-label': 'Fermer', onclick: close }, '✕') : null, content));
  document.body.append(wrap);
  return { close, el: wrap };
}

export function confirmBox(text, yes = 'Oui', no = 'Non') {
  return new Promise(res => {
    const m = modal(h('div', { class: 'confirm' }, h('p', {}, text),
      h('div', { class: 'row' },
        h('button', { class: 'btn btn-soft', onclick: () => { m.close(); res(false); } }, no),
        h('button', { class: 'btn', onclick: () => { m.close(); res(true); } }, yes))), { onClose: () => res(false) });
  });
}

export function toast(text, ms = 2200) {
  const t = h('div', { class: 'toast' }, text);
  document.body.append(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, ms);
}

export function confetti(n = 40) {
  const box = h('div', { class: 'confetti' });
  const items = ['🪶', '⭐', '✨', '🍃'];
  for (let i = 0; i < n; i++) {
    const s = h('span', { style: { left: Math.random() * 100 + '%', animationDelay: Math.random() * 0.6 + 's', animationDuration: 1.6 + Math.random() * 1.2 + 's', fontSize: 16 + Math.random() * 18 + 'px' } }, items[i % items.length]);
    box.append(s);
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 3500);
}

export function stars(n, max = 3) {
  return h('span', { class: 'stars' }, Array.from({ length: max }, (_, i) => h('span', { class: i < n ? 'on' : 'off' }, '★')));
}

/** Appui long (pour l'espace parent). */
export function longPress(el, ms, fn) {
  let t = null;
  const start = (e) => { e.preventDefault(); el.classList.add('pressing'); t = setTimeout(() => { el.classList.remove('pressing'); fn(); }, ms); };
  const stop = () => { clearTimeout(t); el.classList.remove('pressing'); };
  el.addEventListener('pointerdown', start);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => el.addEventListener(ev, stop));
  el.addEventListener('contextmenu', e => e.preventDefault());
  return el;
}

export const wait = (ms) => new Promise(r => setTimeout(r, ms));
export const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
