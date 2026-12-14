// Mini-jeux de dictée : Découverte, Lettre manquante, Chapeau des accents, Mot entendu, Phrase du jour.

import { h, wait, shuffle } from '../ui.js';
import { letterKeyboard, typedLine } from '../keyboard.js';
import { registerGame, praise } from '../session.js';
import { parseWord, difficulties, choicesFor, align, checkWord, explainErrors, KIND_LABEL, norm, wordId, getList } from '../words.js';
import { speak, speakSeq, sfx, buzz } from '../audio.js';
import { record } from '../srs.js';
import { state } from '../state.js';

const KIND_ORDER = ['muette', 'double', 'accent', 'h', 'oe', 'efinal', 'sz', 'er', 'son', 'lettre'];

/** Mot en écriture cursive, avec les lettres difficiles en couleur. */
export function cursive(w, { highlight = true, gap = null } = {}) {
  const el = h('span', { class: 'cursive' });
  if (w.prefix) el.append(h('span', { class: 'prefix' }, w.prefix));
  const t = w.target;
  const diffs = highlight ? difficulties(t).filter(d => d.kind !== 'lettre') : [];
  let i = 0;
  const segs = [];
  for (const d of diffs) { if (d.start > i) segs.push({ text: t.slice(i, d.start) }); segs.push({ text: t.substr(d.start, d.len), kind: d.kind, start: d.start }); i = d.start + d.len; }
  if (i < t.length) segs.push({ text: t.slice(i) });
  if (gap) {
    el.append(t.slice(0, gap.start), h('span', { class: 'gap' }, gap.fill || '  '), t.slice(gap.start + gap.len));
    return el;
  }
  for (const s of segs) el.append(s.kind ? h('span', { class: 'hl hl-' + s.kind }, s.text) : s.text);
  return el;
}

function legend(w) {
  const ds = difficulties(w.target).filter(d => d.kind !== 'lettre');
  const seen = new Set();
  return h('div', { class: 'legend' }, ds.filter(d => !seen.has(d.kind) && seen.add(d.kind)).map(d =>
    h('span', { class: 'chip hl-' + d.kind }, h('b', {}, d.text), ' ', KIND_LABEL[d.kind])));
}

const sayWord = (w, withEx = true, rate) => speakSeq(withEx && w.ex ? [w.speak, w.ex, w.speak] : [w.speak, w.speak], { rate });

function listenBar(w) {
  return h('div', { class: 'listen-bar' },
    h('button', { class: 'btn-listen', onclick: () => sayWord(w) }, '🔊 Écouter'),
    h('button', { class: 'btn-listen slow', onclick: () => speak(w.speak, { rate: 0.55 }) }, '🐢 Lentement'),
    w.note ? h('span', { class: 'note' }, '(' + w.note + ')') : null);
}

function owl(text) { return h('div', { class: 'owl-say' }, h('span', { class: 'owl' }, '🦉'), h('span', {}, text)); }

// ---------- Découverte : regarder, écouter, recopier ----------
registerGame('decouverte', (area, item, { done }) => {
  const w = parseWord(item.data);
  const line = typedLine('word-line');
  const model = h('div', { class: 'model big' }, cursive(w));
  const msg = h('div', { class: 'msg' });
  const kb = letterKeyboard({
    mode: 'reduced', target: w.target,
    onKey: (c) => { line.add(c); msg.textContent = ''; },
    onBack: () => line.back(),
    onEnter: async () => {
      if (checkWord(w, line.value)) { sfx.good(); msg.textContent = '🪶 ' + praise(); await wait(700); done({ ok: true }); }
      else { sfx.soft(); buzz(40); msg.textContent = 'Regarde bien le modèle et recommence.'; line.value = ''; }
    },
  });
  area.append(h('div', { class: 'dict-game' },
    owl('Regarde bien ce mot, écoute-le, puis recopie-le.'), listenBar(w), model, legend(w),
    h('div', { class: 'write-zone' }, w.prefix ? h('span', { class: 'prefix-fixed' }, w.prefix) : null, line.el), msg, kb));
  setTimeout(() => sayWord(w), 300);
});

// ---------- Lettre manquante ----------
function pickDifficulty(w) {
  const ds = difficulties(w.target);
  ds.sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));
  const top = ds.filter(d => d.kind === ds[0].kind);
  return top[Math.floor(Math.random() * top.length)];
}

function choiceGame(area, item, { done }, { title, makeGap }) {
  const w = parseWord(item.data);
  const { gap, options, correct } = makeGap(w);
  const wordBox = h('div', { class: 'model big' }, cursive(w, { gap }));
  const msg = h('div', { class: 'msg' });
  let errors = 0, locked = false;
  const tiles = h('div', { class: 'tiles' }, shuffle(options).map(o => h('button', {
    class: 'tile', type: 'button',
    onclick: async (e) => {
      if (locked) return;
      const btn = e.currentTarget;
      if (o === correct) {
        locked = true;
        btn.classList.add('ok');
        wordBox.innerHTML = ''; wordBox.append(cursive(w));
        sfx.good(); buzz(15);
        msg.textContent = errors ? 'Voilà ! Retiens-le bien.' : '🪶 ' + praise();
        speak(w.speak);
        await wait(1100);
        done({ ok: errors === 0 });
      } else {
        errors++;
        btn.classList.add('bad'); btn.disabled = true;
        sfx.soft(); buzz(50);
        msg.textContent = 'Ce n\'est pas ça. Écoute encore et regarde bien.';
        tiles.querySelectorAll('.tile').forEach(t => { if (t.dataset.o === correct) t.classList.add('hint'); });
      }
    }, 'data-o': o,
  }, o === '∅' ? '∅ rien' : o)));
  area.append(h('div', { class: 'dict-game' }, owl(title), listenBar(w), wordBox, tiles, msg));
  setTimeout(() => sayWord(w), 300);
}

registerGame('manquante', (area, item, ctx) => choiceGame(area, item, ctx, {
  title: 'Quelle lettre manque ? Touche la bonne réponse.',
  makeGap: (w) => {
    const d = pickDifficulty(w);
    const options = [...new Set(choicesFor(d))].slice(0, 4);
    const correct = d.kind === 'h' || d.kind === 'efinal' ? d.text.toLowerCase() : d.text.toLowerCase();
    return { gap: { start: d.start, len: d.len }, options, correct };
  },
}));

const ACCENT_SETS = { e: ['é', 'è', 'ê', 'e'], a: ['à', 'a', 'â'], u: ['ù', 'u', 'û'], o: ['ô', 'o'], i: ['î', 'i'], c: ['ç', 'c'] };
const BASE = { é: 'e', è: 'e', ê: 'e', ë: 'e', à: 'a', â: 'a', ù: 'u', û: 'u', ô: 'o', î: 'i', ï: 'i', ç: 'c' };
export const hasAccent = (w) => [...parseWord(w).target].some(c => BASE[c]);

registerGame('accent', (area, item, ctx) => choiceGame(area, item, ctx, {
  title: 'Quel accent faut-il mettre ? Choisis le bon chapeau.',
  makeGap: (w) => {
    const idx = [...w.target].map((c, i) => BASE[c] ? i : -1).filter(i => i >= 0);
    const i = idx[Math.floor(Math.random() * idx.length)];
    const c = w.target[i];
    return { gap: { start: i, len: 1, fill: BASE[c] }, options: ACCENT_SETS[BASE[c]], correct: c };
  },
}));

// ---------- Mot entendu : la dictée de mots ----------
function diffView(ops) {
  return h('div', { class: 'diff' }, ops.map(o => {
    if (o.type === 'ok') return h('span', { class: 'd ok' }, o.exp);
    if (o.type === 'miss') return h('span', { class: 'd miss' }, h('small', {}, '▼'), o.exp);
    if (o.type === 'extra') return h('span', { class: 'd extra' }, o.got);
    return h('span', { class: 'd ' + (o.type === 'accent' ? 'acc' : 'sub') }, h('small', {}, o.exp), o.got);
  }));
}

/** Regarde, cache, écris, vérifie. Résout quand l'enfant a écrit le mot juste. */
export function lookCoverWrite(zone, w, { full = true } = {}) {
  return new Promise(resolve => {
    zone.innerHTML = '';
    const model = h('div', { class: 'model big' }, cursive(w));
    const btn = h('button', { class: 'btn' }, '👀 J\'ai bien regardé');
    zone.append(owl('Regarde bien le mot. Les lettres en couleur sont les pièges.'), model, legend(w), btn);
    speak(w.speak);
    btn.onclick = () => {
      zone.innerHTML = '';
      const line = typedLine('word-line');
      const msg = h('div', { class: 'msg' });
      let tries = 0;
      const modelAgain = h('div', { class: 'model hidden-model' }, cursive(w));
      const kb = letterKeyboard({
        mode: full ? 'full' : 'reduced', target: w.target,
        onKey: (c) => line.add(c), onBack: () => line.back(),
        onEnter: async () => {
          if (!line.value) return;
          if (checkWord(w, line.value)) { sfx.good(); msg.textContent = '🪶 Tu l\'as ! ' + praise(); await wait(800); resolve(); }
          else {
            tries++; sfx.soft(); buzz(40); line.value = '';
            msg.textContent = tries === 1 ? 'Pas encore. Le mot reste affiché : recopie-le.' : 'Recopie le modèle, lettre par lettre.';
            modelAgain.classList.remove('hidden-model');
          }
        },
      });
      zone.append(owl('Maintenant, écris-le sans regarder !'), modelAgain,
        h('div', { class: 'write-zone' }, w.prefix ? h('span', { class: 'prefix-fixed' }, w.prefix) : null, line.el), msg, kb);
    };
  });
}

registerGame('mot', (area, item, { done }) => {
  const w = parseWord(item.data);
  const reduced = item.data.kb === 'reduced';
  const line = typedLine('word-line');
  const boxes = reduced ? h('div', { class: 'len-hint' }, [...w.target].map(() => h('span', { class: 'lbox' }))) : null;
  const msg = h('div', { class: 'msg' });
  const zone = h('div', { class: 'dict-game' });
  const refreshBoxes = () => { if (!boxes) return; [...boxes.children].forEach((b, i) => { b.textContent = [...line.value][i] || ''; }); };
  const kb = letterKeyboard({
    mode: reduced ? 'reduced' : 'full', target: w.target,
    onKey: (c) => { line.add(c); refreshBoxes(); msg.textContent = ''; },
    onBack: () => { line.back(); refreshBoxes(); },
    onEnter: async () => {
      if (!line.value.trim()) return;
      if (checkWord(w, line.value)) {
        sfx.good(); buzz(20);
        zone.querySelector('.write-zone').classList.add('good');
        msg.innerHTML = ''; msg.append(h('div', { class: 'fb fb-good' }, '🪶 ' + praise()), h('div', { class: 'model' }, cursive(w, { highlight: false })));
        await wait(1200);
        return done({ ok: true });
      }
      // erreur : on montre où, puis Regarde – Cache – Écris
      sfx.soft(); buzz(60);
      const ops = align(norm(w.target), norm(line.value));
      const tips = explainErrors(ops, w.target);
      zone.innerHTML = '';
      zone.append(owl(tips.join(' ')), h('p', { class: 'soft center' }, 'Ce que tu as écrit :'), diffView(ops),
        h('p', { class: 'soft center' }, 'Le bon mot :'), h('div', { class: 'model' }, cursive(w)));
      speak(tips.join(' '));
      const cont = h('button', { class: 'btn' }, 'Je regarde le mot ▶');
      zone.append(cont);
      cont.onclick = async () => { await lookCoverWrite(zone, w, { full: !reduced }); done({ ok: false }); };
    },
  });
  zone.append(owl(reduced ? 'Écoute et écris le mot avec les lettres proposées.' : 'Écoute bien et écris le mot.'),
    listenBar(w), boxes, h('div', { class: 'write-zone' }, w.prefix ? h('span', { class: 'prefix-fixed' }, w.prefix) : null, line.el), msg, kb);
  area.append(zone);
  setTimeout(() => sayWord(w), 300);
});

// ---------- Phrase du jour ----------
const TOKEN = /[\p{L}\p{N}'’-]+|[.,!?:;]/gu;
const isPunct = (t) => /^[.,!?:;]$/.test(t);
const PROPER = new Set(['tao', 'lila']);

function alignTokens(exp, got) {
  const n = exp.length, m = got.length;
  const eq = (a, b) => norm(a) === norm(b);
  const sim = (a, b) => { const x = norm(a), y = norm(b); return x[0] === y[0] || Math.abs(x.length - y.length) <= 2; };
  const D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) D[i][0] = i; for (let j = 0; j <= m; j++) D[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const c = eq(exp[i - 1], got[j - 1]) ? 0 : sim(exp[i - 1], got[j - 1]) ? 0.8 : 1.6;
    D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + c);
  }
  const out = []; let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const c = eq(exp[i - 1], got[j - 1]) ? 0 : sim(exp[i - 1], got[j - 1]) ? 0.8 : 1.6;
      if (D[i][j] === D[i - 1][j - 1] + c) { out.push({ exp: exp[i - 1], got: got[j - 1] }); i--; j--; continue; }
    }
    if (i > 0 && D[i][j] === D[i - 1][j] + 1) { out.push({ exp: exp[i - 1], got: null }); i--; continue; }
    out.push({ exp: null, got: got[j - 1] }); j--;
  }
  return out.reverse();
}

const HOMOPHONES = {
  ont: { a: '« ils ont » : quand ils sont plusieurs, on écrit « ont » (verbe avoir).' },
  a: { à: '« a » sans accent, c\'est le verbe avoir (il a). On peut dire « avait ».', ont: 'Ici il n\'y en a qu\'un : « a ».' },
  à: { a: '« à » avec accent : on ne peut pas dire « avait » à sa place.' },
  sont: { son: '« sont » : c\'est le verbe être (ils sont). On peut dire « étaient ».', est: 'Ils sont plusieurs : « sont ».' },
  son: { sont: '« son » : c\'est à lui (son cahier). On peut dire « mon ».' },
  est: { et: '« est » : c\'est le verbe être (il est). On peut dire « était ».', sont: 'Il n\'y en a qu\'un : « est ».' },
  et: { est: '« et » veut dire « et puis ».' },
  vont: { va: 'Ils sont plusieurs : « ils vont ».' },
};
function accordHint(exp, got) {
  const e = norm(exp), g = norm(got || '');
  if (!g) return '';
  if (HOMOPHONES[e] && HOMOPHONES[e][g]) return HOMOPHONES[e][g];
  if ((e.endsWith('nt') && g === e.slice(0, -2)) || (e.endsWith('ent') && g === e.slice(0, -3) + 'e')) return `« ${exp} » : le verbe s'accorde avec son sujet au pluriel (-nt).`;
  if ((e.endsWith('s') || e.endsWith('x')) && g === e.slice(0, -1)) return `« ${exp} » : il y en a plusieurs, n'oublie pas le ${e.slice(-1)} du pluriel.`;
  if (g === e + 's' || g === e + 'nt') return `« ${exp} » : ici, il n'y en a qu'un, pas de marque du pluriel.`;
  return '';
}

registerGame('phrase', (area, item, { done }) => {
  const { groupes, list } = item.data;
  const sentence = groupes.join(' ').replace(/\s+([.,!?:;])/g, (m, p) => (p === ',' || p === '.' ? p : ' ' + p));
  let gi = 0;
  const line = typedLine('phrase-line');
  const msg = h('div', { class: 'msg' });
  const counter = h('span', { class: 'group-count' });
  const nextBtn = h('button', { class: 'btn btn-small' });
  const zone = h('div', { class: 'dict-game phrase-game' });
  const sayGroup = () => speak(groupes[gi], { rate: (state.settings.rate || 0.85) * 0.9 });
  const refresh = () => {
    counter.textContent = `Morceau ${gi + 1} sur ${groupes.length}`;
    nextBtn.textContent = gi < groupes.length - 1 ? 'Morceau suivant ▶' : 'J\'ai fini ✔';
  };
  nextBtn.onclick = () => {
    if (gi < groupes.length - 1) { gi++; refresh(); if (line.value && !line.value.endsWith(' ')) line.add(' '); sayGroup(); }
    else validate();
  };
  const kb = letterKeyboard({ mode: 'full', shift: true, punct: true, onKey: (c) => line.add(c), onBack: () => line.back(), onEnter: () => nextBtn.onclick(), enterLabel: '▶' });
  refresh();
  zone.append(owl('Écoute la phrase, puis écris-la morceau par morceau. N\'oublie pas la majuscule et le point !'),
    h('div', { class: 'listen-bar' },
      h('button', { class: 'btn-listen', onclick: sayGroup }, '🔊 Le morceau'),
      h('button', { class: 'btn-listen', onclick: () => speak(sentence) }, '🔊 Toute la phrase'), counter),
    line.el, h('div', { class: 'center' }, nextBtn), msg, kb);
  area.append(zone);
  (async () => { await wait(300); await speak(sentence); await wait(500); sayGroup(); })();

  async function validate() {
    const exp = sentence.match(TOKEN) || [], got = line.value.match(TOKEN) || [];
    const pairs = alignTokens(exp, got);
    const wordsExp = exp.filter(t => !isPunct(t)).length;
    let okCount = 0;
    const wrong = [], tips = new Set();
    const view = h('div', { class: 'phrase-check' });
    let firstWord = true;
    for (const p of pairs) {
      if (p.exp === null) { if (!isPunct(p.got)) view.append(h('span', { class: 'tok extra' }, p.got)); continue; }
      if (isPunct(p.exp)) { view.append(h('span', { class: 'tok punct ' + (p.got === p.exp ? 'ok' : 'miss') }, p.exp)); continue; }
      let ok = p.got && norm(p.got) === norm(p.exp);
      if (ok && firstWord && p.got[0] !== p.got[0].toUpperCase()) { tips.add('Une phrase commence par une majuscule.'); }
      if (ok && PROPER.has(norm(p.exp)) && p.got[0] !== p.got[0].toUpperCase()) tips.add('Tao et Lila sont des prénoms : majuscule !');
      firstWord = false;
      if (ok) { okCount++; view.append(h('span', { class: 'tok ok' }, p.exp)); }
      else {
        wrong.push(p.exp);
        const a = accordHint(p.exp, p.got); if (a) tips.add(a);
        view.append(h('span', { class: 'tok bad' }, p.exp, p.got ? h('small', {}, h('s', {}, p.got)) : h('small', {}, 'oublié')));
      }
    }
    const last = exp[exp.length - 1];
    if (isPunct(last) && !(got.length && got[got.length - 1] === last)) tips.add(`N'oublie pas le « ${last} » à la fin de la phrase.`);
    zone.innerHTML = '';
    const allOk = wrong.length === 0;
    if (allOk) { sfx.fanfare(); } else { sfx.soft(); }
    zone.append(h('h2', { class: 'center' }, allOk ? '🪶 Phrase parfaite !' : `${okCount} mot${okCount > 1 ? 's' : ''} juste${okCount > 1 ? 's' : ''} sur ${wordsExp}`), view);
    if (tips.size) zone.append(h('div', { class: 'explain' }, [...tips].map(t => h('p', {}, '💡 ' + t))));
    speak(allOk ? 'Phrase parfaite !' : `${okCount} mots justes sur ${wordsExp}. ${[...tips].join(' ')}`);
    // les mots ratés de la liste repartent sur la piste
    const L = getList(list);
    const listWords = L ? L.mots.map(m => ({ m, w: parseWord(m) })) : [];
    const toFix = [];
    for (const e of [...new Set(wrong)]) {
      const found = listWords.find(x => norm(x.w.target) === norm(e) || norm(x.w.target).split(' ').includes(norm(e)));
      if (found) { record(wordId(found.m.brut), 'dict', { ...found.m, list }, false); toFix.push(found.w); }
      else toFix.push({ id: 'tmp', prefix: '', target: e.toLowerCase() === e ? e : e, alts: [e], speak: e, ex: '' });
    }
    const cont = h('button', { class: 'btn' }, allOk ? 'Continuer ▶' : 'Je corrige mes mots ▶');
    zone.append(cont);
    cont.onclick = async () => {
      for (const w of toFix.slice(0, 4)) await lookCoverWrite(zone, w, { full: true });
      done({ ok: allOk });
    };
  }
});
