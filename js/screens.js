// Écrans principaux : accueil (campement), voyage, atlas, campement, menus calcul et dictée, piste du jour.

import { h, go, registerScreen, topBar, milo, modal, stars, longPress, toast, confetti, shuffle } from './ui.js';
import { state, save, rank, weekDays, today } from './state.js';
import { ANIMALS, BIOMES, animalById } from './data/animals.js';
import { animalSVG, miloSVG } from './art.js';
import { speak, sfx, unlockAudio, frenchVoices } from './audio.js';
import { startSession, JUMELLES_MAX } from './session.js';
import { CHAPTERS, makeLevelItems, levelKey, calcItem } from './calcgen.js';
import { availableLists, getList, listWords, wordId } from './words.js';
import { huntsToday, maintenanceToday, allHunts, HUNT_LABELS, okDaysCount } from './srs.js';
import { hasAccent } from './games/dict.js';
import { openParentGate } from './parent.js';

export const DECOR = [
  { id: 'fleurs', emoji: '🌻', nom: 'Des fleurs', prix: 12 },
  { id: 'tente', emoji: '⛺', nom: 'Une tente', prix: 15 },
  { id: 'feu', emoji: '🔥', nom: 'Un feu de camp', prix: 20 },
  { id: 'rondins', emoji: '🪵', nom: 'Des rondins', prix: 25 },
  { id: 'sac', emoji: '🎒', nom: 'Un sac d\'explorateur', prix: 30 },
  { id: 'lanterne', emoji: '🏮', nom: 'Une lanterne', prix: 35 },
  { id: 'longue-vue', emoji: '🔭', nom: 'Une longue-vue', prix: 40 },
  { id: 'fanions', emoji: '🎏', nom: 'Des fanions', prix: 45 },
  { id: 'nichoir', emoji: '🪺', nom: 'Un nichoir', prix: 50 },
  { id: 'boussole', emoji: '🧭', nom: 'Une boussole', prix: 55 },
  { id: 'canoe', emoji: '🛶', nom: 'Un canoë', prix: 70 },
  { id: 'carte', emoji: '🗺️', nom: 'Une carte au trésor', prix: 80 },
  { id: 'cabane', emoji: '🛖', nom: 'Une cabane', prix: 120 },
  { id: 'montgolfiere', emoji: '🎈', nom: 'Une montgolfière', prix: 180 },
  { id: 'arc-en-ciel', emoji: '🌈', nom: 'Un arc-en-ciel', prix: 250 },
];

const currentBiomeIndex = () => {
  const next = ANIMALS[Math.min(state.discovered.length, ANIMALS.length - 1)];
  return BIOMES.findIndex(b => b.id === next.biome);
};

// ---------- Premier lancement ----------
registerScreen('welcome', () => {
  const input = h('input', { class: 'name-input', type: 'text', placeholder: 'Prénom de l\'explorateur', maxlength: 20, autocomplete: 'off' });
  const voices = frenchVoices();
  const el = h('div', { class: 'welcome' },
    h('div', { class: 'welcome-pic', html: miloSVG(ANIMALS) }),
    h('h1', {}, 'Le Grand Voyage des Rapaces'),
    h('p', {}, 'Bonjour ! Je suis Milo, un milan noir. Chaque année, je voyage de la France jusqu\'en Afrique. Tu viens avec moi découvrir les rapaces et les animaux du monde ?'),
    h('label', {}, 'Comment t\'appelles-tu ?'), input,
    h('button', { class: 'btn big', onclick: () => {
      const n = input.value.trim();
      if (!n) { input.focus(); return; }
      unlockAudio();
      state.profile.name = n; state.seenIntro = true; save(true);
      speak(`Bienvenue ${n} ! En route pour le grand voyage !`);
      go('home', {}, { replace: true });
    } }, 'C\'est parti ! 🦅'),
    h('p', { class: 'parent-note' }, voices.length
      ? '👨‍👩‍👦 Pour les parents : une voix française est installée sur ce téléphone.'
      : '👨‍👩‍👦 Pour les parents : aucune voix française n\'est détectée pour l\'instant. Voir l\'espace parent (appui long sur ⚙️ en bas de l\'accueil).'));
  return { el };
});

// ---------- Accueil : le campement ----------
registerScreen('home', () => {
  if (!state.profile.name) { setTimeout(() => go('welcome', {}, { replace: true })); return {}; }
  const r = rank();
  const bi = currentBiomeIndex();
  const biome = BIOMES[bi];
  const nextA = ANIMALS[state.discovered.length];
  const hunts = huntsToday().length;
  const maint = maintenanceToday().length;
  const week = weekDays();
  const doneDays = week.filter(d => d.done).length;
  const owned = DECOR.filter(d => state.owned.includes(d.id));
  const gear = h('button', { class: 'gear', 'aria-label': 'Espace parent (appui long)' }, '⚙️');
  longPress(gear, 1500, openParentGate);
  gear.addEventListener('click', () => toast('Espace parent : garde le doigt appuyé sur ⚙️'));

  const scene = h('div', { class: 'scene', style: { background: `linear-gradient(${biome.ciel} 0 62%, ${biome.sol} 62%)` } },
    h('div', { class: 'scene-biome' }, `${biome.emoji} ${biome.nom}`),
    h('div', { class: 'scene-milo', html: miloSVG(ANIMALS) }),
    nextA ? h('div', { class: 'scene-next' }, h('div', { class: 'silhouette', html: animalSVG(nextA) }), h('span', {}, '?')) : null,
    h('div', { class: 'scene-decor' }, owned.map(d => h('span', {}, d.emoji))));
  const gauge = h('div', { class: 'jumelles' },
    h('span', { class: 'j-icon' }, '🔭'),
    h('div', { class: 'gauge' }, h('div', { class: 'gauge-fill', style: { width: Math.round(state.jumelles / JUMELLES_MAX * 100) + '%' } })),
    h('span', { class: 'j-text' }, nextA ? `encore ${JUMELLES_MAX - state.jumelles} bonnes réponses` : 'Voyage terminé ! 🏆'));

  const tile = (emoji, label, sub, onclick, cls = '', badge = null) => h('button', { class: 'tile-btn ' + cls, onclick: () => { sfx.tap(); unlockAudio(); onclick(); } },
    h('span', { class: 'tile-emoji' }, emoji), h('span', { class: 'tile-label' }, label), sub ? h('span', { class: 'tile-sub' }, sub) : null,
    badge ? h('span', { class: 'badge' }, badge) : null);

  const el = h('div', { class: 'home' },
    h('header', { class: 'home-top' },
      h('div', { class: 'who' }, h('b', {}, state.profile.name), h('small', {}, r.name)),
      h('div', { class: 'plumes' }, '🪶 ', h('b', {}, state.plumes))),
    scene, gauge,
    h('div', { class: 'tiles-grid' },
      tile('🐾', 'La piste du jour', hunts ? `${hunts} ${hunts > 1 ? 'animaux' : 'animal'} à retrouver` : maint ? `${maint} révision${maint > 1 ? 's' : ''}` : 'Rien à pister', () => go('piste'), 'tile-piste' + (hunts || maint ? ' glow' : ''), hunts || null),
      tile('🔢', 'Calcul', 'Le Piqué du faucon', () => go('calc'), 'tile-calc'),
      tile('✏️', 'Dictée', `Liste ${state.settings.currentList}`, () => go('dict'), 'tile-dict'),
      tile('🗺️', 'Le voyage', `Étape ${bi + 1} sur ${BIOMES.length}`, () => go('map'), 'tile-map'),
      tile('📖', 'Mon atlas', `${state.discovered.length} animaux`, () => go('atlas'), 'tile-atlas'),
      tile('🏕️', 'Campement', 'Décorer', () => go('camp'), 'tile-camp')),
    h('div', { class: 'week' }, h('span', {}, 'Ma semaine :'),
      week.map((d, i) => h('span', { class: 'day' + (d.done ? ' done' : '') + (d.isToday ? ' today' : '') }, d.done ? '🪶' : 'LMMJVSD'[i])),
      h('span', { class: 'week-txt' }, doneDays >= 5 ? '🏅 Semaine réussie !' : `${doneDays}/5`)),
    gear);
  setTimeout(() => {
    const t = hunts ? `Bonjour ${state.profile.name} ! ${hunts} ${hunts > 1 ? 'animaux' : 'animal'} t'attend${hunts > 1 ? 'ent' : ''} sur la piste du jour.` : `Bonjour ${state.profile.name} ! Que veux-tu faire aujourd'hui ?`;
    speak(t);
  }, 200);
  return { el };
});

// ---------- Le voyage (carte) ----------
registerScreen('map', () => {
  const bi = currentBiomeIndex();
  const el = h('div', { class: 'map' }, topBar('Le Grand Voyage'),
    h('p', { class: 'center soft' }, 'Chaque bonne réponse remplit tes jumelles. Découvre tous les animaux d\'une étape pour partir vers la suivante !'),
    h('div', { class: 'path' }, BIOMES.map((b, i) => {
      const list = ANIMALS.filter(a => a.biome === b.id);
      const found = list.filter(a => state.discovered.includes(a.id)).length;
      const st = found === list.length ? 'done' : i === bi ? 'current' : i < bi ? 'done' : 'locked';
      return h('button', { class: 'stop ' + st, style: { '--ciel': b.ciel, '--sol': b.sol }, onclick: () => st !== 'locked' ? go('atlas', { biome: b.id }) : toast('Cette étape est encore loin… Continue le voyage !') },
        h('span', { class: 'stop-emoji' }, st === 'locked' ? '🔒' : b.emoji),
        h('span', { class: 'stop-name' }, `${i + 1}. ${b.nom}`),
        h('span', { class: 'stop-count' }, st === 'locked' ? '' : `${found}/${list.length} animaux`),
        i === bi ? h('span', { class: 'stop-milo', html: miloSVG(ANIMALS) }) : null);
    })));
  return { el };
});

// ---------- Atlas ----------
export function animalCard(a) {
  const photos = state.photos[a.id] || 0;
  const m = modal(h('div', { class: 'card-detail' },
    h('div', { class: 'card-pic', html: animalSVG(a) }),
    h('h2', {}, a.nom), h('p', { class: 'taille' }, '📏 ' + a.taille), h('p', { class: 'fait' }, a.fait),
    photos ? h('p', { class: 'soft' }, `📷 Retrouvé ${photos} fois sur la piste`) : null,
    h('button', { class: 'btn', onclick: () => speak(`${a.nom}. ${a.fait}`) }, '🔊 Écouter')));
  speak(`${a.nom}. ${a.fait}`);
  return m;
}

registerScreen('atlas', ({ biome } = {}) => {
  const nextIdx = state.discovered.length;
  const bi = currentBiomeIndex();
  const visibleBiomes = BIOMES.filter((b, i) => i <= bi);
  const sections = visibleBiomes.filter(b => !biome || b.id === biome).map(b => h('section', { class: 'atlas-biome' },
    h('h2', {}, `${b.emoji} ${b.nom}`),
    h('div', { class: 'cards' }, ANIMALS.filter(a => a.biome === b.id).map(a => {
      const has = state.discovered.includes(a.id);
      const isNext = ANIMALS[nextIdx] === a;
      return h('button', { class: 'acard' + (has ? '' : ' locked') + (isNext ? ' next' : ''),
        onclick: () => has ? animalCard(a) : toast(isNext ? 'C\'est le prochain animal ! Remplis tes jumelles 🔭' : 'Pas encore découvert…') },
        h('div', { class: has ? '' : 'silhouette', html: animalSVG(a) }),
        h('span', {}, has ? a.nom : '?'), state.photos[a.id] ? h('i', { class: 'photo-badge' }, '📷' + state.photos[a.id]) : null);
    }))));
  const el = h('div', { class: 'atlas' }, topBar(`Mon atlas (${state.discovered.length}/${ANIMALS.length})`),
    biome ? h('div', { class: 'center' }, h('button', { class: 'btn btn-soft btn-small', onclick: () => go('atlas', {}, { replace: true }) }, 'Voir tout l\'atlas')) : null,
    sections);
  return { el };
});

// ---------- Campement ----------
registerScreen('camp', () => {
  const plumesEl = h('b', {}, state.plumes);
  const scene = h('div', { class: 'camp-scene' });
  const drawScene = () => { scene.innerHTML = ''; DECOR.filter(d => state.owned.includes(d.id)).forEach(d => scene.append(h('span', {}, d.emoji))); if (!state.owned.length) scene.append(h('p', { class: 'soft' }, 'Ton campement est vide. Gagne des plumes pour le décorer !')); };
  drawScene();
  const list = h('div', { class: 'shop' });
  const drawShop = () => {
    list.innerHTML = '';
    DECOR.forEach(d => {
      const owned = state.owned.includes(d.id);
      list.append(h('button', { class: 'shop-item' + (owned ? ' owned' : '') + (!owned && state.plumes < d.prix ? ' poor' : ''),
        onclick: () => {
          if (owned) return;
          if (state.plumes < d.prix) { speak(`Il te faut encore ${d.prix - state.plumes} plumes.`); toast(`Encore ${d.prix - state.plumes} plumes 🪶`); return; }
          state.plumes -= d.prix; state.owned.push(d.id); save(true);
          sfx.coin(); confetti(20); speak(`${d.nom} pour ton campement !`);
          plumesEl.textContent = state.plumes; drawScene(); drawShop();
        } },
        h('span', { class: 'shop-emoji' }, d.emoji), h('span', {}, d.nom), h('span', { class: 'price' }, owned ? '✔' : `🪶 ${d.prix}`)));
    });
  };
  drawShop();
  const el = h('div', { class: 'camp' }, topBar('Mon campement', { right: h('span', { class: 'plumes' }, '🪶 ', plumesEl) }), scene,
    h('p', { class: 'center soft' }, 'Les décorations n\'ont aucun effet sur le jeu : c\'est juste pour faire joli !'), list);
  return { el };
});

// ---------- Calcul ----------
const chapterOpen = (c) => c <= state.settings.calcUnlocked || CHAPTERS[c - 1] && (state.calc[levelKey(c - 1, CHAPTERS[c - 1].levels.length - 1)] || 0) >= 1;
const levelOpen = (c, l) => c <= state.settings.calcUnlocked || l === 0 || (state.calc[levelKey(c, l - 1)] || 0) >= 2;

registerScreen('calc', () => {
  const el = h('div', { class: 'menu' }, topBar('Calcul'),
    milo('Choisis un chapitre. Plus tu as d\'étoiles, plus tu vas loin !', { small: true, say: false }),
    h('div', { class: 'chapters' }, CHAPTERS.map((ch, c) => {
      const open = chapterOpen(c);
      const got = ch.levels.reduce((s, _, l) => s + (state.calc[levelKey(c, l)] || 0), 0);
      return h('button', { class: 'chapter' + (open ? '' : ' locked'), onclick: () => open ? go('calcChapter', { c }) : toast('Termine le chapitre d\'avant pour ouvrir celui-ci !') },
        h('span', { class: 'ch-emoji' }, open ? ch.emoji : '🔒'), h('span', { class: 'ch-title' }, `${c}. ${ch.titre}`),
        h('span', { class: 'ch-stars' }, `★ ${got}/${ch.levels.length * 3}`));
    })));
  return { el };
});

export function playCalcLevel(c, l, { replace = false } = {}) {
  const lv = CHAPTERS[c].levels[l];
  startSession({
    title: lv.title,
    items: makeLevelItems(c, l),
    onFinish: ({ stars: st, early }) => {
      if (early) return {};
      const k = levelKey(c, l);
      if (st > (state.calc[k] || 0)) state.calc[k] = st;
      save();
      return {};
    },
    replay: () => playCalcLevel(c, l),
    next: () => {
      const nl = l + 1 < CHAPTERS[c].levels.length ? [c, l + 1] : c + 1 < CHAPTERS.length ? [c + 1, 0] : null;
      if (nl && levelOpen(...nl) && (nl[0] === c || chapterOpen(nl[0]))) playCalcLevel(...nl);
      else go('calcChapter', { c });
    },
  });
}

registerScreen('calcChapter', ({ c }) => {
  const ch = CHAPTERS[c];
  const el = h('div', { class: 'menu' }, topBar(`${ch.emoji} ${ch.titre}`, { onBack: () => go('calc') }),
    h('div', { class: 'levels' }, ch.levels.map((lv, l) => {
      const open = levelOpen(c, l);
      const st = state.calc[levelKey(c, l)] || 0;
      const icon = lv.game === 'pose' ? '📝' : lv.game === 'nid' ? '🪺' : lv.game === 'mix' ? '🎲' : '🦅';
      return h('button', { class: 'level' + (open ? '' : ' locked'), onclick: () => open ? playCalcLevel(c, l) : toast('Gagne 2 étoiles au niveau d\'avant !') },
        h('span', { class: 'lv-num' }, open ? icon : '🔒'), h('span', { class: 'lv-title' }, lv.title), stars(st));
    })));
  return { el };
});

// ---------- Dictée ----------
const STEPS = [
  { n: 1, titre: 'Découverte', emoji: '👀', desc: 'Regarder, écouter, recopier' },
  { n: 2, titre: 'Lettres et accents', emoji: '🧩', desc: 'Trouver la lettre qui manque' },
  { n: 3, titre: 'Dictée aidée', emoji: '🔡', desc: 'Écrire avec les lettres proposées' },
  { n: 4, titre: 'Dictée', emoji: '✏️', desc: 'Écrire avec tout le clavier' },
  { n: 5, titre: 'Phrase du jour', emoji: '📜', desc: 'La dictée de phrase' },
];
const dictInfo = (n) => state.dict[n] || (state.dict[n] = { steps: {}, gold: false });
export const listMastered = (list) => listWords(list).every(w => okDaysCount(w.id) >= 2);

registerScreen('dict', () => {
  const lists = availableLists().sort((a, b) => (b.n === state.settings.currentList) - (a.n === state.settings.currentList) || b.n - a.n);
  const el = h('div', { class: 'menu' }, topBar('Dictée'),
    milo('La liste de la semaine est en premier. Les plumes d\'or montrent les listes que tu connais par cœur !', { small: true, say: false }),
    h('div', { class: 'lists' }, lists.map(L => {
      const info = dictInfo(L.n);
      const nSteps = Object.keys(info.steps).length;
      const isCur = L.n === state.settings.currentList;
      return h('button', { class: 'list-card' + (isCur ? ' current' : ''), onclick: () => go('dictList', { n: L.n }) },
        h('span', { class: 'list-num' }, L.custom ? '★' : L.n),
        h('span', { class: 'list-title' }, L.titre, isCur ? h('small', {}, 'Liste de la semaine') : null),
        h('span', { class: 'list-prog' }, info.gold ? '🪶✨' : `${nSteps}/5`));
    })));
  return { el };
});

function wordItem(m, list, game, extra = {}) {
  return { id: wordId(m.brut), subject: 'dict', game, data: { brut: m.brut, ex: m.ex, niv: m.niv, list, ...extra.data }, rec: extra.rec || 'full', noRequeue: extra.noRequeue };
}

export function playDictStep(n, step) {
  const L = getList(n);
  const raw = L.mots.filter(m => state.settings.wordLevel === 'both' || m.niv === 1);
  let items = [];
  if (step === 1) items = raw.map(m => wordItem(m, n, 'decouverte', { rec: 'none', noRequeue: true }));
  if (step === 2) {
    items = shuffle(raw).map(m => wordItem(m, n, 'manquante', { rec: 'failOnly' }));
    const acc = shuffle(raw.filter(m => hasAccent(m))).slice(0, 4).map(m => ({ ...wordItem(m, n, 'accent', { rec: 'failOnly' }), id: wordId(m.brut) + ':acc' }));
    items = shuffle([...items, ...acc]);
  }
  if (step === 3) items = shuffle(raw).map(m => wordItem(m, n, 'mot', { rec: 'failOnly', data: { kb: 'reduced' } }));
  if (step === 4) items = shuffle(raw).map(m => wordItem(m, n, 'mot', { data: { kb: 'full' } }));
  if (step === 5) {
    const ph = (L.dictees || []).map((d, k) => ({ id: `p:${n}:${k}`, subject: 'dict', game: 'phrase', data: { groupes: d.groupes, list: n }, noRequeue: true }));
    const weak = [...raw].sort((a, b) => (state.srs[wordId(a.brut)]?.box || 0) - (state.srs[wordId(b.brut)]?.box || 0)).slice(0, 3);
    items = [...weak.map(m => wordItem(m, n, 'mot', { data: { kb: 'full' } })), ...ph];
  }
  const st = STEPS[step - 1];
  startSession({
    title: `${L.titre} · ${st.titre}`, items,
    onFinish: ({ stars: s, early }) => {
      if (early) return {};
      const info = dictInfo(n);
      if (s > (info.steps[step] || 0)) info.steps[step] = s;
      let bonus = 0, msg = '';
      if (!info.gold && listMastered(L)) { info.gold = true; bonus = 20; msg = '🪶✨ Plume d\'or : tu connais toute cette liste par cœur ! +20 plumes'; }
      save();
      return { bonus, msg };
    },
    replay: () => playDictStep(n, step),
    next: () => step < 5 ? playDictStep(n, step + 1) : go('dictList', { n }),
  });
}

registerScreen('dictList', ({ n }) => {
  const L = getList(n);
  if (!L) { setTimeout(() => go('dict', {}, { replace: true })); return {}; }
  const info = dictInfo(n);
  const words = listWords(L);
  const el = h('div', { class: 'menu' }, topBar(`${L.custom ? '' : L.n + '. '}${L.titre}`, { onBack: () => go('dict') }),
    h('div', { class: 'word-preview' }, words.map(w => h('span', { class: 'wp' + (okDaysCount(w.id) >= 2 ? ' known' : '') }, w.prefix + w.target))),
    info.gold ? h('p', { class: 'center gold' }, '🪶✨ Plume d\'or : liste connue par cœur !') : h('p', { class: 'center soft' }, 'Pour la plume d\'or : écrire chaque mot juste, sans aide, deux jours différents.'),
    h('div', { class: 'steps' }, STEPS.map(s => {
      const open = s.n === 1 || info.steps[s.n - 1] || info.steps[s.n] || L.n < state.settings.currentList;
      const disabled = s.n === 5 && !(L.dictees || []).length;
      return h('button', { class: 'step' + (open && !disabled ? '' : ' locked'), onclick: () => (open && !disabled) ? playDictStep(n, s.n) : toast(disabled ? 'Pas encore de phrase pour cette liste.' : 'Termine l\'étape d\'avant !') },
        h('span', { class: 'step-emoji' }, open ? s.emoji : '🔒'), h('span', { class: 'step-title' }, s.titre, h('small', {}, s.desc)), stars(info.steps[s.n] || 0));
    })));
  return { el };
});

// ---------- La piste du jour ----------
registerScreen('piste', () => {
  const hunts = huntsToday();
  const maint = maintenanceToday();
  const all = allHunts();
  const t = today();
  const cards = all.map(e => {
    const a = animalById[e.animal];
    const what = e.s === 'calc' ? `${e.d.a} ${e.d.op} ${e.d.b}` : e.d.groupes ? 'une phrase' : (e.d.brut || '').replace(/\s*\(.*\)/, '');
    return h('div', { class: 'hunt' + (e.lastDay === t ? ' rested' : '') },
      h('div', { class: 'silhouette-soft', html: a ? animalSVG(a) : '' }),
      h('div', {}, h('b', {}, a ? a.nom : 'Animal'), h('small', {}, `${HUNT_LABELS[e.hunt]} · ${what}`),
        h('span', { class: 'hunt-steps' }, [3, 2, 1].map(k => h('i', { class: e.hunt < k ? 'on' : (e.hunt === k ? 'cur' : '') }, '🐾')))));
  });
  const start = () => {
    const items = [...hunts, ...maint].slice(0, 15).map(e => {
      if (e.s === 'calc') return { ...calcItem(e.d, e.d.game || 'mental', e.d.guide || 'semi'), id: e.id };
      if (e.d.groupes) return { id: e.id, subject: 'dict', game: 'phrase', data: e.d, noRequeue: true };
      return { id: e.id, subject: 'dict', game: e.id.endsWith(':acc') ? 'accent' : 'mot', data: { ...e.d, kb: 'full' } };
    });
    startSession({ title: 'La piste du jour', items: shuffle(items), scored: false, next: null, replay: null });
  };
  const el = h('div', { class: 'menu piste' }, topBar('La piste du jour'),
    milo(hunts.length ? `${hunts.length} ${hunts.length > 1 ? 'animaux se sont enfuis' : 'animal s\'est enfui'}. Réussis ces exercices un jour après l'autre pour les retrouver !` : maint.length ? 'Aucun animal en fuite ! Faisons quelques révisions pour ne pas oublier.' : 'Aucune trace aujourd\'hui. Bravo, explorateur !', { small: true }),
    (hunts.length || maint.length) ? h('div', { class: 'center' }, h('button', { class: 'btn big', onclick: start }, `🐾 Suivre la piste (${Math.min(15, hunts.length + maint.length)})`)) : null,
    all.length ? h('h2', {}, 'Les animaux à retrouver') : null,
    h('div', { class: 'hunts' }, cards),
    all.some(e => e.lastDay === t) ? h('p', { class: 'soft center' }, 'Les animaux en gris se reposent : retrouve-les demain !') : null);
  return { el };
});
