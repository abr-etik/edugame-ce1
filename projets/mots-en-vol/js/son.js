// Sons du jeu : tous synthétisés ici (aucun fichier de son extérieur), sauf la voix.
// La musique est douce, plus basse que les effets, et baisse quand un effet joue (03 §11).
import { lire, ecrire } from "./stockage.js";

let ctx = null, maitre = null, busEffets = null, busMusique = null, busVoix = null;
let actif = lire("son", true);
let musiqueEnCours = null;
const voixCache = new Map();

function init() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  maitre = ctx.createGain(); maitre.gain.value = actif ? 1 : 0; maitre.connect(ctx.destination);
  const comp = ctx.createDynamicsCompressor(); comp.connect(maitre);
  busEffets = ctx.createGain(); busEffets.gain.value = .55; busEffets.connect(comp);
  busMusique = ctx.createGain(); busMusique.gain.value = .16; busMusique.connect(comp);
  busVoix = ctx.createGain(); busVoix.gain.value = 1; busVoix.connect(comp);
  return ctx;
}

export function deverrouiller() {
  init();
  if (ctx && ctx.state === "suspended") ctx.resume();
}

export function sonActif() { return actif; }
export function basculerSon() {
  actif = !actif; ecrire("son", actif);
  if (maitre) maitre.gain.setTargetAtTime(actif ? 1 : 0, ctx.currentTime, .05);
  return actif;
}

function baisserMusique(duree = .6) {
  if (!busMusique) return;
  const t = ctx.currentTime;
  busMusique.gain.cancelScheduledValues(t);
  busMusique.gain.setTargetAtTime(.06, t, .03);
  busMusique.gain.setTargetAtTime(.16, t + duree, .3);
}

function note(freq, t, { duree = .4, type = "sine", vol = .3, attaque = .005, bus = busEffets, fm = 0, fmRatio = 2 } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  if (fm) {
    const m = ctx.createOscillator(), mg = ctx.createGain();
    m.frequency.value = freq * fmRatio; mg.gain.setValueAtTime(freq * fm, t); mg.gain.exponentialRampToValueAtTime(1, t + duree);
    m.connect(mg); mg.connect(o.frequency); m.start(t); m.stop(t + duree + .05);
  }
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + attaque);
  g.gain.exponentialRampToValueAtTime(.0001, t + duree);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + duree + .05);
}

function bruit(t, { duree = .12, freq = 1800, q = 1.2, vol = .25 } = {}) {
  const n = Math.floor(ctx.sampleRate * duree), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = buf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(busEffets); s.start(t);
}

const varie = (f, pct = .06) => f * (1 + (Math.random() * 2 - 1) * pct);
// Gamme pentatonique (ré majeur) : la réussite monte d'une note à chaque combo.
const GAMME = [587.3, 659.3, 740, 880, 987.8, 1174.7, 1318.5, 1480, 1760, 1975.5];

export function touche() {
  if (!init()) return;
  const t = ctx.currentTime;
  note(varie(520, .08), t, { duree: .09, type: "triangle", vol: .22 });
  note(varie(1040, .08), t, { duree: .05, vol: .08 });
}

export function eclat(combo = 0) {
  if (!init()) return;
  const t = ctx.currentTime; baisserMusique();
  bruit(t, { duree: .09, freq: varie(2400), q: .8, vol: .35 });
  const f = GAMME[Math.min(combo, GAMME.length - 1)];
  note(f, t + .02, { duree: .55, vol: .26, fm: 1.6, fmRatio: 3.5 });
  note(f * 1.5, t + .09, { duree: .45, vol: .14, fm: .8, fmRatio: 3.5 });
}

export function oeufArrive() {
  if (!init()) return;
  const t = ctx.currentTime;
  note(varie(1760, .05), t, { duree: .18, vol: .12, fm: .5, fmRatio: 5 });
}

export function erreur() {
  if (!init()) return;
  const t = ctx.currentTime; baisserMusique();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = "sine"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(150, t + .25);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.28, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .35);
  o.connect(g); g.connect(busEffets); o.start(t); o.stop(t + .4);
}

export function echappe() {
  if (!init()) return;
  const t = ctx.currentTime;
  note(660, t, { duree: .25, vol: .1, type: "triangle" });
  note(494, t + .12, { duree: .35, vol: .1, type: "triangle" });
}

export function fanfare() {
  if (!init()) return;
  const t = ctx.currentTime; baisserMusique(1.6);
  [587.3, 740, 880, 1174.7].forEach((f, i) => note(f, t + i * .11, { duree: .7, vol: .22, fm: 1.2, fmRatio: 3.5 }));
  note(1174.7 * 1.5, t + .5, { duree: 1, vol: .12, fm: .6, fmRatio: 3.5 });
}

export function craquement() {
  if (!init()) return;
  const t = ctx.currentTime;
  [0, .25, .45, .62].forEach(d => bruit(t + d, { duree: .05, freq: varie(3200, .2), q: 2, vol: .3 }));
}

// --- Voix : fichiers générés à l'avance (tools/generer_voix.py) ---
export async function prechargerVoix(ids) {
  if (!init()) return;
  await Promise.all(ids.filter(id => !voixCache.has(id)).map(async id => {
    try {
      const r = await fetch(`audio/voix/${id}.mp3`);
      const buf = await ctx.decodeAudioData(await r.arrayBuffer());
      voixCache.set(id, buf);
    } catch { /* fichier absent : pas de voix pour ce mot */ }
  }));
}

let voixSource = null;
export async function dire(id, surFin) {
  if (!init()) return;
  if (!voixCache.has(id)) await prechargerVoix([id]);
  const buf = voixCache.get(id);
  if (!buf) { surFin && surFin(); return; }
  if (voixSource) try { voixSource.stop(); } catch { }
  const s = ctx.createBufferSource(); s.buffer = buf; s.connect(busVoix);
  baisserMusique(buf.duration + .3);
  s.onended = () => { if (voixSource === s) voixSource = null; surFin && surFin(); };
  s.start(); voixSource = s;
}

// --- Musique d'ambiance : nappes lentes et notes de kalimba ---
export function musique(on) {
  if (!init()) return;
  if (!on) { if (musiqueEnCours) { clearInterval(musiqueEnCours.minuteur); musiqueEnCours = null; } return; }
  if (musiqueEnCours) return;
  const ACCORDS = [[146.8, 220, 277.2, 370], [123.5, 185, 246.9, 293.7], [98, 196, 246.9, 370], [110, 220, 277.2, 329.6]];
  const PENTA = [587.3, 659.3, 740, 880, 987.8, 1174.7];
  let pas = 0;
  const jouer = () => {
    if (!actif) return;
    const t = ctx.currentTime + .05;
    if (pas % 8 === 0) {
      ACCORDS[(pas / 8) % 4].forEach(f => note(f, t, { duree: 7.5, vol: .1, attaque: 2.2, bus: busMusique, type: "sine" }));
    }
    if (Math.random() < .45) note(PENTA[Math.floor(Math.random() * PENTA.length)], t, { duree: 1.2, vol: .12, bus: busMusique, fm: .7, fmRatio: 3 });
    pas++;
  };
  jouer();
  musiqueEnCours = { minuteur: setInterval(jouer, 900) };
}
