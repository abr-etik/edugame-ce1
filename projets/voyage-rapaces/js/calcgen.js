// Générateurs de calculs et chapitres du jeu de calcul. Jamais de résultat négatif.

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const digits = (n) => String(n).split('').reverse().map(Number); // unités d'abord
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function carriesAdd(a, b) {
  const A = digits(a), B = digits(b); let c = 0, n = 0;
  for (let i = 0; i < Math.max(A.length, B.length); i++) { const s = (A[i] || 0) + (B[i] || 0) + c; c = s >= 10 ? 1 : 0; n += c; }
  return n;
}
function borrowsSub(a, b) {
  const A = digits(a), B = digits(b); let k = 0, n = 0;
  for (let i = 0; i < A.length; i++) { const need = (B[i] || 0) + k; k = A[i] < need ? 1 : 0; n += k; }
  return n;
}
function until(make, test, tries = 400) {
  for (let i = 0; i < tries; i++) { const v = make(); if (test(v)) return v; }
  return make();
}
const add = (a, b) => ({ op: '+', a, b, ans: a + b });
const sub = (a, b) => ({ op: '−', a, b, ans: a - b });
const mul = (a, b) => ({ op: '×', a, b, ans: a * b });

export const GEN = {
  c10: () => { const a = R(1, 9); return { ...add(a, 10 - a), hole: 'b' }; },
  dbl: () => { const a = R(1, 12); return add(a, a); },
  add20: () => until(() => add(R(3, 12), R(2, 9)), v => v.ans <= 20),
  sub20: () => until(() => sub(R(11, 20), R(2, 9)), v => v.ans >= 2),
  dec: () => { const d = R(1, 9) * 10, u = R(1, 9); return add(d, u); },
  p10: () => pick([() => add(R(10, 89), 10), () => sub(R(20, 99), 10)])(),
  p100: () => pick([() => add(R(100, 899), 100), () => sub(R(200, 999), 100)])(),
  c100: () => { const a = R(1, 9) * 10; return { ...add(a, 100 - a), hole: 'b' }; },
  a2n: () => until(() => add(R(11, 88), R(11, 88)), v => v.ans < 100 && carriesAdd(v.a, v.b) === 0),
  a2c: () => until(() => add(R(12, 79), R(12, 79)), v => v.ans < 100 && carriesAdd(v.a, v.b) === 1),
  a2cc: () => until(() => add(R(35, 99), R(35, 99)), v => v.ans >= 100 && carriesAdd(v.a, v.b) >= 1),
  a3_1: () => until(() => add(R(101, 799), R(101, 799)), v => v.ans < 1000 && carriesAdd(v.a, v.b) === 1),
  a3_2: () => until(() => add(R(101, 799), R(101, 799)), v => v.ans < 1000 && carriesAdd(v.a, v.b) === 2),
  a3_x: () => until(() => add(R(102, 899), R(12, 99)), v => v.ans <= 1000 && carriesAdd(v.a, v.b) >= 1),
  s2n: () => until(() => sub(R(25, 99), R(11, 88)), v => v.ans > 0 && borrowsSub(v.a, v.b) === 0),
  s2c: () => until(() => sub(R(30, 99), R(12, 89)), v => v.ans > 0 && borrowsSub(v.a, v.b) === 1),
  s3_1: () => until(() => sub(R(200, 999), R(102, 899)), v => v.ans > 0 && borrowsSub(v.a, v.b) === 1),
  s3_2: () => until(() => sub(R(200, 999), R(102, 899)), v => v.ans >= 10 && borrowsSub(v.a, v.b) === 2),
  s3_0: () => until(() => sub(R(2, 9) * 100 + R(1, 9), R(102, 899)), v => v.ans > 0 && borrowsSub(v.a, v.b) === 2),
  s3_x: () => until(() => sub(R(200, 999), R(12, 99)), v => v.ans > 0 && borrowsSub(v.a, v.b) >= 1),
  p9: () => pick([() => add(R(12, 89), 9), () => add(R(12, 88), 11), () => sub(R(20, 99), 9)])(),
  p99: () => pick([() => add(R(12, 899), 99), () => add(R(12, 899), 101)])(),
  dbl2: () => pick([() => { const a = R(11, 50); return add(a, a); }, () => { const a = R(1, 5) * 50; return add(a, a); }, () => { const a = R(2, 9) * 25; return add(a, a); }])(),
  half: () => { const n = R(2, 50) * 2; return { op: '½', a: n, b: 2, ans: n / 2 }; },
  tab2: () => mul(R(1, 10), 2), tab5: () => mul(R(1, 10), 5), tab10: () => mul(R(1, 10), 10),
  tab3: () => mul(R(1, 10), 3), tab4: () => mul(R(1, 10), 4),
  tabmix: () => mul(R(1, 10), pick([2, 3, 4, 5, 10])),
};

// Niveaux : game = 'mental' (calcul de tête), 'pose' (calcul posé), 'nid' (nombre manquant)
// guide = 'guide' (pas à pas avec aide), 'semi' (pas à pas), 'libre'
const L = (title, gens, game, extra = {}) => ({ title, gens, game, n: game === 'pose' ? 6 : 10, ...extra });

export const CHAPTERS = [
  { id: 0, titre: 'Échauffement', emoji: '🐣', levels: [
    L('Les compléments à 10', ['c10'], 'nid'), L('Les doubles', ['dbl'], 'mental'),
    L('Additions jusqu\'à 20', ['add20'], 'mental'), L('Soustractions jusqu\'à 20', ['sub20'], 'mental'),
    L('Mélange', ['c10', 'dbl', 'add20', 'sub20'], 'mix')] },
  { id: 1, titre: 'Dizaines et unités', emoji: '🪺', levels: [
    L('Dizaines et unités', ['dec'], 'mental'), L('Plus 10, moins 10', ['p10'], 'mental'),
    L('Plus 100, moins 100', ['p100'], 'mental'), L('Aller jusqu\'à 100', ['c100'], 'nid'),
    L('Mélange', ['dec', 'p10', 'p100', 'c100'], 'mix')] },
  { id: 2, titre: 'Additions sans retenue', emoji: '🐦', levels: [
    L('Je pose pas à pas', ['a2n'], 'pose', { guide: 'guide' }), L('Je calcule de tête', ['a2n'], 'mental'),
    L('Je pose tout seul', ['a2n'], 'pose', { guide: 'libre' }), L('Le nid mystère', ['a2n'], 'nid')] },
  { id: 3, titre: 'Additions avec retenue', emoji: '🦅', levels: [
    L('La retenue pas à pas', ['a2c'], 'pose', { guide: 'guide' }), L('La retenue sans aide', ['a2c'], 'pose', { guide: 'semi' }),
    L('Au-delà de 100', ['a2cc'], 'pose', { guide: 'semi' }), L('De tête', ['a2c'], 'mental'),
    L('Je pose tout seul', ['a2c', 'a2cc'], 'pose', { guide: 'libre' })] },
  { id: 4, titre: 'Additions jusqu\'à 1000', emoji: '🏔️', levels: [
    L('Une retenue, pas à pas', ['a3_1'], 'pose', { guide: 'guide' }), L('Une retenue', ['a3_1'], 'pose', { guide: 'semi' }),
    L('Deux retenues', ['a3_2'], 'pose', { guide: 'semi' }), L('Grand + petit nombre', ['a3_x'], 'pose', { guide: 'libre' }),
    L('Je pose tout seul', ['a3_1', 'a3_2', 'a3_x'], 'pose', { guide: 'libre' })] },
  { id: 5, titre: 'Soustractions à 2 chiffres', emoji: '🦉', levels: [
    L('Sans retenue, pas à pas', ['s2n'], 'pose', { guide: 'guide' }), L('Sans retenue, de tête', ['s2n'], 'mental'),
    L('Avec retenue, pas à pas', ['s2c'], 'pose', { guide: 'guide' }), L('Avec retenue', ['s2c'], 'pose', { guide: 'semi' }),
    L('Je pose tout seul', ['s2n', 's2c'], 'pose', { guide: 'libre' })] },
  { id: 6, titre: 'Soustractions à 3 chiffres', emoji: '🐆', levels: [
    L('Une retenue, pas à pas', ['s3_1'], 'pose', { guide: 'guide' }), L('Une retenue', ['s3_1', 's3_x'], 'pose', { guide: 'semi' }),
    L('Deux retenues', ['s3_2'], 'pose', { guide: 'semi' }), L('Le zéro au milieu', ['s3_0'], 'pose', { guide: 'guide' }),
    L('Je pose tout seul', ['s3_1', 's3_2', 's3_0', 's3_x'], 'pose', { guide: 'libre' })] },
  { id: 7, titre: 'Calcul malin', emoji: '🧠', levels: [
    L('Plus 9, plus 11', ['p9'], 'mental'), L('Plus 99, plus 101', ['p99'], 'mental'),
    L('Les grands doubles', ['dbl2'], 'mental'), L('Les moitiés', ['half'], 'mental'),
    L('Mélange', ['p9', 'p99', 'dbl2', 'half'], 'mix')] },
  { id: 8, titre: 'Les tables', emoji: '✖️', levels: [
    L('Table de 2', ['tab2'], 'mental'), L('Table de 5', ['tab5'], 'mental'), L('Table de 10', ['tab10'], 'mental'),
    L('Table de 3', ['tab3'], 'mental'), L('Table de 4', ['tab4'], 'mental'), L('Toutes les tables', ['tabmix'], 'mix')] },
];

export const levelKey = (c, l) => `c${c}l${l}`;

/** Fabrique les items d'un niveau. */
export function makeLevelItems(c, l) {
  const lv = CHAPTERS[c].levels[l];
  const seen = new Set(), items = [];
  let guard = 0;
  while (items.length < lv.n && guard++ < 200) {
    const q = GEN[pick(lv.gens)]();
    const k = `${q.op}${q.a}${q.b}`;
    if (seen.has(k)) continue;
    seen.add(k);
    let game = lv.game;
    if (game === 'mix') game = q.hole ? 'nid' : (Math.random() < 0.3 && q.op !== '½' ? 'nid' : 'mental');
    if (game === 'nid' && !q.hole) q.hole = q.op === '+' || q.op === '×' ? pick(['b', 'b', 'a']) : 'b';
    items.push(calcItem(q, game, lv.guide || 'semi'));
  }
  return items;
}

export function calcItem(q, game, guide = 'semi') {
  const id = `calc:${q.op}:${q.a}:${q.b}:${game === 'nid' ? q.hole : ''}`;
  return { id, subject: 'calc', game, data: { ...q, guide, game } };
}

/** Explication en mots d'enfant d'un calcul. */
export function explain(q) {
  const { a, b, op, ans } = q;
  if (op === '+') {
    if (b === 9) return `${a} + 9, c'est ${a} + 10 − 1 = ${a + 10} − 1 = ${ans}.`;
    if (b === 11) return `${a} + 11, c'est ${a} + 10 + 1 = ${a + 10} + 1 = ${ans}.`;
    if (b === 99) return `${a} + 99, c'est ${a} + 100 − 1 = ${a + 100} − 1 = ${ans}.`;
    if (b === 101) return `${a} + 101, c'est ${a} + 100 + 1 = ${a + 100} + 1 = ${ans}.`;
    if (a === b) return `Le double de ${a}, c'est ${a} + ${a} = ${ans}.`;
    if (b >= 10 && b % 10 !== 0) { const d = b - (b % 10); return `${a} + ${b}, c'est ${a} + ${d} = ${a + d}, puis ${a + d} + ${b % 10} = ${ans}.`; }
    return `${a} + ${b} = ${ans}.`;
  }
  if (op === '−') {
    if (b === 9) return `${a} − 9, c'est ${a} − 10 + 1 = ${a - 10} + 1 = ${ans}.`;
    if (b >= 10 && b % 10 !== 0) { const d = b - (b % 10); return `${a} − ${b}, c'est ${a} − ${d} = ${a - d}, puis ${a - d} − ${b % 10} = ${ans}.`; }
    return `${a} − ${b} = ${ans}. Vérifie : ${ans} + ${b} = ${a}.`;
  }
  if (op === '×') return `${a} × ${b}, c'est ${Array(a).fill(b).join(' + ')} = ${ans}.`;
  if (op === '½') {
    const d = a - (a % 10), u = a % 10;
    if (d && u) return `La moitié de ${a} : la moitié de ${d} est ${d / 2}, la moitié de ${u} est ${u / 2}, donc ${ans}.`;
    return `La moitié de ${a}, c'est ${ans}, car ${ans} + ${ans} = ${a}.`;
  }
  return '';
}

export { digits };
