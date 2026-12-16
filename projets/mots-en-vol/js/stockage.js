// Sauvegarde locale. Toutes les clés commencent par « motsenvol- » (README racine).
// Plusieurs profils (joueurs) : chaque profil a ses propres clés « motsenvol-<id>-<clé> ».
// Clés communes à tous : la liste des profils, le profil actif, le son.
const PREFIXE = "motsenvol-";
const GLOBALES = ["profils", "actif", "son"];
const PAR_PROFIL = ["profil", "mots", "journal", "partie"];

function lireBrut(k, defaut) {
  try { const v = localStorage.getItem(k); return v === null ? defaut : JSON.parse(v); } catch { return defaut; }
}
function ecrireBrut(k, v) {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage plein */ }
}

// Migration : avant les profils, la progression était rangée sans identifiant de profil.
let profils = lireBrut(PREFIXE + "profils", null);
if (!profils) {
  profils = [];
  if (PAR_PROFIL.some(c => localStorage.getItem(PREFIXE + c) !== null)) {
    const ancien = lireBrut(PREFIXE + "profil", {}) || {};
    profils.push({ id: "p1", nom: (ancien.prenom || "").trim() || "Joueur 1" });
    for (const c of PAR_PROFIL) {
      const v = localStorage.getItem(PREFIXE + c);
      if (v !== null) { localStorage.setItem(`${PREFIXE}p1-${c}`, v); localStorage.removeItem(PREFIXE + c); }
    }
    ecrireBrut(PREFIXE + "actif", "p1");
  }
  ecrireBrut(PREFIXE + "profils", profils);
}
let actif = lireBrut(PREFIXE + "actif", null);
if (!profils.some(p => p.id === actif)) actif = null;

const cleDe = (id, cle) => `${PREFIXE}${id}-${cle}`;
const cle = c => GLOBALES.includes(c) ? PREFIXE + c : actif ? cleDe(actif, c) : null;

export function lire(c, defaut) { const k = cle(c); return k ? lireBrut(k, defaut) : defaut; }
export function ecrire(c, valeur) { const k = cle(c); if (k) ecrireBrut(k, valeur); }
export function effacer(c) { const k = cle(c); if (k) localStorage.removeItem(k); }

/** Clés du profil actif (sauvegarde, restauration, remise à zéro). */
export function toutesLesCles() {
  if (!actif) return [];
  const p = `${PREFIXE}${actif}-`;
  return Object.keys(localStorage).filter(k => k.startsWith(p)).map(k => k.slice(p.length));
}

// --- Profils ---
export const listeProfils = () => profils.map(p => ({ ...p }));
export const profilActif = () => profils.find(p => p.id === actif) || null;
export const lireDe = (id, c, defaut) => lireBrut(cleDe(id, c), defaut);
const sauverProfils = () => ecrireBrut(PREFIXE + "profils", profils);

// Le choix du joueur vaut pour la session (onglet ou appli ouverte) : à chaque ouverture, on redemande.
const SESSION = PREFIXE + "joueur";
export const joueurChoisi = () => !!actif && sessionStorage.getItem(SESSION) === actif;
export function oublierJoueur() { sessionStorage.removeItem(SESSION); }
export function choisirProfil(id) {
  ecrireBrut(PREFIXE + "actif", id);
  sessionStorage.setItem(SESSION, id);
  location.reload();
}
export function creerProfil(nom) {
  const id = "p" + Date.now().toString(36);
  profils.push({ id, nom: nom.trim().slice(0, 20) });
  sauverProfils();
  return id;
}
export function renommerProfil(nom) {
  const p = profilActif(); if (!p || !nom.trim()) return;
  p.nom = nom.trim().slice(0, 20); sauverProfils();
}
export function supprimerProfilActif() {
  for (const c of toutesLesCles()) localStorage.removeItem(cleDe(actif, c));
  profils = profils.filter(p => p.id !== actif); sauverProfils();
  localStorage.removeItem(PREFIXE + "actif"); oublierJoueur();
  location.reload();
}
/**
 * Remplace la progression du profil actif par celle d'un autre profil.
 * Sont gardés : le prénom, le mode test et le jeu forcé du profil actif. La partie en cours n'est pas copiée.
 */
export function copierProgression(source) {
  const garde = lire("profil", {}) || {};
  for (const c of toutesLesCles()) localStorage.removeItem(cleDe(actif, c));
  const p = `${PREFIXE}${source}-`;
  for (const k of Object.keys(localStorage).filter(k => k.startsWith(p))) {
    const c = k.slice(p.length);
    if (c !== "partie") localStorage.setItem(cleDe(actif, c), localStorage.getItem(k));
  }
  const copie = lire("profil", null);
  if (copie) ecrire("profil", { ...copie, prenom: profilActif().nom, test: garde.test, mode: garde.mode || "auto" });
  location.reload();
}

// Numéro du jour local (pour la répétition espacée et la limite quotidienne).
export function jour(d = new Date()) {
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
}
