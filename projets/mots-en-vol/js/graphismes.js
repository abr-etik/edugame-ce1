// Dessins vectoriels : décor, œuf, silhouettes de rapaces (proportions réelles).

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
    ? `<svg width="28" height="28" viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="#fff"/><path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
    : `<svg width="28" height="28" viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="#fff"/><path d="M16 9l6 6M22 9l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`;
}
export const ICONE_HP = `<svg width="34" height="34" viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="#3a1d2c"/><path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" stroke="#3a1d2c" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
export const ICONE_EFFACER = `<svg viewBox="0 0 24 24"><path d="M9 5h11a1 1 0 011 1v12a1 1 0 01-1 1H9l-6-7z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M12 9l6 6M18 9l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`;
export const ICONE_ENGRENAGE = `<svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`;
export const ICONE_MOT = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 22l6 6 11-13" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const ICONE_COMBO = `<svg viewBox="0 0 40 40"><path d="M22 3L8 23h10l-2 14 16-21H21z" fill="#ffd27a"/></svg>`;

// --- Décor « Aube sur la falaise » ---
export function decorAube() {
  return `<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice">
<defs>
<linearGradient id="d-ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26315c"/><stop offset=".38" stop-color="#8c5a86"/><stop offset=".62" stop-color="#f08a5d"/><stop offset=".78" stop-color="#ffd19a"/></linearGradient>
<radialGradient id="d-soleil" cx=".3" cy=".66" r=".45"><stop offset="0" stop-color="#fff3cf" stop-opacity=".95"/><stop offset=".2" stop-color="#ffd59a" stop-opacity=".5"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
<linearGradient id="d-brume" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2c0" stop-opacity="0"/><stop offset="1" stop-color="#ffe2c0" stop-opacity=".7"/></linearGradient>
<linearGradient id="d-roche" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b2433"/><stop offset=".5" stop-color="#5a3440"/><stop offset="1" stop-color="#2a1824"/></linearGradient>
</defs>
<rect x="-400" y="-400" width="1190" height="1644" fill="#26315c"/>
<rect width="390" height="844" fill="url(#d-ciel)"/><rect width="390" height="844" fill="url(#d-soleil)"/>
<circle cx="117" cy="560" r="34" fill="#fff4d6" opacity=".9"/>
<g class="planeur"><g transform="translate(40 210) scale(.2)" fill="#2b2140" opacity=".7"><path d="${P_PLANEUR}"/></g></g>
<path d="M-200 560L40 520L80 548L130 500L175 540L220 505L270 545L320 510L600 548V1244H-200Z" fill="#b66a7d" opacity=".55"/>
<path d="M-200 610L50 575L95 600L150 565L210 602L255 580L300 600L350 570L600 590V1244H-200Z" fill="#8a4a68" opacity=".7"/>
<rect class="brume" x="-60" y="560" width="510" height="120" fill="url(#d-brume)"/>
<path d="M-200 700L60 672L120 690L190 660L260 688L320 670L600 684V1244H-200Z" fill="#5b2f4d"/>
<path d="M300 380L322 372L336 392L352 386L370 410L600 404V1244H262L270 760L258 700L276 640L266 580L284 520L276 460L292 420Z" fill="url(#d-roche)"/>
<path d="M286 470h40M280 560h48M290 650h38" stroke="#7a4a52" stroke-width="2" opacity=".6"/>
<g transform="translate(320 314) scale(.6)"><g class="respire" fill="#1d1220" stroke="#1d1220"><path d="${P_FAUCON}"/><path d="M40 108l-3 10h-5M48 109l1 10h-5" stroke-width="3" fill="none"/></g></g>
</svg>`;
}
