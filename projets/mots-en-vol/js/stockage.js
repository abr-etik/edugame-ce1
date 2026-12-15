// Sauvegarde locale. Toutes les clés commencent par « motsenvol- » (README racine).
const PREFIXE = "motsenvol-";

export function lire(cle, defaut) {
  try {
    const v = localStorage.getItem(PREFIXE + cle);
    return v === null ? defaut : JSON.parse(v);
  } catch { return defaut; }
}

export function ecrire(cle, valeur) {
  try { localStorage.setItem(PREFIXE + cle, JSON.stringify(valeur)); } catch { /* stockage plein */ }
}

export function effacer(cle) { localStorage.removeItem(PREFIXE + cle); }

export function toutesLesCles() {
  return Object.keys(localStorage).filter(k => k.startsWith(PREFIXE)).map(k => k.slice(PREFIXE.length));
}

// Numéro du jour local (pour la répétition espacée et la limite quotidienne).
export function jour(d = new Date()) {
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
}
