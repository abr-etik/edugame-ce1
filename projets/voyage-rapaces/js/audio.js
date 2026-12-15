// Voix (synthèse vocale du téléphone) et petits sons générés dans le navigateur.

import { state } from './state.js';

const synth = window.speechSynthesis;
let voices = [];

function loadVoices() {
  if (!synth) return [];
  voices = synth.getVoices().filter(v => /^fr/i.test(v.lang));
  return voices;
}
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); }

export const frenchVoices = () => loadVoices();
export const hasSpeech = () => !!synth;

function pickVoice() {
  const list = loadVoices();
  if (!list.length) return null;
  const wanted = list.find(v => v.voiceURI === state.settings.voiceURI);
  if (wanted) return wanted;
  return list.find(v => v.lang === 'fr-FR' && v.localService) || list.find(v => v.lang === 'fr-FR') || list[0];
}

/** Lit un texte à voix haute. Renvoie une promesse résolue à la fin de la lecture. */
export function speak(text, { rate, interrupt = true } = {}) {
  return new Promise(resolve => {
    if (!synth || !text) return resolve(false);
    if (interrupt) synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'fr-FR';
    const v = pickVoice(); if (v) u.voice = v;
    u.rate = rate || state.settings.rate || 0.85;
    u.pitch = 1.05;
    let doneFlag = false;
    const done = (ok) => { if (!doneFlag) { doneFlag = true; resolve(ok); } };
    u.onend = () => done(true);
    u.onerror = () => done(false);
    // filet de sécurité : certains téléphones n'envoient jamais « onend »
    setTimeout(() => done(true), 1500 + text.length * 110 / (u.rate || 1));
    synth.speak(u);
  });
}
export const stopSpeaking = () => synth && synth.cancel();

/** Lit plusieurs morceaux à la suite, avec une petite pause entre eux. */
export async function speakSeq(parts, opts) {
  for (const p of parts) {
    if (!p) continue;
    await speak(p, { ...opts, interrupt: false });
    await new Promise(r => setTimeout(r, 350));
  }
}

// ---------- Sons ----------
let ctx = null;
function ac() {
  if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur = 0.12, type = 'sine', when = 0, vol = 0.18) {
  if (!state.settings.sound) return;
  const c = ac(); if (!c) return;
  const t = c.currentTime + when, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  tap: () => tone(660, 0.05, 'triangle', 0, 0.08),
  good: () => { tone(784, 0.12); tone(1046, 0.18, 'sine', 0.1); },
  soft: () => { tone(392, 0.16, 'triangle', 0, 0.12); tone(330, 0.2, 'triangle', 0.12, 0.1); },
  star: () => { [880, 1108, 1318].forEach((f, i) => tone(f, 0.16, 'sine', i * 0.11)); },
  fanfare: () => { [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, 0.2, 'triangle', i * 0.13, 0.16)); },
  whoosh: () => { tone(300, 0.25, 'sawtooth', 0, 0.04); tone(600, 0.2, 'sawtooth', 0.05, 0.03); },
  coin: () => { tone(988, 0.07, 'square', 0, 0.06); tone(1318, 0.12, 'square', 0.07, 0.06); },
};
export function buzz(ms = 25) { if (state.settings.vibrate && navigator.vibrate) navigator.vibrate(ms); }
export function unlockAudio() { ac(); }
