// État du jeu, sauvegardé uniquement sur le téléphone (localStorage).

const KEY = 'voyage-rapaces-v1';

export const today = () => {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
};
export const dayToDate = (day) => new Date(day * 864e5);
export const dayLabel = (day) => dayToDate(day).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'numeric', timeZone: 'UTC' });

function defaults() {
  return {
    v: 1,
    profile: { name: '', createdDay: today() },
    settings: {
      subMethod: 'compensation',   // ou 'emprunt'
      calcUnlocked: 6,             // chapitres de calcul ouverts d'office (0 à 6 : son niveau actuel)
      currentList: 12,             // liste Graphémo de la semaine
      wordLevel: 'both',           // 'both' (• et ••) ou 'one' (• seulement)
      voiceURI: '',
      rate: 0.85,
      sound: true,
      vibrate: true,
      pauseMin: 15,
    },
    xp: 0, plumes: 0, jumelles: 0,
    discovered: [],       // ids d'animaux, dans l'ordre de découverte
    photos: {},           // id animal -> nombre d'animaux retrouvés
    owned: [],            // décors achetés
    srs: {},              // révision espacée (voir srs.js)
    calc: {},             // 'c3l2' -> étoiles
    dict: {},             // n° de liste -> { steps: {1: étoiles…}, gold: bool }
    days: {},             // jour -> { sec, items, ok }
    customLists: [],      // listes ajoutées par le parent
    customDictees: {},    // n° de liste -> [{ groupes: [...] }]
    seenIntro: false,
  };
}

function merge(base, saved) {
  for (const k of Object.keys(saved)) {
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && saved[k] && typeof saved[k] === 'object' && !Array.isArray(saved[k])) {
      base[k] = merge(base[k], saved[k]);
    } else base[k] = saved[k];
  }
  return base;
}

export let state = defaults();

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = merge(defaults(), JSON.parse(raw));
  } catch (e) { console.warn('Sauvegarde illisible', e); }
  return state;
}

let timer = null;
export function save(now = false) {
  clearTimeout(timer);
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn(e); } };
  if (now) write(); else timer = setTimeout(write, 200);
}

export function exportJSON() { return JSON.stringify(state, null, 1); }
export function importJSON(text) {
  const data = JSON.parse(text);
  if (!data || data.v !== 1 || !data.profile) throw new Error('Ce fichier n\'est pas une sauvegarde du Grand Voyage.');
  state = merge(defaults(), data); save(true);
}
export function resetAll() { state = defaults(); save(true); }

export function dayStats(d = today()) {
  return state.days[d] || (state.days[d] = { sec: 0, items: 0, ok: 0 });
}

// Rangs d'explorateur
export const RANKS = [
  [0, 'Apprenti explorateur'], [50, 'Pisteur'], [150, 'Observateur'], [300, 'Naturaliste'],
  [500, 'Explorateur'], [800, 'Grand explorateur'], [1200, 'Aventurier légendaire'], [1800, 'Maître des rapaces'],
];
export function rank(xp = state.xp) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++;
  const next = RANKS[i + 1];
  return { index: i, name: RANKS[i][1], next: next ? next[0] : null, prev: RANKS[i][0] };
}

// Jours pratiqués cette semaine (lundi -> dimanche)
export function weekDays() {
  const t = today();
  const dow = (dayToDate(t).getUTCDay() + 6) % 7; // 0 = lundi
  const monday = t - dow;
  return Array.from({ length: 7 }, (_, i) => {
    const d = monday + i, s = state.days[d];
    return { day: d, done: !!(s && s.items >= 5), isToday: d === t, future: d > t };
  });
}
