// Dessins vectoriels : œuf, plume, nid vu du dessus, silhouettes de secours, icônes.

const P_FAUCON = "M30 14C33 6 47 5 52 13C56 20 56 28 54 34C62 48 66 70 64 92L70 132L62 134L56 108C50 112 40 112 36 104C28 90 26 60 32 40C30 36 28 32 28 28L22 27C23 23 25 21 28 21Z";
const P_HIBOU = "M20 30L14 4L31 21C37 19 43 19 49 21L66 4L60 30C71 50 71 90 56 108C48 114 32 114 24 108C9 90 9 50 20 30Z";
const P_CHOUETTE = "M18 34C16 14 28 6 40 6C52 6 64 14 62 34C71 52 70 90 56 108C48 114 32 114 24 108C10 90 9 52 18 34Z";
const P_PLANEUR = "M120 18C126 18 128 26 128 30L150 32C180 28 205 22 222 18L236 22L226 26L238 30L226 32L234 37L222 38L228 43L214 42C190 44 160 48 136 50L134 56L141 70L120 75L99 70L106 56L104 50C80 48 50 44 26 42L12 43L18 38L6 37L14 32L2 30L14 26L4 22L18 18C35 22 60 28 90 32L112 30C112 26 114 18 120 18Z";
// Milan : longues ailes coudées, queue fourchue.
const P_MILAN = "M120 22C125 22 127 28 127 31L148 30C170 22 196 16 222 20L234 25L224 28L232 33L220 34C200 38 166 44 136 48L136 66L146 84L131 78L120 82L109 78L94 84L104 66L104 48C74 44 40 38 20 34L8 33L16 28L6 25L18 20C44 16 70 22 92 30L113 31C113 28 115 22 120 22Z";

export function oeufSVG(id = "o") {
  return `<svg viewBox="0 0 40 50" aria-hidden="true"><defs><radialGradient id="${id}g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6e8"/><stop offset=".55" stop-color="#d9b48f"/><stop offset="1" stop-color="#9c6b45"/></radialGradient></defs>
<path d="M20 2C31 2 38 22 38 32C38 43 30 48 20 48C10 48 2 43 2 32C2 22 9 2 20 2Z" fill="url(#${id}g)"/>
<g fill="#8a4b2a" opacity=".75"><ellipse cx="14" cy="20" rx="3" ry="2"/><ellipse cx="25" cy="15" rx="2" ry="1.5"/><ellipse cx="27" cy="30" rx="3.5" ry="2.5"/><ellipse cx="12" cy="34" rx="2" ry="1.5"/><ellipse cx="20" cy="40" rx="2.5" ry="1.6"/><ellipse cx="19" cy="25" rx="1.3" ry="1"/></g></svg>`;
}

export function silhouette(forme, couleur = "#2a1824") {
  switch (forme) {
    case "faucon": return `<svg viewBox="0 0 100 140"><g fill="${couleur}" stroke="${couleur}"><path d="${P_FAUCON}"/><path d="M40 108l-3 10h-5M48 109l1 10h-5" stroke-width="3" fill="none"/></g></svg>`;
    case "hibou": return `<svg viewBox="0 0 80 116"><path d="${P_HIBOU}" fill="${couleur}"/></svg>`;
    case "chouette": return `<svg viewBox="0 0 80 116"><path d="${P_CHOUETTE}" fill="${couleur}"/></svg>`;
    case "milan": return `<svg viewBox="0 0 240 90"><path d="${P_MILAN}" fill="${couleur}"/></svg>`;
    default: return `<svg viewBox="0 0 240 80"><path d="${P_PLANEUR}" fill="${couleur}"/></svg>`;
  }
}

export function iconeSon(on) {
  return on
    ? `<svg width="28" height="28" viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
    : `<svg width="28" height="28" viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
}
export const ICONE_HP = `<svg width="34" height="34" viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="#3a1d2c"/><path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" stroke="#3a1d2c" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
export const ICONE_ENGRENAGE = `<svg width="26" height="26" viewBox="0 0 24 24"><g fill="currentColor"><rect x="10" y="1.5" width="4" height="5" rx="1" transform="rotate(0 12 12)"/><rect x="10" y="1.5" width="4" height="5" rx="1" transform="rotate(45 12 12)"/><rect x="10" y="1.5" width="4" height="5" rx="1" transform="rotate(90 12 12)"/><rect x="10" y="1.5" width="4" height="5" rx="1" transform="rotate(135 12 12)"/><rect x="10" y="1.5" width="4" height="5" rx="1" transform="rotate(180 12 12)"/><rect x="10" y="1.5" width="4" height="5" rx="1" transform="rotate(225 12 12)"/><rect x="10" y="1.5" width="4" height="5" rx="1" transform="rotate(270 12 12)"/><rect x="10" y="1.5" width="4" height="5" rx="1" transform="rotate(315 12 12)"/><circle cx="12" cy="12" r="7.2"/></g><circle cx="12" cy="12" r="3" fill="#fffdf8"/></svg>`;
export const ICONE_MOT = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 22l6 6 11-13" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const ICONE_COMBO = `<svg viewBox="0 0 40 40"><path d="M22 3L8 23h10l-2 14 16-21H21z" fill="#ffd27a"/></svg>`;

export function plumeSVG() {
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M31 4C14 6 7 18 8 31L5 37L9 35C24 34 33 22 31 4Z" fill="#6cb6ff" stroke="#2a6fc0" stroke-width="2.2" stroke-linejoin="round"/><path d="M29 8L8 34" stroke="#2a6fc0" stroke-width="2"/><path d="M22 14l-7 1M25 19l-8 2M20 25l-7 1" stroke="#2a6fc0" stroke-width="1.4" opacity=".6"/></svg>`;
}

// --- Nid vu du dessus ---
// Le nid a une place par œuf nécessaire ; les places se remplissent du centre vers le bord.
function hasard(graine) {
  let x = graine;
  return () => (x = (x * 9301 + 49297) % 233280) / 233280;
}

export function placesDuNid(n) {
  for (let rx = 15; rx > 5; rx -= .5) {
    const pas = rx * 2.4, rayonPas = rx * 2.9, pos = [];
    for (let k = 0; pos.length < n; k++) {
      const r = k * rayonPas;
      if (r > 96) break;
      const cap = k === 0 ? 1 : Math.floor(2 * Math.PI * r / pas);
      const depart = k * .7;
      for (let i = 0; i < cap; i++) {
        const a = depart + i * 2 * Math.PI / cap;
        pos.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, a });
      }
    }
    if (pos.length >= n) return { rx, pos: pos.slice(0, n) };
  }
  return { rx: 5, pos: [] };
}

export function nidSVG(n) {
  const h = hasard(7);
  let s = `<svg class="nid-svg" viewBox="-160 -160 320 320" aria-hidden="true"><defs>
  <radialGradient id="nid-creux"><stop offset="0" stop-color="#5a3a1e"/><stop offset=".75" stop-color="#7a5230"/><stop offset="1" stop-color="#8a6038"/></radialGradient>
  <radialGradient id="nid-coq" cx=".38" cy=".32"><stop offset="0" stop-color="#fffdf6"/><stop offset=".7" stop-color="#efe0c6"/><stop offset="1" stop-color="#d9c2a0"/></radialGradient>
  <radialGradient id="nid-or" cx=".38" cy=".32"><stop offset="0" stop-color="#fffef8"/><stop offset=".65" stop-color="#fff0cc"/><stop offset="1" stop-color="#f2cf8a"/></radialGradient>
  <filter id="nid-lueur" x="-1" y="-1" width="3" height="3"><feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#ffc94a"/></filter></defs>
  <circle r="152" fill="#a87a4a"/>`;
  const teintes = ["#8a5e36", "#b8885a", "#6e4a2a", "#c9a070", "#9a6a3e"];
  for (let i = 0; i < 220; i++) {
    const a = h() * 6.283, r = 108 + h() * 44, l = 30 + h() * 40, t = a + 1.57 + (h() - .5) * .9;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    s += `<path d="M${(x - Math.cos(t) * l / 2).toFixed(1)},${(y - Math.sin(t) * l / 2).toFixed(1)} Q${(x + (h() - .5) * 10).toFixed(1)},${(y + (h() - .5) * 10).toFixed(1)} ${(x + Math.cos(t) * l / 2).toFixed(1)},${(y + Math.sin(t) * l / 2).toFixed(1)}" stroke="${teintes[i % 5]}" stroke-width="${(2 + h() * 3).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  }
  s += `<circle r="112" fill="url(#nid-creux)"/>`;
  for (let i = 0; i < 60; i++) {
    const a = h() * 6.283, r = h() * 104, t = h() * 6.28, l = 14 + h() * 20;
    s += `<path d="M${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)} l${(Math.cos(t) * l).toFixed(1)},${(Math.sin(t) * l).toFixed(1)}" stroke="#9a7048" stroke-width="1.6" opacity=".5"/>`;
  }
  const { rx, pos } = placesDuNid(n), ry = rx * 1.3;
  pos.forEach((p, i) => {
    const rot = (p.a * 57.3 + 90 + (h() - .5) * 30).toFixed(0);
    s += `<g class="place" data-i="${i}" transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) rotate(${rot})">
<ellipse class="vide" rx="${rx}" ry="${ry}" fill="#ffffff18" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/>
<g class="oeuf"><ellipse rx="${rx}" ry="${ry}" fill="#00000030" transform="translate(3,4)"/><ellipse class="coq" rx="${rx}" ry="${ry}" fill="url(#nid-coq)" stroke="#c9a57a" stroke-width="1.2"/>
<circle cx="${(-rx * .3).toFixed(1)}" cy="${(-ry * .2).toFixed(1)}" r="${(rx * .14).toFixed(1)}" fill="#b08860"/><circle cx="${(rx * .3).toFixed(1)}" cy="${(ry * .3).toFixed(1)}" r="${(rx * .17).toFixed(1)}" fill="#b08860"/><circle cx="${(-rx * .15).toFixed(1)}" cy="${(ry * .5).toFixed(1)}" r="${(rx * .1).toFixed(1)}" fill="#b08860"/></g></g>`;
  });
  return s + "</svg>";
}
