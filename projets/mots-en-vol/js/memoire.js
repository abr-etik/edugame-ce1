// Mémoire des mots : répétition espacée simple, par boîtes (02-pedagogie-cognitive §2).
// Boîte 0 = jamais réussi de mémoire. Chaque réussite (une fois par jour au plus)
// fait monter d'une boîte ; une erreur fait descendre de 2 boîtes, sans retour à zéro.
import { lire, ecrire, jour } from "./stockage.js";

export const INTERVALLES = [0, 1, 2, 4, 7, 14, 30];   // jours d'attente par boîte
export const BOITE_CONNU = 2;
export const BOITE_MAITRISE = 4;
const MAX_NOUVEAUX = 6;   // mots nouveaux de la liste en cours, par partie
const MAX_ANCIENS = 4;    // mots jamais vus des listes déjà étudiées en classe, par partie

let etats = lire("mots", {});

export function etat(id) {
  return etats[id] || (etats[id] = { b: 0, du: 0, vu: 0, ok: 0, err: 0, j: -1, m: false });
}
export function sauver() { ecrire("mots", etats); }
export function tousLesEtats() { return etats; }
export function remplacerEtats(e) { etats = e || {}; sauver(); }

// Mode test (espace parent) : plus de limite « un cran par jour », plus d'exigence de rapidité.
let modeTest = false;
export function activerModeTest(v) { modeTest = !!v; }

export function estVu(id) { return !!etats[id] && etats[id].vu > 0; }

/**
 * Prépare l'ordre des mots d'une partie.
 * Ordre (04-analyse-mathisse §3) : mots dus aujourd'hui (les plus fragiles d'abord),
 * nouveaux mots de la liste en cours (montrés avec leur réponse), mots jamais vus des
 * listes déjà étudiées, puis les moins solides.
 * listes = { actives: [numéros des listes cochées par le parent], enCours: la plus récente }.
 */
export function preparerFile(mots, { actives, enCours: listeEnCours }) {
  const auj = jour();
  const actifs = mots.filter(m => actives.includes(m.liste));
  const dus = [], nouveaux = [], anciens = [], autres = [];
  for (const m of actifs) {
    const e = etats[m.id];
    if (!e || e.vu === 0) (m.liste === listeEnCours ? nouveaux : anciens).push(m);
    else if (e.du <= auj) dus.push(m);
    else autres.push(m);
  }
  const fragilite = m => { const e = etat(m.id); return e.b * 10 - e.err + (m.liste === listeEnCours ? -5 : 0); };
  dus.sort((a, b) => fragilite(a) - fragilite(b));
  autres.sort((a, b) => (etat(a.id).du - etat(b.id).du) || (fragilite(a) - fragilite(b)));
  melanger(anciens);
  nouveaux.sort((a, b) => a.niveau - b.niveau);

  // Échauffement : 2 mots déjà connus en premier, s'il y en a.
  const connus = [...dus, ...autres].filter(m => etat(m.id).b >= BOITE_CONNU);
  const file = connus.slice(0, 2);
  const deja = new Set(file.map(m => m.id));
  const reste = [...dus, ...autres].filter(m => !deja.has(m.id));

  // Mélange : à peu près 1 nouveau pour 3 connus.
  const nv = nouveaux.slice(0, MAX_NOUVEAUX).map(m => ({ ...m, nouveau: true }));
  const an = anciens.slice(0, MAX_ANCIENS);
  let i = 0;
  while (nv.length || an.length || i < reste.length) {
    for (let k = 0; k < 2 && i < reste.length; k++) file.push(reste[i++]);
    if (nv.length) file.push(nv.shift());
    if (an.length) file.push(an.shift());
    if (!nv.length && !an.length) while (i < reste.length) file.push(reste[i++]);
  }
  return file;
}

/**
 * Enregistre une réponse.
 * type : "copie" (mot nouveau recopié avec son modèle), "rappel" (de mémoire),
 *        "reprise" (retour du mot dans la même partie après une erreur).
 * Renvoie true si le mot vient de passer « maîtrisé ».
 */
export function noter(id, juste, type, rapide) {
  const auj = jour();
  const e = etat(id);
  e.vu++;
  if (type === "copie") { e.du = auj; return false; }
  if (type === "reprise" && !juste) { e.err++; sauver(); return false; }   // déjà pénalisé aujourd'hui
  const avant = e.b;
  if (juste) {
    e.ok++;
    if (type === "rappel" && (e.j !== auj || modeTest)) {
      // Juste et rapide : on monte. Juste mais lent : on monte seulement tant que le mot
      // n'est pas encore « connu » (une réponse lente signale un mot fragile, 02 §2.2).
      if (rapide || modeTest || e.b < BOITE_CONNU) e.b = Math.min(INTERVALLES.length - 1, e.b + 1);
      e.j = auj;
    }
    e.du = auj + INTERVALLES[e.b];
  } else {
    e.err++;
    e.b = Math.max(avant > 0 ? 1 : 0, e.b - 2);
    e.du = auj + 1;   // revu dès demain
    e.j = auj;
  }
  const maitrise = e.b >= BOITE_MAITRISE && !e.m;
  if (maitrise) e.m = true;
  sauver();
  return maitrise;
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
