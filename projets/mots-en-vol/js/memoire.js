// Mémoire des mots : 6 règles simples (décision du parent, déc. 2026).
// 1. Chaque mot a un stade : pas vu, en cours (cran 0-1), connu (2-3), maîtrisé (4).
// 2. Bonne réponse de mémoire : +1 cran, une fois par séance au plus (à chaque fois en mode test).
//    Erreur : -2 crans (sans retomber à « pas vu »).
// 3. Une partie prend d'abord le chantier (vus, pas maîtrisés), les plus bas d'abord.
// 4. Puis des mots nouveaux : liste la plus récente, puis la précédente… montrés avec leur modèle.
// 5. Un mot sur 4 : un maîtrisé, celui qu'on n'a pas vu depuis le plus longtemps.
// 6. Un mot raté revient un peu plus tard dans la partie (partie.js).
import { lire, ecrire, jour } from "./stockage.js";

export const BOITE_CONNU = 2;
export const BOITE_MAITRISE = 4;
const RAPPEL_TOUS_LES = 4;

let etats = lire("mots", {});
for (const e of Object.values(etats)) if (e.b > BOITE_MAITRISE) e.b = BOITE_MAITRISE;   // anciennes boîtes 5-6

export function etat(id) {
  return etats[id] || (etats[id] = { b: 0, vu: 0, ok: 0, err: 0, j: -1, le: -1, m: false });
}
export function sauver() { ecrire("mots", etats); }
export function tousLesEtats() { return etats; }
export function remplacerEtats(e) { etats = e || {}; sauver(); }

// Mode test (espace parent) : un cran à chaque bonne réponse, sans attendre le lendemain.
let modeTest = false;
// Séance en cours (heure de sa 1re partie) : un mot monte d'un cran par séance au plus.
let seance = null;
export function definirSeance(id) { seance = id; }
export function activerModeTest(v) { modeTest = !!v; }

export function estVu(id) { return !!etats[id] && etats[id].vu > 0; }
const maitrise = e => !!e && e.vu > 0 && e.b >= BOITE_MAITRISE;
const enChantier = e => !!e && e.vu > 0 && e.b < BOITE_MAITRISE;

/** Mots en chantier (vus, pas encore maîtrisés) parmi les listes cochées. */
export function chantier(mots, actives) {
  return mots.filter(m => actives.includes(m.liste) && enChantier(etats[m.id]));
}

/** Les mots à réviser : ceux du chantier les moins avancés, puis ceux qui ont eu le plus d'erreurs. */
export function aReviser(mots, actives, n = 6) {
  const vus = new Set();
  return chantier(mots, actives)
    .sort((a, b) => etats[a.id].b - etats[b.id].b || etats[b.id].err - etats[a.id].err)
    .filter(m => !vus.has(m.cible.toLowerCase()) && vus.add(m.cible.toLowerCase()))
    .slice(0, n);
}

/** Intérêt d'un mot pour la chasse aux fautes : chantier, puis maîtrisé, puis jamais vu. */
export function interetChasse(id) {
  const e = etats[id];
  return enChantier(e) ? 2 : maitrise(e) ? 1 : 0;
}

/** Ordre des mots d'une partie (règles 3, 4, 5). listes = { actives: [listes cochées] }. */
export function preparerFile(mots, { actives }) {
  const actifs = mots.filter(m => actives.includes(m.liste));
  const chantierM = melanger(actifs.filter(m => enChantier(etats[m.id]))).sort((a, b) => etats[a.id].b - etats[b.id].b);
  const nouveaux = [...new Set(actifs.map(m => m.liste))].sort((a, b) => b - a)
    .flatMap(n => actifs.filter(m => m.liste === n && !etats[m.id]?.vu).sort((a, b) => a.niveau - b.niveau))
    .map(m => ({ ...m, nouveau: true }));
  const rappels = melanger(actifs.filter(m => maitrise(etats[m.id]))).sort((a, b) => (etats[a.id].le ?? -1) - (etats[b.id].le ?? -1));

  // Échauffement : 1 ou 2 mots connus d'abord.
  const echauffement = [...chantierM.filter(m => etats[m.id].b >= BOITE_CONNU), ...rappels].slice(0, 2);
  const pris = new Set(echauffement.map(m => m.id));
  const file = [...echauffement];
  const autres = rappels.filter(m => !pris.has(m.id));
  for (const m of [...chantierM, ...nouveaux]) {
    if (pris.has(m.id)) continue;
    file.push(m);
    if (file.length % RAPPEL_TOUS_LES === RAPPEL_TOUS_LES - 1 && autres.length) file.push(autres.shift());
  }
  return [...file, ...autres];   // tout est vu : le reste de la partie révise les maîtrisés
}

/**
 * Enregistre une réponse (règle 2). type : "copie" (mot nouveau, recopié avec son modèle),
 * "rappel" (de mémoire), "reprise" (retour dans la partie après une erreur).
 * Renvoie true si le mot vient de passer « maîtrisé ».
 */
export function noter(id, juste, type) {
  const auj = jour(), e = etat(id), s = seance ?? auj;
  e.vu++; e.le = auj;
  if (type === "copie") { sauver(); return false; }
  if (juste) {
    e.ok++;
    if (type === "rappel" && (e.j !== s || modeTest)) { e.b = Math.min(BOITE_MAITRISE, e.b + 1); e.j = s; }
  } else {
    e.err++;
    if (type !== "reprise") { e.b = Math.max(e.b > 0 ? 1 : 0, e.b - 2); e.j = s; }   // une reprise ratée : déjà pénalisé
  }
  const nouveauMaitrise = e.b >= BOITE_MAITRISE && !e.m;
  if (nouveauMaitrise) e.m = true;
  sauver();
  return nouveauMaitrise;
}

/** Stade d'acquisition d'un mot : "jamais", "encours", "connu" ou "maitrise". */
export function stade(id) {
  const e = etats[id];
  return !e || !e.vu ? "jamais" : e.b >= BOITE_MAITRISE ? "maitrise" : e.b >= BOITE_CONNU ? "connu" : "encours";
}

export function bilan(mots, actives) {
  const r = { maitrise: 0, connu: 0, encours: 0, jamais: 0 };
  for (const m of mots) if (actives.includes(m.liste)) r[stade(m.id)]++;
  return r;
}

export function melanger(t) {
  for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; }
  return t;
}
