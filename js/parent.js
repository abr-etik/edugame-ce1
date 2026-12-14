// Espace parent : réglages, suivi, listes de mots, sauvegarde.

import { h, go, registerScreen, topBar, modal, toast, confirmBox } from './ui.js';
import { state, save, exportJSON, importJSON, resetAll, today, dayLabel } from './state.js';
import { frenchVoices, speak, hasSpeech } from './audio.js';
import { LISTES } from './data/listes.js';
import { CHAPTERS } from './calcgen.js';
import { allHunts, HUNT_LABELS } from './srs.js';
import { allLists, listWords } from './words.js';
import { animalById } from './data/animals.js';

export function openParentGate() {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
  const input = h('input', { type: 'number', inputmode: 'numeric', class: 'gate-input' });
  const m = modal(h('div', { class: 'gate' },
    h('h2', {}, 'Espace parent'),
    h('p', {}, `Pour entrer, combien font ${a} × ${b} ?`), input,
    h('button', { class: 'btn', onclick: () => {
      if (+input.value === a * b) { m.close(); go('parent'); }
      else { input.value = ''; toast('Ce n\'est pas ça.'); }
    } }, 'Entrer')));
  setTimeout(() => input.focus(), 100);
}

const section = (title, ...kids) => h('section', { class: 'p-section' }, h('h2', {}, title), ...kids);
const field = (label, control, help) => h('label', { class: 'p-field' }, h('span', {}, label), control, help ? h('small', {}, help) : null);

function select(options, value, onchange) {
  const s = h('select', { onchange: (e) => onchange(e.target.value) }, options.map(([v, l]) => h('option', { value: v }, l)));
  s.value = String(value);
  return s;
}
function toggle(value, onchange) {
  const c = h('input', { type: 'checkbox', onchange: (e) => onchange(e.target.checked) });
  c.checked = !!value;
  return c;
}
const set = (k) => (v) => { state.settings[k] = v; save(true); toast('Réglage enregistré'); };

registerScreen('parent', () => {
  const S = state.settings;
  const lists = allLists();

  // ---- voix
  const voiceBox = h('div');
  const drawVoices = () => {
    voiceBox.innerHTML = '';
    const v = frenchVoices();
    if (!hasSpeech()) voiceBox.append(h('p', { class: 'warn' }, 'Ce navigateur ne sait pas lire à voix haute. Utilisez Chrome sur Android.'));
    else if (!v.length) voiceBox.append(h('div', { class: 'warn' },
      h('p', {}, 'Aucune voix française détectée. Sur Android :'),
      h('ol', {}, h('li', {}, 'Paramètres › Gestion générale (ou Système) › Langue et saisie › Synthèse vocale.'),
        h('li', {}, 'Moteur : « Services vocaux Google ».'),
        h('li', {}, 'Touchez ⚙️ › Installer les données vocales › Français (France) › Télécharger.'),
        h('li', {}, 'Revenez ici et touchez « Tester la voix ».')),
      h('p', {}, 'Une fois téléchargée, la voix fonctionne sans Internet.')));
    else voiceBox.append(field('Voix', select([['', 'Automatique'], ...v.map(x => [x.voiceURI, `${x.name} (${x.lang})${x.localService ? '' : ' – en ligne'}`])], S.voiceURI, set('voiceURI')),
      'Préférez une voix sans la mention « en ligne » : elle marche hors connexion.'));
    const rate = h('input', { type: 'range', min: 0.5, max: 1.2, step: 0.05, value: S.rate, onchange: (e) => set('rate')(+e.target.value) });
    voiceBox.append(field('Vitesse de lecture', rate),
      h('button', { class: 'btn btn-small', onclick: () => { drawVoices(); speak('Bonjour ! Je suis Milo. Écris le mot : beaucoup.'); } }, '🔊 Tester la voix'));
  };
  drawVoices();
  setTimeout(drawVoices, 800);

  // ---- suivi
  const t = today();
  const days = Array.from({ length: 14 }, (_, i) => t - 13 + i);
  const maxMin = Math.max(10, ...days.map(d => Math.round((state.days[d]?.sec || 0) / 60)));
  const chart = h('div', { class: 'p-chart' }, days.map(d => {
    const s = state.days[d], min = Math.round((s?.sec || 0) / 60);
    return h('div', { class: 'p-bar', title: `${dayLabel(d)} : ${min} min, ${s?.items || 0} exercices` },
      h('span', { class: 'p-bar-fill', style: { height: (min / maxMin * 100) + '%' } }), h('small', {}, dayLabel(d).split(' ')[0].slice(0, 2)), h('i', {}, min || ''));
  }));
  const hunts = allHunts().sort((a, b) => b.lapses - a.lapses);
  const hardWords = Object.entries(state.srs).filter(([, e]) => e.s === 'dict' && e.lapses > 0 && !e.d.groupes).sort((a, b) => b[1].lapses - a[1].lapses).slice(0, 15);
  const gold = lists.filter(L => state.dict[L.n]?.gold);
  const calcStars = CHAPTERS.map((ch, c) => `${c}. ${ch.titre} : ${ch.levels.reduce((s, _, l) => s + (state.calc[`c${c}l${l}`] || 0), 0)}/${ch.levels.length * 3} ★`);

  // ---- ajout de liste
  const titleIn = h('input', { type: 'text', placeholder: 'ex. La lettre f' });
  const w1 = h('textarea', { rows: 5, placeholder: 'Un mot par ligne (avec son déterminant)\nun phoque\nla fête' });
  const w2 = h('textarea', { rows: 5, placeholder: 'Mots du niveau •• (facultatif)' });
  const phIn = h('textarea', { rows: 2, placeholder: 'Phrase de dictée. Séparez les morceaux par / \nex. Ce matin, / Tao observe un faucon.' });
  const addList = () => {
    const words = (ta, niv) => ta.value.split('\n').map(x => x.trim()).filter(Boolean).map(brut => ({ brut, niv, ex: '' }));
    const mots = [...words(w1, 1), ...words(w2, 2)];
    if (!titleIn.value.trim() || !mots.length) return toast('Il faut un titre et au moins un mot.');
    const n = 100 + state.customLists.length + 1;
    const dictees = phIn.value.trim() ? [{ groupes: phIn.value.split('/').map(x => x.trim()).filter(Boolean), source: 'parent' }] : [];
    state.customLists.push({ n, titre: titleIn.value.trim(), mots, dictees });
    save(true); toast('Liste ajoutée ✔'); go('parent', {}, { replace: true });
  };

  // ---- phrase pour une liste existante
  const listSel = select(lists.map(L => [L.n, `${L.n}. ${L.titre}`]), S.currentList, () => {});
  const phrase2 = h('textarea', { rows: 2, placeholder: 'Phrase dictée en classe, morceaux séparés par /' });
  const savePhrase = () => {
    const txt = phrase2.value.trim(); if (!txt) return;
    const n = +listSel.value;
    const base = (state.customDictees[n] || LISTES.find(l => l.n === n)?.dictees || []).filter(d => d.source !== 'app');
    state.customDictees[n] = [...base, { groupes: txt.split('/').map(x => x.trim()).filter(Boolean), source: 'parent' }];
    save(true); phrase2.value = ''; toast('Phrase enregistrée ✔ (elle remplace la phrase proposée par l\'appli)');
  };

  // ---- sauvegarde
  const fileIn = h('input', { type: 'file', accept: 'application/json,.json', style: { display: 'none' }, onchange: async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { importJSON(await f.text()); toast('Sauvegarde restaurée ✔'); go('home', {}, { replace: true }); }
    catch (err) { toast(err.message, 4000); }
  } });
  const doExport = () => {
    const blob = new Blob([exportJSON()], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: `grand-voyage-sauvegarde-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(a); a.click(); a.remove();
  };

  const nameIn = h('input', { type: 'text', value: state.profile.name, onchange: (e) => { state.profile.name = e.target.value.trim() || state.profile.name; save(true); toast('Prénom enregistré'); } });

  const el = h('div', { class: 'parent' }, topBar('Espace parent', { onBack: () => go('home') }),
    section('📅 Cette semaine',
      field('Liste Graphémo de la semaine', select(LISTES.map(l => [l.n, `${l.n}. ${l.titre}`]), S.currentList, (v) => set('currentList')(+v)),
        'Les listes jusqu\'à celle-ci sont proposées à l\'enfant ; la liste choisie est mise en avant.'),
      field('Mots à apprendre', select([['both', 'Niveaux • et ••'], ['one', 'Niveau • seulement']], S.wordLevel, set('wordLevel')))),
    section('🔢 Calcul',
      field('Soustraction posée', select([['compensation', 'Par compensation (« j\'ajoute 10 en haut et 1 en bas »)'], ['emprunt', 'Par emprunt (« je casse une dizaine »)']], S.subMethod, set('subMethod')),
        'Choisissez la méthode apprise en classe (regardez son cahier).'),
      field('Chapitres ouverts d\'office', select(CHAPTERS.map((ch, c) => [c, `Jusqu'au chapitre ${c} : ${ch.titre}`]), S.calcUnlocked, (v) => set('calcUnlocked')(+v)),
        'Les chapitres suivants s\'ouvrent quand l\'enfant termine le précédent.')),
    section('🔊 Voix et sons', voiceBox,
      field('Sons', toggle(S.sound, set('sound'))), field('Vibrations', toggle(S.vibrate, set('vibrate'))),
      field('Proposer une pause après (minutes par jour)', select([[10, '10'], [15, '15'], [20, '20'], [30, '30']], S.pauseMin, (v) => set('pauseMin')(+v)))),
    section('📈 Suivi',
      h('p', {}, 'Temps de jeu des 14 derniers jours (minutes) :'), chart,
      h('p', {}, `Animaux découverts : ${state.discovered.length} · Plumes : ${state.plumes} · Expérience : ${state.xp}`),
      h('h3', {}, `Notions « sur la piste » (${hunts.length})`),
      hunts.length ? h('ul', { class: 'p-list' }, hunts.slice(0, 20).map(e => h('li', {},
        e.s === 'calc' ? `Calcul ${e.d.a} ${e.d.op} ${e.d.b} = ${e.d.ans}` : e.d.groupes ? `Phrase : ${e.d.groupes.join(' ')}` : `Mot : ${e.d.brut}`,
        h('small', {}, ` — ${HUNT_LABELS[e.hunt]}, ${e.lapses} erreur(s) au total, ${animalById[e.animal]?.nom || ''}`)))) : h('p', { class: 'soft' }, 'Rien pour le moment.'),
      h('h3', {}, 'Mots à revoir aussi sur papier'),
      hardWords.length ? h('p', {}, hardWords.map(([, e]) => `${e.d.brut} (${e.lapses})`).join(' · ')) : h('p', { class: 'soft' }, 'Aucun mot difficile repéré pour l\'instant.'),
      h('h3', {}, 'Listes connues par cœur (plume d\'or)'),
      h('p', {}, gold.length ? gold.map(L => `${L.n}. ${L.titre}`).join(' · ') : 'Aucune pour l\'instant.'),
      h('h3', {}, 'Étoiles en calcul'), h('ul', { class: 'p-list' }, calcStars.map(s => h('li', {}, s)))),
    section('✏️ Phrase de dictée de la classe',
      h('p', { class: 'soft' }, 'Pour les listes 1 à 4, 8 et 13 à 30, l\'appli propose sa propre phrase. Vous pouvez la remplacer par celle dictée en classe.'),
      field('Liste', listSel), phrase2, h('button', { class: 'btn btn-small', onclick: savePhrase }, 'Enregistrer la phrase')),
    section('➕ Ajouter une liste de mots',
      field('Titre', titleIn), field('Mots niveau •', w1), field('Mots niveau ••', w2), field('Phrase de dictée', phIn),
      h('button', { class: 'btn btn-small', onclick: addList }, 'Ajouter la liste'),
      state.customLists.length ? h('ul', { class: 'p-list' }, state.customLists.map((L, i) => h('li', {}, `${L.titre} (${L.mots.length} mots) `,
        h('button', { class: 'link', onclick: async () => { if (await confirmBox(`Supprimer la liste « ${L.titre} » ?`)) { state.customLists.splice(i, 1); save(true); go('parent', {}, { replace: true }); } } }, 'supprimer')))) : null),
    section('👦 Profil', field('Prénom', nameIn)),
    section('💾 Sauvegarde',
      h('p', { class: 'soft' }, 'Toute la progression est enregistrée sur ce téléphone uniquement. Exportez-la de temps en temps (ou avant de changer de téléphone).'),
      h('div', { class: 'row' }, h('button', { class: 'btn btn-small', onclick: doExport }, '⬇️ Exporter'),
        h('button', { class: 'btn btn-small btn-soft', onclick: () => fileIn.click() }, '⬆️ Importer'), fileIn),
      h('button', { class: 'btn btn-small btn-danger', onclick: async () => {
        if (await confirmBox('Tout effacer ? Toute la progression sera perdue.', 'Oui, tout effacer', 'Annuler') && await confirmBox('Vraiment ? C\'est définitif.', 'Effacer', 'Annuler')) {
          resetAll(); location.reload();
        }
      } }, 'Tout effacer')),
    h('p', { class: 'soft center small' }, 'Listes de mots : Graphémo CE1-CE2 (MDI 2023), thème 1. Polices Andika et Playwrite France Moderne (licence OFL).'));
  return { el };
});
