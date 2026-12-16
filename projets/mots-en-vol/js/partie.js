// Une partie du mode 2 « Mot à mot » : la voix dit le mot dans sa petite phrase,
// l'enfant choisit chaque syllabe parmi 2 à 4 bulles (la bonne et des variantes plausibles).
import * as son from "./son.js";
import * as memoire from "./memoire.js";
import { lire, ecrire, effacer } from "./stockage.js";
import { oeufSVG, ICONE_HP } from "./graphismes.js";

export const echapperHTML = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
export const DUREE_PARTIE = 90000;          // 1 min 30 (00-contexte-enfant)
const REPRISE_APRES = 3;                    // un mot raté revient 3 mots plus tard
const $ = s => document.querySelector(s);
const vibrer = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch { } };
const echapper = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export class Partie {
  constructor(mots, opts) {
    const { listes, niveau, reprise, compagnon, fond, surFin } = opts;
    this.tousLesMots = mots;
    this.parId = new Map(mots.map(m => [m.id, m]));
    this.surFin = surFin;
    this.essai = !!opts.essai;   // partie d'essai du parent : rien n'est enregistré
    this.listes = listes;
    if (reprise) Object.assign(this, this.restaurer(reprise));
    else {
      this.file = this.preparer(mots, opts);
      this.reprises = [];
      this.temps = DUREE_PARTIE;
      this.oeufs = 0; this.reussis = 0; this.combo = 0; this.comboMax = 0; this.oeufsCombo = 0;
      this.aRevoir = []; this.maitrises = []; this.niveau = niveau; this.vus = 0;
    }
    this.erreursDeSuite = 0;
    this.enPause = false; this.fini = false; this.courant = null; this.affiches = this.oeufs;
    this.zoneBulles = $("#bulles");
    this.compagnon = $("#compagnon-jeu");
    this.compagnon.querySelector("img").src = compagnon;
    this.fond = $("#fond-jeu"); this.fond.src = fond;
    $("#btn-ecouter").innerHTML = ICONE_HP;
    $("#oeuf-mini").innerHTML = oeufSVG("c");
    $("#nb-oeufs").textContent = this.oeufs;
    $("#combo").className = "compteur flamme";
    $("#temps").style.background = "";
    this.liaisons();
    this.dernier = performance.now();
    this.boucle = this.boucle.bind(this);
    requestAnimationFrame(this.boucle);
    son.prechargerVoix(this.file.slice(0, 6).map(e => e.id));
    setTimeout(() => this.suivant(), 400);
    window.__partie = this;   // pour les tests automatiques
  }

  preparer(mots, { listes }) {
    return memoire.preparerFile(mots, listes).map(m => ({ id: m.id, type: m.nouveau ? "copie" : "rappel" }));
  }

  liaisons() {
    this.zoneBulles.onpointerdown = e => {
      const b = e.target.closest(".bulle");
      if (!b || !this.courant || this.courant.bloque || this.enPause) return;
      e.preventDefault();
      this.choisir(b);
    };
    $("#btn-ecouter").onpointerdown = e => { e.preventDefault(); this.dire(); };
    $("#btn-pause").onclick = () => this.pause();
    $("#btn-continuer").onclick = () => this.reprendre();
    $("#btn-quitter").onclick = () => {
      if (confirm("Quitter la partie ? Elle ne sera pas comptée.")) this.terminer(true);
    };
    this.surVisibilite = () => { if (document.hidden) this.pause(); };
    document.addEventListener("visibilitychange", this.surVisibilite);
  }

  // --- Temps : une seule horloge pour la partie, pas de chrono par mot ---
  boucle(t) {
    if (this.fini) return;
    const dt = Math.min(100, t - this.dernier); this.dernier = t;
    if (!this.enPause && this.temps > 0) {
      this.temps = Math.max(0, this.temps - dt);
      $("#temps").style.width = (this.temps / DUREE_PARTIE * 100) + "%";
      const s = Math.ceil(this.temps / 1000);
      $("#compte").textContent = this.temps > 0 && s <= 10 ? s : "";
      if (this.temps === 0) $("#temps").style.background = "var(--or)";
    }
    requestAnimationFrame(this.boucle);
  }

  // --- Déroulé ---
  prochainElement() {
    for (const r of this.reprises) r.dans--;
    const i = this.reprises.findIndex(r => r.dans <= 0);
    if (i >= 0) return this.reprises.splice(i, 1)[0];
    if (this.file.length) return this.file.shift();
    if (this.reprises.length) return this.reprises.shift();
    const f = memoire.preparerFile(this.tousLesMots, this.listes).filter(m => !m.nouveau);
    this.file = f.map(m => ({ id: m.id, type: "rappel" }));
    return this.file.shift();
  }

  suivant() {
    if (this.fini) return;
    if (this.temps <= 0) return this.terminer();
    const el = this.prochainElement();
    if (!el) return this.terminer();
    son.prechargerVoix([...this.file.slice(0, 4), ...this.reprises].map(e => e.id));
    this.lancer(this.parId.get(el.id), el.type);
    this.sauverReprise();
  }

  lancer(mot, type) {
    this.courant = { mot, type, etape: 0, faute: false, choix: [], debut: performance.now(), bloque: false };
    const etiq = $("#etiquette");
    etiq.textContent = type === "copie" ? "Nouveau !" : "";
    etiq.classList.toggle("vu", type === "copie");
    this.afficherPhrase();
    this.poserBulles();
    setTimeout(() => this.dire(), 200);
  }

  dire() {
    const c = this.courant; if (!c) return;
    const b = $("#btn-ecouter");
    b.classList.add("parle");
    son.dire(c.mot.id, () => b.classList.remove("parle"));
  }

  afficherPhrase(etat) {
    const c = this.courant;
    let m = c.mot, mot = "";
    if (etat === "corrige") mot = `<span class="mot corrige">${echapper(m.cible)}</span>`;
    else {
      const faits = m.etapes.slice(0, c.etape).map(e => e.t).join("");
      const reste = m.etapes.slice(c.etape).map(e => e.t).join("");
      let trou = "";
      if (c.etape < m.etapes.length)
        trou = c.type === "copie" ? `<span class="trou modele">${echapper(reste)}</span>` : `<span class="trou">&nbsp;</span>`;
      mot = `<span class="mot ${etat === "juste" ? "juste" : ""}"><span class="fait">${echapper(faits)}</span>${trou}</span>`;
    }
    // « l' » se colle au mot ; les autres mots du contexte sont séparés.
    const point = `<span class="point-phrase">.</span>`;
    if (m.post) m = { ...m, postHTML: `${echapper(m.post)}${point}` }; else mot = mot.replace(/<\/span>$/, `${point}</span>`);
    const colle = m.pre.endsWith("'");
    if (colle) mot = `<span class="groupe"><span class="ctx">${echapper(m.pre)}</span>${mot}</span>`;
    $("#phrase").innerHTML = [!colle && m.pre && `<span class="ctx">${echapper(m.pre)}</span>`, mot, m.post && `<span class="ctx">${m.postHTML}</span>`].filter(Boolean).join("");
  }

  // 2 à 4 bulles selon le niveau : la bonne syllabe et ses variantes les plus plausibles.
  poserBulles() {
    const c = this.courant, e = c.mot.etapes[c.etape];
    const nb = Math.min(e.leurres.length, 1 + Math.round(this.niveau * 2.4));
    const choix = memoire.melanger([e.t, ...e.leurres.slice(0, Math.max(1, nb))]);
    // Dernière partie du mot : un point dans chaque bulle, pour que l'enfant sache que le mot s'arrête là
    // (sinon « ren » et « rents » pourraient être justes tous les deux).
    this.dessinerBulles(choix, c.etape === c.mot.etapes.length - 1);
    c.bloque = false;
    clearTimeout(this.minuteurAide);
    if (c.type === "copie") this.minuteurAide = setTimeout(() => this.indice(), 4000);
  }

  // Une grille (1 ou 2 rangées de 2) ; chaque bulle un peu décalée dans sa case pour un air naturel.
  dessinerBulles(choix, fin, mini = 22) {
    const z = this.zoneBulles.getBoundingClientRect();
    const n = choix.length;
    const rangs = n <= 2 ? [n] : n === 3 ? [2, 1] : [2, 2];
    const hCase = z.height / rangs.length;
    const d = Math.round(Math.min(160, z.width / 2 * .88, hCase * .88));
    const cases = [];
    rangs.forEach((nb, r) => {
      for (let i = 0; i < nb; i++) {
        const cx = nb === 1 ? z.width / 2 : z.width * (i + .5) / nb;
        const cy = hCase * (r + .5) + (i % 2 ? 1 : -1) * Math.min(14, (hCase - d) / 2);
        cases.push([cx - d / 2, cy - d / 2]);
      }
    });
    this.zoneBulles.innerHTML = choix.map((t, i) => {
      const [x, y] = cases[i];
      const taille = Math.max(mini, Math.min(46, Math.floor(d * 1.25 / Math.max(3, t.trim().length + (fin ? 2 : 1)))));
      return `<button class="bulle entre" data-t="${t.replace(/"/g, "&quot;")}" style="--d:${d}px;--retard:${(i * .07).toFixed(2)}s;left:${x}px;top:${y}px;font-size:${taille}px"><span>${echapper(t.trim() || "␣")}${fin ? '<i class="point">.</i>' : ""}</span></button>`;
    }).join("");
  }

  indice() {
    const c = this.courant; if (!c) return;
    const bon = c.mot.etapes[c.etape]?.t;
    for (const b of this.zoneBulles.children) b.classList.toggle("indice", b.dataset.t === bon);
  }

  choisir(b) {
    const c = this.courant, e = c.mot.etapes[c.etape];
    clearTimeout(this.minuteurAide);
    c.choix.push(b.dataset.t);
    if (b.dataset.t === e.t) {
      son.touche(); vibrer(12);
      this.eclater(b, 10);
      this.avancer();
      return;
    }
    // Erreur : la bulle fausse se ternit, la bonne s'allume, puis se pose toute seule.
    c.faute = true; c.bloque = true;
    son.erreur(); vibrer([40, 40, 40]);
    b.classList.add("faux");
    this.penche();
    const bonne = [...this.zoneBulles.children].find(x => x.dataset.t === e.t);
    bonne?.classList.add("indice");
    setTimeout(() => { if (this.fini) return; if (bonne) this.eclater(bonne, 6); this.avancer(); }, 1100);
  }

  avancer() {
    const c = this.courant;
    c.etape++;
    if (c.etape < c.mot.etapes.length) {
      c.bloque = true;
      this.afficherPhrase();
      setTimeout(() => { if (!this.fini && this.courant === c) this.poserBulles(); }, 220);
      return;
    }
    c.bloque = true;
    this.zoneBulles.innerHTML = "";
    if (c.faute) this.rater(); else this.reussir();
  }

  // --- Issues ---
  noter(juste) {
    const c = this.courant;
    const ms = performance.now() - c.debut;
    const rapide = ms < 2200 + 1800 * c.mot.etapes.length;
    const maitrise = this.essai ? false : memoire.noter(c.mot.id, juste, c.type, rapide);
    this.niveau = Math.max(0, Math.min(1, this.niveau + (juste ? (rapide ? .04 : .02) : -.07)));
    this.vus++;
    if (this.essai) return maitrise;
    const j = lire("journal", []);
    j.push({ t: Date.now(), id: c.mot.id, type: c.type, rep: c.choix.join("|"), ok: juste, ms: Math.round(ms), niveau: +this.niveau.toFixed(3) });
    ecrire("journal", j.slice(-4000));
    return maitrise;
  }

  reussir() {
    const c = this.courant;
    const maitrise = this.noter(true);
    this.reussis++; this.erreursDeSuite = 0;
    this.combo++; this.comboMax = Math.max(this.comboMax, this.combo);
    let gain = 1;
    if (this.combo >= 5 && this.combo % 5 === 0) { gain += 2; this.oeufsCombo += 2; }
    if (maitrise) { gain += 3; this.maitrises.push(c.mot.cible); }
    this.oeufs += gain;
    if (c.type === "copie") this.reprises.push({ id: c.mot.id, type: "rappel", dans: REPRISE_APRES });
    this.afficherPhrase("juste");
    son.eclat(this.combo - 1); vibrer(30);
    this.afficherCombo();
    this.content();
    this.volerOeufs(gain);
    if (maitrise) setTimeout(() => { son.fanfare(); this.message(`<b>${echapper(c.mot.cible)}</b> : maîtrisé !`); }, 300);
    setTimeout(() => { this.courant = null; this.suivant(); }, 750 + (maitrise ? 600 : 0));
  }

  rater() {
    const c = this.courant;
    this.noter(false);
    this.combo = 0; this.afficherCombo();
    this.erreursDeSuite++;
    if (!this.aRevoir.includes(c.mot.id)) this.aRevoir.push(c.mot.id);
    this.reprises.push({ id: c.mot.id, type: "reprise", dans: REPRISE_APRES + (Math.random() < .5 ? 1 : 0) });
    if (this.erreursDeSuite >= 2) this.facile();
    // On montre le mot juste en entier, et la voix le redit (02 §1.6).
    this.afficherPhrase("corrige");
    setTimeout(() => this.dire(), 150);
    setTimeout(() => { this.courant = null; this.suivant(); }, 2100);
  }

  // Deux erreurs de suite : on redonne un mot connu, sans le dire (02 §3.4).
  facile() {
    this.niveau = Math.max(0, this.niveau - .1);
    const i = this.file.findIndex(e => memoire.etat(e.id).b >= memoire.BOITE_CONNU);
    if (i > 0) this.file.unshift(this.file.splice(i, 1)[0]);
    this.erreursDeSuite = 0;
  }

  afficherCombo() {
    const el = $("#combo");
    if (this.combo >= 3) { el.textContent = "🔥 ×" + this.combo; el.classList.remove("vu"); void el.offsetWidth; el.classList.add("vu"); }
    else el.classList.remove("vu");
  }

  content() {
    for (const k of [this.compagnon, this.fond]) { k.classList.remove("content", "penche"); void k.offsetWidth; k.classList.add("content"); }
  }
  penche() { const k = this.compagnon; k.classList.remove("content", "penche"); void k.offsetWidth; k.classList.add("penche"); }

  eclater(b, n) {
    const r = b.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    b.classList.remove("entre"); b.classList.add("pop");
    const couleurs = ["#ffd27a", "#9fd3ff", "#ffffff", "#ffb4a2", "#b7f0a0"];
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div");
      p.className = "particule";
      const s = 5 + Math.random() * 8, a = Math.random() * Math.PI * 2, v = r.width * (.35 + Math.random() * .4);
      Object.assign(p.style, { width: s + "px", height: s + "px", left: cx + "px", top: cy + "px", background: couleurs[i % couleurs.length] });
      document.body.appendChild(p);
      p.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * v}px), calc(-50% + ${Math.sin(a) * v}px)) scale(.2)`, opacity: 0 }],
        { duration: 450 + Math.random() * 200, easing: "cubic-bezier(.2,.8,.4,1)" }).onfinish = () => p.remove();
    }
  }

  // Les œufs gagnés volent du mot jusqu'au compteur.
  volerOeufs(gain) {
    const de = $("#phrase .mot")?.getBoundingClientRect() || $("#phrase").getBoundingClientRect();
    const cx = de.left + de.width / 2, cy = de.top + de.height / 2;
    const cible = $("#compteur").getBoundingClientRect();
    for (let i = 0; i < gain; i++) {
      const o = document.createElement("div");
      o.className = "vol-oeuf"; o.innerHTML = oeufSVG("v" + i);
      Object.assign(o.style, { left: cx - 13 + "px", top: cy - 16 + "px" });
      document.body.appendChild(o);
      const dx = cible.left + 10 - cx, dy = cible.top + 2 - cy;
      o.animate([{ transform: "translate(0,0) scale(1.3)" }, { transform: `translate(${dx * .4}px, ${dy * .3 - 30}px) scale(1.1)`, offset: .4 },
        { transform: `translate(${dx}px, ${dy}px) scale(.8)` }], { duration: 600, delay: i * 110, easing: "ease-in", fill: "both" })
        .onfinish = () => {
          o.remove(); this.affiches++; $("#nb-oeufs").textContent = this.affiches;
          const k = $("#compteur"); k.classList.remove("tic"); void k.offsetWidth; k.classList.add("tic");
          son.oeufArrive();
        };
    }
  }

  message(html) {
    const m = document.createElement("div");
    m.className = "message"; m.innerHTML = html;
    $("#jeu").appendChild(m);
    setTimeout(() => m.remove(), 1700);
  }

  // --- Pause et reprise ---
  pause() {
    if (this.fini || this.enPause) return;
    this.enPause = true; $("#pause").classList.add("actif");
  }
  reprendre() {
    this.enPause = false; $("#pause").classList.remove("actif");
    this.dernier = performance.now();
  }

  sauverReprise() {
    if (this.essai) return;
    ecrire("partie", {
      jour: new Date().toDateString(), file: this.file, reprises: this.reprises, temps: this.temps,
      oeufs: this.oeufs, reussis: this.reussis, combo: this.combo, comboMax: this.comboMax, oeufsCombo: this.oeufsCombo,
      aRevoir: this.aRevoir, maitrises: this.maitrises, niveau: this.niveau, vus: this.vus,
      courant: this.courant ? { id: this.courant.mot.id, type: this.courant.type } : null,
    });
  }
  restaurer(r) {
    const file = r.courant ? [r.courant, ...r.file] : r.file;
    return { oeufsCombo: 0, ...r, file };
  }

  terminer(abandon) {
    if (this.fini) return;
    this.fini = true;
    clearTimeout(this.minuteurAide);
    document.removeEventListener("visibilitychange", this.surVisibilite);
    $("#pause").classList.remove("actif");
    this.zoneBulles.innerHTML = ""; $("#phrase").innerHTML = "";
    if (!this.essai) effacer("partie");
    setTimeout(() => this.surFin({
      abandon: !!abandon, reussis: this.reussis, oeufs: this.oeufs, oeufsCombo: this.oeufsCombo, comboMax: this.comboMax,
      aRevoir: this.aRevoir.map(id => this.parId.get(id)).filter(Boolean).slice(0, 8),
      maitrises: this.maitrises, niveau: this.niveau,
    }), abandon ? 0 : 900);
  }
}
