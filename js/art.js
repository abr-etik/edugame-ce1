// Dessins géométriques des animaux, en SVG, générés à partir de paramètres.
// Aucun fichier image : tout fonctionne hors ligne et reste libre de droits.

function rng(seedStr) {
  let h = 2166136261;
  for (const c of seedStr) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
}

const darker = (hex, k = 0.75) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
};

function pattern(kind, id, cx, cy, rx, ry, color, n = 9) {
  if (!kind || kind === 'none') return '';
  const r = rng(id + kind);
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 0.82;
    const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
    if (kind === 'spots') s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.4 + r() * 1.4).toFixed(1)}" fill="${color}"/>`;
    else if (kind === 'rosettes') s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2.2 + r() * 1.3).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`;
  }
  if (kind === 'stripes') {
    for (let i = 0; i < 5; i++) {
      const y = cy - ry * 0.6 + i * (ry * 0.3);
      s += `<path d="M${(cx - rx * 0.6).toFixed(1)},${y.toFixed(1)} q${(rx * 0.6).toFixed(1)},4 ${(rx * 1.2).toFixed(1)},0" stroke="${color}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    }
  }
  return s;
}

const BRANCH = '<rect x="6" y="104" width="108" height="8" rx="4" fill="#7a5230"/><rect x="86" y="100" width="18" height="5" rx="2.5" fill="#7a5230"/>';

function beakPath(type, color, cere) {
  const c = cere ? `<rect x="81" y="32" width="6" height="7" rx="2" fill="${cere}"/>` : '';
  switch (type) {
    case 'long': return `<polygon points="83,33 112,38 83,43" fill="${color}"/>`;
    case 'straight': return `<path d="M83,32 L101,37 Q100,40 83,43 Z" fill="${color}"/>`;
    case 'needle': return `<polygon points="83,36 114,38 83,40" fill="${color}"/>`;
    case 'tiny': return `<polygon points="83,35 90,38 83,41" fill="${color}"/>`;
    case 'big': return c + `<path d="M83,29 Q101,28 100,44 Q95,40 87,43 L83,43 Z" fill="${color}"/>`;
    default: return c + `<path d="M84,32 Q97,32 96,44 Q92,40 86,41 L84,41 Z" fill="${color}"/>`;
  }
}

function eye(x, y, r, iris) {
  const dark = iris === '#2b2b2b' || iris === '#111' || iris === '#222';
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${iris}"/>` +
    (dark ? '' : `<circle cx="${x + 0.5}" cy="${y}" r="${(r * 0.5).toFixed(1)}" fill="#111"/>`) +
    `<circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${(r * 0.25).toFixed(1)}" fill="#fff"/>`;
}

function hat() {
  return '<g><ellipse cx="68" cy="24" rx="20" ry="4.5" fill="#c9a46a"/><path d="M56,24 Q57,10 68,10 Q79,10 80,24 Z" fill="#d9b67a"/><rect x="56.5" y="19" width="23" height="3.5" fill="#7a5230"/></g>';
}

function diurne(a, id, opt) {
  const tailColor = a.tail || a.wing;
  const tailLen = a.shortTail ? 92 : 114;
  let tail = a.forkTail
    ? `<polygon points="42,80 26,${tailLen} 36,${tailLen - 8} 44,${tailLen} 56,82" fill="${tailColor}"/>`
    : `<polygon points="42,80 30,${tailLen} 50,${tailLen} 56,82" fill="${tailColor}"/>`;
  const legLen = a.longLegs ? 12 : 6;
  const legColor = a.boots ? a.belly : '#e8b830';
  const legs = `<rect x="54" y="${98 - legLen + 6}" width="4" height="${legLen}" rx="2" fill="${legColor}"/><rect x="64" y="${98 - legLen + 6}" width="4" height="${legLen}" rx="2" fill="${legColor}"/>` +
    '<path d="M52,104 l3,-3 l3,3 M62,104 l3,-3 l3,3" stroke="#222" stroke-width="1.6" fill="none"/>';
  const headR = a.roundHead ? 18 : 15;
  const parts = [
    tail,
    `<ellipse cx="58" cy="70" rx="22" ry="29" fill="${a.body}"/>`,
    `<ellipse cx="66" cy="75" rx="13" ry="21" fill="${a.belly}"/>`,
    pattern(a.pattern, id, 66, 76, 11, 18, a.spotColor || darker(a.belly, 0.55)),
    a.bib ? `<path d="M54,52 Q66,60 78,50 L78,58 Q66,66 54,60 Z" fill="${a.bib}"/>` : '',
    a.pants ? `<ellipse cx="62" cy="92" rx="9" ry="6" fill="${a.pants}"/>` : '',
    `<path d="M36,54 Q28,80 42,104 Q60,96 62,68 Q58,50 36,54 Z" fill="${a.wing}"/>`,
    a.back ? `<path d="M40,56 Q52,50 60,60 Q50,66 40,64 Z" fill="${a.back}"/>` : '',
    a.shoulders ? `<ellipse cx="46" cy="62" rx="9" ry="6" fill="${a.shoulders}"/>` : '',
    legs,
    a.crest ? `<path d="M58,30 L40,18 L56,36 L38,30 L58,40 Z" fill="${darker(a.head, 0.8)}"/>` : '',
    `<circle cx="70" cy="38" r="${headR}" fill="${a.head}"/>`,
    a.mask ? `<path d="M74,36 Q70,44 72,52 Q66,48 66,40 Z" fill="${a.mask}"/>` : '',
    a.throat ? `<circle cx="78" cy="46" r="5" fill="${a.throat}"/>` : '',
    a.brow ? `<path d="M68,30 L84,31" stroke="${a.brow}" stroke-width="2.4" stroke-linecap="round"/>` : '',
    eye(76, 35, 4.4, a.eye),
    `<path d="M70,30.5 Q76,28 82,31" stroke="rgba(0,0,0,.35)" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    beakPath(a.bigBeak ? 'big' : a.beakType, a.beak, a.cere),
    a.beard ? '<path d="M86,42 l2,8 l-5,-5 Z" fill="#222"/>' : '',
    opt.hat ? hat() : '',
  ];
  return parts.join('');
}

function nocturne(a, id) {
  const face = a.face || a.belly;
  const parts = [
    `<ellipse cx="40" cy="74" rx="11" ry="24" fill="${a.wing}"/><ellipse cx="80" cy="74" rx="11" ry="24" fill="${a.wing}"/>`,
    `<ellipse cx="60" cy="72" rx="27" ry="31" fill="${a.body}"/>`,
    `<ellipse cx="60" cy="80" rx="18" ry="21" fill="${a.belly}"/>`,
    pattern(a.pattern, id, 60, 80, 15, 18, a.spotColor || darker(a.belly, 0.55), 10),
    a.longLegs ? '<rect x="52" y="96" width="4" height="10" fill="#d9c08a"/><rect x="64" y="96" width="4" height="10" fill="#d9c08a"/>' : '',
    `<ellipse cx="52" cy="102" rx="6" ry="3.5" fill="${a.longLegs ? '#d9c08a' : a.belly}"/><ellipse cx="68" cy="102" rx="6" ry="3.5" fill="${a.longLegs ? '#d9c08a' : a.belly}"/>`,
    a.tufts ? `<polygon points="36,30 34,10 48,24" fill="${a.head}"/><polygon points="84,30 86,10 72,24" fill="${a.head}"/>` : '',
    `<ellipse cx="60" cy="40" rx="27" ry="23" fill="${a.head}"/>`,
    pattern(a.pattern === 'spots' ? 'spots' : 'none', id + 'h', 60, 28, 18, 6, a.spotColor || darker(a.head, 0.6), 6),
    a.heart
      ? `<path d="M60,58 Q38,52 38,36 Q38,22 50,24 Q58,26 60,32 Q62,26 70,24 Q82,22 82,36 Q82,52 60,58 Z" fill="${face}"/>`
      : `<circle cx="48" cy="40" r="12" fill="${face}"/><circle cx="72" cy="40" r="12" fill="${face}"/>`,
    eye(48, 40, a.heart ? 4.5 : 7.5, a.eye), eye(72, 40, a.heart ? 4.5 : 7.5, a.eye),
    `<polygon points="56,47 64,47 60,56" fill="${a.beak}"/>`,
  ];
  return parts.join('');
}

function vautour(a, id) {
  const legs = a.longLegs
    ? '<rect x="52" y="88" width="5" height="18" fill="#d8b8a8"/><rect x="64" y="88" width="5" height="18" fill="#d8b8a8"/>'
    : '<rect x="54" y="96" width="5" height="8" fill="#bbb"/><rect x="64" y="96" width="5" height="8" fill="#bbb"/>';
  return [
    `<polygon points="38,84 28,108 48,108 54,86" fill="${a.wing}"/>`,
    legs,
    `<ellipse cx="56" cy="74" rx="26" ry="25" fill="${a.body}"/>`,
    `<ellipse cx="64" cy="80" rx="13" ry="15" fill="${a.belly}"/>`,
    `<path d="M32,60 Q26,86 42,100 Q62,92 60,66 Q50,54 32,60 Z" fill="${a.wing}"/>`,
    `<ellipse cx="64" cy="54" rx="15" ry="8" fill="${a.ruff}"/>`,
    `<path d="M62,54 Q64,34 72,26 L80,30 Q72,40 72,54 Z" fill="${a.neck}"/>`,
    `<circle cx="77" cy="26" r="10" fill="${a.head}"/>`,
    eye(80, 24, 3.2, a.eye),
    a.beakType === 'straight'
      ? `<path d="M85,22 L99,26 Q98,29 85,30 Z" fill="${a.beak}"/>`
      : `<path d="M85,21 Q98,21 97,32 Q93,28 86,29 Z" fill="${a.beak}"/>`,
  ].join('');
}

function felin(a, id) {
  const fur = a.fur, dark = darker(fur, 0.45);
  const tail = a.tail === 'short'
    ? `<path d="M80,98 q10,-2 12,-10" stroke="${fur}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="92" cy="87" r="3.6" fill="#222"/>`
    : `<path d="M82,100 Q108,100 104,${a.tail === 'long' ? 64 : 76}" stroke="${fur}" stroke-width="${a.tail === 'long' ? 10 : 7}" fill="none" stroke-linecap="round"/>` +
      (a.tail === 'rings' ? `<path d="M96,99 l0,-7 M103,92 l-7,0 M105,83 l-7,1" stroke="#222" stroke-width="3"/><circle cx="104" cy="76" r="3.6" fill="#222"/>` : '');
  const earH = a.bigEars ? 22 : 14;
  const ears = `<polygon points="40,40 42,${30 - earH} 56,32" fill="${fur}"/><polygon points="80,40 78,${30 - earH} 64,32" fill="${fur}"/>` +
    `<polygon points="43,36 44,${33 - earH * 0.6} 52,33" fill="#f2b8b0"/><polygon points="77,36 76,${33 - earH * 0.6} 68,33" fill="#f2b8b0"/>` +
    (a.tufts ? `<path d="M42,${30 - earH} l-1,${a.longTufts ? -10 : -6} M78,${30 - earH} l1,${a.longTufts ? -10 : -6}" stroke="#222" stroke-width="2.4" stroke-linecap="round"/>` : '');
  return [
    BRANCH.replace(/#7a5230/g, '#8c7a5a').replace('y="104"', 'y="106"'),
    tail,
    `<ellipse cx="60" cy="84" rx="26" ry="22" fill="${fur}"/>`,
    pattern(a.pattern, id, 60, 82, 22, 16, dark, 12),
    `<ellipse cx="60" cy="90" rx="13" ry="15" fill="${a.belly}"/>`,
    `<rect x="48" y="90" width="9" height="16" rx="4" fill="${fur}"/><rect x="63" y="90" width="9" height="16" rx="4" fill="${fur}"/>`,
    a.mane ? `<circle cx="60" cy="48" r="31" fill="${a.mane}"/>` : '',
    ears,
    a.beard ? `<polygon points="38,50 30,64 44,60" fill="${a.belly}"/><polygon points="82,50 90,64 76,60" fill="${a.belly}"/>` : '',
    `<circle cx="60" cy="48" r="22" fill="${fur}"/>`,
    pattern(a.pattern === 'stripes' ? 'stripes' : a.pattern, id + 'h', 60, 38, 14, 7, dark, 5),
    `<ellipse cx="60" cy="58" rx="10" ry="7" fill="${a.belly}"/>`,
    `<ellipse cx="51" cy="45" rx="4.6" ry="3.6" fill="#d9c23a"/><ellipse cx="69" cy="45" rx="4.6" ry="3.6" fill="#d9c23a"/>`,
    '<ellipse cx="51" cy="45" rx="1.3" ry="3.2" fill="#111"/><ellipse cx="69" cy="45" rx="1.3" ry="3.2" fill="#111"/>',
    a.tears ? '<path d="M50,48 Q48,54 52,60 M70,48 Q72,54 68,60" stroke="#222" stroke-width="1.8" fill="none"/>' : '',
    '<polygon points="56,54 64,54 60,58" fill="#a0524a"/>',
    '<path d="M60,58 v3 M60,61 q-3,3 -6,1 M60,61 q3,3 6,1" stroke="#5a3a30" stroke-width="1.3" fill="none"/>',
  ].join('');
}

/** Renvoie le code SVG d'un animal. opt.hat ajoute le chapeau d'explorateur (Milo). */
export function animalSVG(animal, opt = {}) {
  const a = animal.art;
  let inner;
  if (a.shape === 'emoji') {
    inner = `<text x="60" y="88" text-anchor="middle" font-size="76">${a.emoji}</text>`;
  } else {
    let body = '';
    if (a.shape === 'diurne') body = BRANCH + diurne(a, animal.id, opt);
    else if (a.shape === 'nocturne') body = BRANCH + nocturne(a, animal.id);
    else if (a.shape === 'vautour') body = BRANCH + vautour(a, animal.id);
    else if (a.shape === 'felin') body = felin(a, animal.id);
    const s = a.small ? 0.74 : a.big ? 1 : 0.9;
    inner = s === 1 ? body : `<g transform="translate(${60 - 60 * s},${108 - 108 * s}) scale(${s})">${body}</g>`;
  }
  return `<svg class="animal-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${animal.nom}">${inner}</svg>`;
}

/** Milo, le milan noir explorateur. */
export function miloSVG(animals) {
  return animalSVG(animals.find(a => a.id === 'milan-noir'), { hat: true });
}
