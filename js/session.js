// Déroulement d'une partie (suite d'exercices), répétition des erreurs, récompenses et écran de fin.

import { h, go, registerScreen, setLeaveGuard, confirmBox, modal, confetti, stars, milo, toast, wait } from './ui.js';
import { state, save, today, dayStats } from './state.js';
import { record } from './srs.js';
import { sfx, speak, stopSpeaking } from './audio.js';
import { ANIMALS, BIOMES, animalById } from './data/animals.js';
import { animalSVG } from './art.js';

export const JUMELLES_MAX = 15;
const GAMES = {};
export function registerGame(name, fn) { GAMES[name] = fn; }

let S = null; // partie en cours

/**
 * Lance une partie.
 * items : [{ id, subject, game, data, rec: 'full'|'failOnly'|'none', noRequeue }]
 * onFinish(result) -> { stars } facultatif ; next/replay : fonctions pour les boutons de fin.
 */
export function startSession({ title, items, onFinish, next, replay, scored = true }) {
  S = { title, queue: items.map(i => ({ ...i })), idx: 0, firstTotal: 0, firstOk: 0, totalOk: 0, events: [],
    retries: {}, onFinish, next, replay, scored, pauseAsked: false, early: false };
  go('session');
}

registerScreen('session', () => {
  if (!S) { setTimeout(() => go('home', {}, { replace: true })); return {}; }
  const bar = h('div', { class: 'progress' }, h('div', { class: 'progress-fill' }));
  const quit = h('button', { class: 'icon-btn', 'aria-label': 'Arrêter', onclick: () => askQuit() }, '✕');
  const area = h('main', { class: 'game-area' });
  const el = h('div', { class: 'session' }, h('header', { class: 'session-top' }, quit, bar, h('span', { class: 'session-count' })), area);
  const timer = setInterval(() => { if (!document.hidden) { dayStats().sec += 5; save(); } }, 5000);
  setLeaveGuard(() => askQuit());

  async function askQuit() {
    const ok = await confirmBox('Tu veux arrêter ? Les plumes déjà gagnées sont gardées.', 'Oui, j\'arrête', 'Non, je continue');
    if (ok) { S.early = true; finish(); }
  }
  function updateBar() {
    const p = S.idx / S.queue.length;
    bar.firstChild.style.width = Math.round(p * 100) + '%';
    el.querySelector('.session-count').textContent = `${Math.min(S.idx + 1, S.queue.length)}/${S.queue.length}`;
  }
  function show() {
    updateBar();
    area.innerHTML = '';
    const it = S.queue[S.idx];
    window.__voyageItem = it; // utilisé par les tests automatiques
    const game = GAMES[it.game];
    let finished = false;
    game(area, it, {
      done: (res) => { if (!finished) { finished = true; onDone(it, res); } },
    });
  }
  async function onDone(it, { ok }) {
    const ds = dayStats(); ds.items++; if (ok) ds.ok++;
    if (!it.retry) {
      S.firstTotal++; if (ok) S.firstOk++;
      const ev = record(it.id, it.subject, it.data, ok, it.rec || 'full');
      if (ev) {
        S.events.push(ev);
        if (ev.found) { sfx.fanfare(); confetti(30); toast(`🎉 Tu as retrouvé : ${animalById[ev.found].nom} !`, 2600); }
      }
    } else if (ok) {
      // une réussite pendant une répétition compte aussi pour retrouver l'animal
    }
    if (ok) S.totalOk++;
    if (!ok && !it.noRequeue) {
      const n = (S.retries[it.id] = (S.retries[it.id] || 0) + 1);
      const ins = (pos) => S.queue.splice(Math.min(pos, S.queue.length), 0, { ...it, retry: true });
      if (n === 1) { ins(S.idx + 4); ins(S.idx + 7); }
      else if (n <= 3) ins(S.idx + 4);
    }
    save();
    S.idx++;
    if (S.idx >= S.queue.length) return finish();
    if (!S.pauseAsked && dayStats().sec > state.settings.pauseMin * 60) {
      S.pauseAsked = true;
      const stop = await confirmBox('Tu as bien travaillé aujourd\'hui ! Milo propose une petite pause. 🪶', 'Je fais une pause', 'Je continue');
      if (stop) { S.early = true; return finish(); }
    }
    show();
  }
  show();
  return { el, cleanup: () => { clearInterval(timer); stopSpeaking(); } };
});

function finish() {
  const r = S;
  S = null;
  const ratio = r.firstTotal ? r.firstOk / r.firstTotal : 0;
  let st = 0;
  if (r.scored && !r.early && r.firstTotal) st = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : 1;
  const found = r.events.filter(e => e.found).length;
  const fled = r.events.filter(e => e.fled).length;
  const extra = r.onFinish ? (r.onFinish({ stars: st, ratio, early: r.early, firstOk: r.firstOk, firstTotal: r.firstTotal }) || {}) : {};
  const plumes = r.firstOk + st * 2 + found * 5 + (extra.bonus || 0);
  state.plumes += plumes;
  state.xp += r.totalOk + st * 3;
  state.jumelles += r.totalOk + found * 3;
  const discoveries = [];
  while (state.jumelles >= JUMELLES_MAX && state.discovered.length < ANIMALS.length) {
    state.jumelles -= JUMELLES_MAX;
    const a = ANIMALS[state.discovered.length];
    state.discovered.push(a.id);
    discoveries.push(a);
  }
  if (state.discovered.length >= ANIMALS.length && state.jumelles >= JUMELLES_MAX) { state.jumelles = 0; state.plumes += 10; }
  save(true);
  pendingReveal = discoveries.map(a => a.id);
  go('results', { r: { title: r.title, st, firstOk: r.firstOk, firstTotal: r.firstTotal, totalOk: r.totalOk, plumes, found: r.events.filter(e => e.found).map(e => e.found), fled, discoveries: discoveries.map(a => a.id), early: r.early, msg: extra.msg }, hasNext: !!r.next, hasReplay: !!r.replay }, { replace: true });
  lastNext = r.next; lastReplay = r.replay;
}
let lastNext = null, lastReplay = null, pendingReveal = [];

registerScreen('results', ({ r, hasNext, hasReplay }) => {
  if (!r) return {};
  const title = r.early ? 'Bonne pause !' : r.st === 3 ? 'Extraordinaire !' : r.st === 2 ? 'Bravo !' : 'Bien joué !';
  const gauge = h('div', { class: 'gauge' }, h('div', { class: 'gauge-fill', style: { width: '0%' } }));
  const el = h('div', { class: 'results' },
    h('h1', {}, title),
    r.st ? h('div', { class: 'big-stars' }, stars(r.st)) : null,
    h('p', { class: 'res-line' }, `✅ ${r.totalOk} bonne${r.totalOk > 1 ? 's' : ''} réponse${r.totalOk > 1 ? 's' : ''}` + (r.firstTotal ? ` (dont ${r.firstOk} du premier coup)` : '')),
    h('p', { class: 'res-line plumes-line' }, `🪶 +${r.plumes} plumes`),
    r.msg ? h('p', { class: 'res-line' }, r.msg) : null,
    r.found.length ? h('div', { class: 'res-found' }, h('p', {}, '🐾 Animaux retrouvés :'),
      h('div', { class: 'mini-cards' }, r.found.map(id => h('div', { class: 'mini-card', html: animalSVG(animalById[id]) + `<span>${animalById[id].nom}</span>` })))) : null,
    r.fled ? h('p', { class: 'res-line soft' }, `👣 ${r.fled} ${r.fled > 1 ? 'animaux ont' : 'animal a'} laissé des traces. Tu pourras ${r.fled > 1 ? 'les' : 'le'} retrouver demain sur la piste du jour !`) : null,
    h('div', { class: 'res-jumelles' }, h('span', {}, '🔭 Jumelles'), gauge),
    h('div', { class: 'res-buttons' },
      hasReplay ? h('button', { class: 'btn btn-soft', onclick: () => lastReplay && lastReplay() }, '↻ Rejouer') : null,
      hasNext ? h('button', { class: 'btn', onclick: () => lastNext && lastNext() }, 'Suivant ▶') : null,
      h('button', { class: 'btn btn-soft', onclick: () => go('home') }, '🏕️ Campement')));
  (async () => {
    if (r.st) { await wait(300); sfx.star(); }
    if (r.st >= 2) confetti(r.st === 3 ? 50 : 25);
    speak(title + (r.plumes ? ` Tu gagnes ${r.plumes} plumes.` : ''));
    await wait(500);
    sfx.coin();
    gauge.firstChild.style.width = Math.round((state.jumelles / JUMELLES_MAX) * 100) + '%';
    const todo = pendingReveal; pendingReveal = [];
    for (const id of todo) { await wait(900); await reveal(animalById[id]); }
  })();
  return { el };
});

/** Révélation d'un nouvel animal. */
export function reveal(a) {
  return new Promise(res => {
    const biome = BIOMES.find(b => b.id === a.biome);
    const firstOfBiome = ANIMALS.find(x => x.biome === a.biome) === a;
    const pic = h('div', { class: 'reveal-pic silhouette', html: animalSVG(a) });
    const info = h('div', { class: 'reveal-info hidden' },
      h('h2', {}, a.nom), h('p', { class: 'taille' }, '📏 ' + a.taille), h('p', {}, a.fait),
      h('p', { class: 'soft' }, '📖 Ajouté à ton atlas !'));
    const btn = h('button', { class: 'btn big' }, '🔭 Découvrir !');
    const m = modal(h('div', { class: 'reveal' },
      firstOfBiome ? h('p', { class: 'new-biome' }, `${biome.emoji} Nouvelle étape du voyage : ${biome.nom} !`) : null,
      h('p', { class: 'reveal-title' }, 'Tes jumelles sont pleines… Un animal apparaît !'), pic, info, btn), { closable: false });
    btn.onclick = async () => {
      if (btn.dataset.done) { m.close(); res(); return; }
      btn.dataset.done = 1;
      pic.classList.remove('silhouette'); pic.classList.add('pop');
      info.classList.remove('hidden');
      sfx.fanfare(); confetti(40);
      btn.textContent = 'Super ! ▶';
      speak(`${a.nom} ! ${a.fait}`);
    };
  });
}

// ---------- Petits outils communs aux mini-jeux ----------
export function praise() {
  const p = ['Bravo !', 'Super !', 'Génial !', 'Parfait !', 'Bien vu !', 'Excellent !', 'Tu voles comme un faucon !', 'Quel regard d\'aigle !'];
  return p[Math.floor(Math.random() * p.length)];
}
export function feedbackGood(area) {
  sfx.good();
  const f = h('div', { class: 'fb fb-good' }, '🪶 ' + praise());
  area.append(f);
  return f;
}
export { milo };
