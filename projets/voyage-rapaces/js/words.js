// Outils pour la dictée : analyse des mots du livret, lettres difficiles, comparaison lettre à lettre.

import { LISTES } from './data/listes.js';
import { state } from './state.js';

const DETS = ['un ', 'une ', 'le ', 'la ', 'les ', 'du ', 'l\''];
const PRONOUNS = { 'il/elle ': 'il ', 'ils/elles ': 'ils ' };
// Le livret suit l'orthographe rectifiée ; on accepte aussi l'ancienne.
const ALTS = { maitresse: ['maîtresse'], gouter: ['goûter'], fraiche: ['fraîche'] };

export const norm = (s) => s.toLowerCase().replace(/[’`]/g, '\'').replace(/\s+/g, ' ').trim();
export const wordId = (brut) => 'w:' + norm(brut);

/** « un élève » -> { prefix: 'un ', target: 'élève', speak: 'un élève' } */
export function parseWord(raw) {
  let brut = raw.brut || raw, note = '', prefix = '', target = brut.replace(/\s*\(.*\)\s*$/, '');
  const m = brut.match(/\((.*)\)/); if (m) note = 'verbe ' + m[1];
  for (const [k, v] of Object.entries(PRONOUNS)) if (target.startsWith(k)) { prefix = v; target = target.slice(k.length); }
  if (!prefix) for (const d of DETS) if (target.startsWith(d) && target.length > d.length + 1) { prefix = d; target = target.slice(d.length); break; }
  const alts = [target, ...(ALTS[target] || [])];
  return { id: wordId(brut), brut, prefix, target, alts, note, speak: (prefix + target), ex: raw.ex || '', niv: raw.niv || 1 };
}

export function allLists() {
  const custom = state.customLists.map(l => ({ ...l, custom: true }));
  return [...LISTES, ...custom].map(l => ({ ...l, dictees: state.customDictees[l.n] || l.dictees || [] }));
}
export function getList(n) { return allLists().find(l => l.n === +n); }
export function listWords(list) {
  const lvl = state.settings.wordLevel;
  return list.mots.filter(w => lvl === 'both' || w.niv === 1).map(parseWord);
}
/** Listes disponibles pour l'enfant : déjà vues en classe + liste de la semaine + listes du parent. */
export function availableLists() {
  const cur = state.settings.currentList;
  return allLists().filter(l => l.custom || l.n <= cur);
}

// ---------- Lettres difficiles ----------
const SILENT_EXCEPT = new Set(['sec', 'parc', 'sac', 'six', 'bus', 'ours']);
const GRAPHEMES = ['eau', 'ain', 'ein', 'ill', 'au', 'ai', 'ei', 'an', 'en', 'am', 'em', 'in', 'on', 'om', 'ph', 'qu', 'gu', 'gn', 'oi', 'ou', 'œu', 'eu'];

/** Renvoie les zones difficiles d'un mot : [{ start, len, kind, text }] */
export function difficulties(word) {
  const w = word.toLowerCase(), out = [];
  const taken = new Array(w.length).fill(false);
  const add = (start, len, kind) => {
    for (let i = start; i < start + len; i++) if (taken[i]) return;
    for (let i = start; i < start + len; i++) taken[i] = true;
    out.push({ start, len, kind, text: word.substr(start, len) });
  };
  // lettre muette finale (sur le dernier mot)
  const lastWord = w.split(/[ '-]/).pop();
  const end = w.length - 1;
  if (lastWord.length > 2 && /[tdsxpgc]/.test(w[end]) && !SILENT_EXCEPT.has(lastWord)) {
    if (!(w[end] === 'c' && /[^n]c$/.test(lastWord))) add(end, 1, 'muette');
  }
  // h au début d'un mot
  w.replace(/(^|[ '])h/g, (m0, p, i) => { add(i + p.length, 1, 'h'); return m0; });
  // accents, ç, œ
  for (let i = 0; i < w.length; i++) {
    if ('éèêàùâîôûëïç'.includes(w[i])) add(i, 1, 'accent');
    if (w[i] === 'œ') add(i, w[i + 1] === 'u' ? 2 : 1, 'oe');
  }
  // doubles consonnes
  w.replace(/(bb|cc|dd|ff|gg|ll|mm|nn|pp|rr|ss|tt)/g, (m0, p, i) => { add(i, 2, 'double'); return m0; });
  // s entre deux voyelles = [z]
  w.replace(/[aeiouyéèê]s(?=[aeiouyéèê])/g, (m0, i) => { add(i + 1, 1, 'sz'); return m0; });
  // -er final, e muet final
  if (/er$/.test(lastWord) && lastWord.length > 3) add(end - 1, 2, 'er');
  if (/[^aeiouyé]e$/.test(lastWord) && lastWord.length > 3) add(end, 1, 'efinal');
  if (/[iu]e$/.test(lastWord) && lastWord.length > 3) add(end, 1, 'efinal');
  // graphèmes complexes
  for (const g of GRAPHEMES) {
    let i = w.indexOf(g);
    while (i >= 0) {
      const nextIsVowel = /[aeiouyéèê]/.test(w[i + g.length] || '');
      const nasal = /^(an|en|am|em|in|on|om|ain|ein)$/.test(g);
      if (!(nasal && (nextIsVowel || w[i + g.length] === 'n' || w[i + g.length] === 'm'))) add(i, g.length, 'son');
      i = w.indexOf(g, i + 1);
    }
  }
  if (!out.length) {
    const i = w.search(/[cgaeiou]/);
    if (i >= 0) out.push({ start: i, len: 1, kind: 'lettre', text: word[i] });
  }
  return out.sort((a, b) => a.start - b.start);
}

export const KIND_LABEL = {
  muette: 'lettre muette à la fin', h: 'h muet', accent: 'accent', oe: 'œ collé', double: 'consonne double',
  sz: 's entre deux voyelles chante [z]', er: '-er à la fin', son: 'son à plusieurs lettres', efinal: 'e muet à la fin',
};

/** Choix proposés pour une zone difficile (jeu de la lettre manquante). */
export function choicesFor(d) {
  const t = d.text.toLowerCase();
  const map = {
    'é': ['é', 'è', 'e', 'ê'], 'è': ['è', 'é', 'e', 'ê'], 'ê': ['ê', 'é', 'è', 'e'], 'à': ['à', 'a'], 'ù': ['ù', 'u'],
    'â': ['â', 'a'], 'î': ['î', 'i'], 'ô': ['ô', 'o'], 'û': ['û', 'u'], 'ç': ['ç', 'c', 's'], 'ë': ['ë', 'e', 'é'], 'ï': ['ï', 'i'],
    'œ': ['œ', 'e', 'o'], 'œu': ['œu', 'eu', 'e'],
    'eau': ['eau', 'au', 'o'], 'au': ['au', 'o', 'eau'], 'ai': ['ai', 'è', 'ei'], 'ei': ['ei', 'ai', 'è'],
    'an': ['an', 'en'], 'en': ['en', 'an'], 'am': ['am', 'an', 'em'], 'em': ['em', 'en', 'am'], 'in': ['in', 'ain', 'ein'],
    'ain': ['ain', 'in', 'ein'], 'ein': ['ein', 'ain', 'in'], 'on': ['on', 'om'], 'om': ['om', 'on'], 'ph': ['ph', 'f'],
    'qu': ['qu', 'c', 'k'], 'gu': ['gu', 'g'], 'gn': ['gn', 'ni'], 'ill': ['ill', 'il', 'y'], 'oi': ['oi', 'oa'],
    'ou': ['ou', 'u', 'o'], 'eu': ['eu', 'e', 'œu'], 'er': ['er', 'é', 'ez'], 'h': ['h', '∅'],
  };
  if (d.kind === 'double') { const c = t[0]; return [t, c]; }
  if (d.kind === 'muette') return [t, ...['t', 'd', 's', 'x'].filter(x => x !== t).slice(0, 2)];
  if (d.kind === 'sz') return ['s', 'z', 'ss'];
  if (d.kind === 'efinal') return ['e', '∅'];
  if (d.kind === 'lettre') return [t, ...({ c: ['k', 'q'], g: ['j', 'gu'], a: ['e', 'o'], e: ['é', 'a'], i: ['y', 'e'], o: ['au', 'a'], u: ['ou', 'o'], r: ['l'], l: ['r'], v: ['f'], s: ['ss', 'c'], m: ['n'], n: ['m'], t: ['d'], d: ['t'], p: ['b'], b: ['p'], x: ['s'], f: ['v'] }[t] || ['e', 'a'])];
  return map[t] || [t];
}

// ---------- Comparaison lettre à lettre (distance d'édition) ----------
const base = (c) => c.normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Aligne la saisie sur le mot attendu. Renvoie [{ type: 'ok'|'sub'|'miss'|'extra'|'accent', exp, got }] */
export function align(expected, typed) {
  const a = [...expected], b = [...typed], n = a.length, m = b.length;
  const D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) D[i][0] = i;
  for (let j = 0; j <= m; j++) D[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : base(a[i - 1]) === base(b[j - 1]) ? 0.5 : 1;
    D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + cost);
  }
  const ops = [];
  let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const cost = a[i - 1] === b[j - 1] ? 0 : base(a[i - 1]) === base(b[j - 1]) ? 0.5 : 1;
      if (D[i][j] === D[i - 1][j - 1] + cost) {
        ops.push({ type: cost === 0 ? 'ok' : cost === 0.5 ? 'accent' : 'sub', exp: a[i - 1], got: b[j - 1] });
        i--; j--; continue;
      }
    }
    if (i > 0 && D[i][j] === D[i - 1][j] + 1) { ops.push({ type: 'miss', exp: a[i - 1] }); i--; continue; }
    ops.push({ type: 'extra', got: b[j - 1] }); j--;
  }
  return ops.reverse();
}

export function checkWord(w, typed) {
  const t = norm(typed);
  return w.alts.some(a => norm(a) === t);
}

/** Message d'aide à partir de l'alignement */
export function explainErrors(ops, target) {
  const msgs = new Set();
  const diffs = difficulties(target);
  if (ops.some(o => o.type === 'accent')) msgs.add('Attention aux accents !');
  const last = ops[ops.length - 1];
  if (last && last.type === 'miss' && diffs.some(d => d.kind === 'muette')) msgs.add('Il manquait la lettre muette à la fin.');
  if (ops.some(o => o.type === 'miss') && diffs.some(d => d.kind === 'double')) msgs.add('Regarde bien : il y a une consonne double.');
  if (ops.some(o => o.type === 'miss' && o.exp === 'h')) msgs.add('Le h ne s\'entend pas, mais il s\'écrit !');
  if (!msgs.size) msgs.add('Presque ! Regarde bien le mot.');
  return [...msgs];
}
