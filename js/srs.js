// Révision espacée (boîtes de Leitner) et « animaux à retrouver ».
//
// Chaque item (mot, calcul, phrase) a une entrée :
//   box  : boîte 0 à 6 ; intervalle avant la prochaine révision = INTERVALS[box] jours
//   due  : jour de la prochaine révision
//   hunt : 0 = rien à retrouver ; 3, 2, 1 = un animal s'est enfui, il reste 3, 2 ou 1 réussite(s)
//          (un jour différent à chaque fois) pour le retrouver
//   animal : l'animal en fuite associé
//   okDays : jours où l'item a été réussi du premier coup (pour la maîtrise d'une liste)

import { state, today, save } from './state.js';
import { ANIMALS } from './data/animals.js';

export const INTERVALS = [1, 1, 2, 4, 7, 14, 30];
export const HUNT_STEPS = 3;
export const HUNT_LABELS = { 3: 'Traces fraîches', 2: 'Empreintes', 1: 'Plumes trouvées' };

function pickAnimal(id) {
  const pool = state.discovered.length ? state.discovered : ANIMALS.slice(0, 8).map(a => a.id);
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}

export const entry = (id) => state.srs[id];

/**
 * Enregistre le résultat d'un PREMIER essai.
 * mode : 'full' (réussite et échec comptent), 'failOnly' (exercice aidé : seule l'erreur compte),
 *        'none' (découverte : rien n'est enregistré).
 * Renvoie un évènement : { fled: idAnimal } ou { found: idAnimal } ou null.
 */
export function record(id, subject, data, ok, mode = 'full') {
  if (mode === 'none') return null;
  const t = today();
  let e = state.srs[id];
  if (!e) {
    if (ok && (mode === 'failOnly' || subject === 'calc')) return null; // on ne garde que ce qui a posé problème
    e = state.srs[id] = { s: subject, d: data, box: 0, due: t, hunt: 0, animal: null, lastDay: -1, n: 0, lapses: 0, okDays: [] };
  }
  e.d = data; e.n++;
  let event = null;
  if (ok) {
    if (mode === 'failOnly' && e.hunt === 0) return null;
    if (e.lastDay !== t) {
      if (e.hunt > 0 || e.due <= t) {
        e.box = Math.min(e.box + 1, INTERVALS.length - 1);
        e.due = t + INTERVALS[e.box];
      }
      if (e.hunt > 0) {
        e.hunt--;
        if (e.hunt === 0) {
          event = { found: e.animal };
          state.photos[e.animal] = (state.photos[e.animal] || 0) + 1;
        }
      }
    }
    if (mode === 'full' && !e.okDays.includes(t)) { e.okDays.push(t); if (e.okDays.length > 6) e.okDays.shift(); }
  } else {
    e.box = Math.max(0, e.box - 1);
    e.due = t + 1;
    e.lapses++;
    if (e.hunt === 0) { e.hunt = HUNT_STEPS; e.animal = pickAnimal(id); event = { fled: e.animal }; }
    else e.hunt = Math.min(HUNT_STEPS, e.hunt + 1);
  }
  e.lastDay = t;
  save();
  return event;
}

/** Animaux en fuite qu'on peut pister aujourd'hui. */
export function huntsToday() {
  const t = today();
  return Object.entries(state.srs).filter(([, e]) => e.hunt > 0 && e.lastDay !== t).map(([id, e]) => ({ id, ...e }));
}
export function allHunts() {
  return Object.entries(state.srs).filter(([, e]) => e.hunt > 0).map(([id, e]) => ({ id, ...e }));
}
/** Révisions d'entretien : mots déjà sus dont la date de révision est arrivée. */
export function maintenanceToday(max = 4) {
  const t = today();
  return Object.entries(state.srs)
    .filter(([, e]) => e.hunt === 0 && e.s === 'dict' && e.box >= 1 && e.due <= t && e.lastDay !== t)
    .sort((a, b) => a[1].due - b[1].due).slice(0, max).map(([id, e]) => ({ id, ...e }));
}
export const okDaysCount = (id) => (state.srs[id]?.okDays || []).length;
