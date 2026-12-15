// Une partie du mode 2 « Mot à mot » : la voix dit le mot, l'enfant le compose
// avec les touches de morceaux ; la bulle éclate s'il est juste.
import * as son from "./son.js";
import * as memoire from "./memoire.js";
import { lire, ecrire, effacer } from "./stockage.js";
import { oeufSVG, ICONE_HP, ICONE_EFFACER } from "./graphismes.js";

export const DUREE_PARTIE = 90000;          // 1 min 30 (00-contexte-enfant)
const REPRISE_APRES = 3;                    // un mot raté revient 3 bulles plus tard
const PAUSE_ENTRE = 380;
const $ = s => document.querySelector(s);

const vibrer = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch { } };
const normaliser = s => s.normalize("NFC").replace(/[’ʼ]/g, "'").replace(/\s+/g, " ").trim();

export class Partie {
  constructor(mots, { listeEnCours, niveau, reprise, surFin }) {
    this.tousLesMots = mots;
    this.parId = new Map(mots.map(m => [m.id, m]));
    this.surFin = surFin;
    this.listeEnCours = listeEnCours;
    if (reprise) Object.assign(this, this.restaurer(reprise));
    else {
      this.file = memoire.preparerFile(mots, listeEnCours).map(m => ({ id: m.id, type: m.nouveau ? "copie" : "rappel" }));
      this.reprises = [];
      this.temps = DUREE_PARTIE;
      this.oeufs = 0; this.reussis = 0; this.combo = 0; this.comboMax = 0;
      this.aRevoir = []; this.maitrises = []; this.niveau = niveau; this.vus = 0;
      this.erreursDeSuite = 0;
    }
    this.enPause = false; this.fini = false; this.courant = null; this.affiches = this.oeufs;
    this.ciel = $("#ciel"); this.clavier = $("#clavier");
    this.mesurer();
    this.liaisons();
    $("#btn-effacer").innerHTML = ICONE_EFFACER;
    $("#nb-oeufs").textContent = this.oeufs;
    $("#compteur .oeuf-mini").innerHTML = oeufSVG("c");
    $("#combo").className = "combo";
    this.dernier = performance.now();
    this.boucle = this.boucle.bind(this);
    requestAnimationFrame(this.boucle);
    son.prechargerVoix(this.file.slice(0, 8).map(e => e.id));
    setTimeout(() => this.suivant(), 500);
    window.__partie = this;   // pour les tests automatiques
  }

  // --- Mise en page ---
  mesurer() {
    const h = window.innerHeight, w = window.innerWidth;
    this.hTouche = Math.max(64, Math.min(84, Math.round(h * .095)));
    document.documentElement.style.setProperty("--h-touche", this.hTouche + "px");
  }

  liaisons() {
    this.surTouche = e => {
      const b = e.target.closest(".touche");
      if (!b || !this.courant || this.courant.resolu) return;
      e.preventDefault();
      b.classList.add("appui"); setTimeout(() => b.classList.remove("appui"), 110);
      this.poser(b.dataset.m);
    };
    this.clavier.onpointerdown = this.surTouche;
    $("#btn-effacer").onpointerdown = e => {
      e.preventDefault();
      if (!this.courant || this.courant.resolu || !this.courant.saisie.length) return;
      son.touche(); this.courant.saisie.pop(); this.afficherSaisie();
    };
    $("#btn-pause").onclick = () => this.pause();
    $("#btn-continuer").onclick = () => this.reprendre();
    $("#btn-quitter").onclick = () => {
      if (confirm("Quitter la partie ? Elle ne sera pas comptée.")) this.terminer(true);
    };
    this.surVisibilite = () => { if (document.hidden) this.pause(); };
    document.addEventListener("visibilitychange", this.surVisibilite);
  }

  // --- Boucle : temps et montée de la bulle ---
  boucle(t) {
    if (this.fini) return;
    const dt = Math.min(100, t - this.dernier); this.dernier = t;
    if (!this.enPause) {
      if (this.temps > 0) {
        this.temps = Math.max(0, this.temps - dt);
        $("#temps").style.width = (this.temps / DUREE_PARTIE * 100) + "%";
        const s = Math.ceil(this.temps / 1000);
        $("#compte").textContent = this.temps > 0 && s <= 10 ? s : "";
        if (this.temps === 0) { $("#temps").style.background = "var(--or)"; if (!this.courant) this.terminer(); }
      }
      const c = this.courant;
      if (c && !c.resolu) {
        c.progres = Math.min(1, c.progres + dt / c.duree);
        this.placer(c);
        if (c.progres >= 1) this.echapper();
      }
    }
    requestAnimationFrame(this.boucle);
  }

  zone() {
    const hud = $("#jeu .hud").getBoundingClientRect();
    const clav = this.clavier.getBoundingClientRect();
    return { haut: hud.bottom + 46, bas: clav.top - 78 };
  }

  placer(c) {
    const z = this.zone();
    const yBas = z.bas - c.d, yHaut = z.haut;
    const p = c.progres;
    const y = yBas + (yHaut - yBas) * (1 - Math.pow(1 - p, 1.15));
    const derive = Math.sin(p * Math.PI * 3 + c.phase) * 8;
    c.el.style.transform = `translate(${derive}px, ${y}px)`;
  }

  // --- Déroulé ---
  prochainElement() {
    // Les mots ratés reviennent après quelques bulles.
    for (const r of this.reprises) r.dans--;
    const i = this.reprises.findIndex(r => r.dans <= 0);
    if (i >= 0) return this.reprises.splice(i, 1)[0];
    if (this.file.length) return this.file.shift();
    if (this.reprises.length) return this.reprises.shift();
    // Tout a été vu : on repioche dans les mots déjà rencontrés.
    const f = memoire.preparerFile(this.tousLesMots, this.listeEnCours).filter(m => !m.nouveau);
    this.file = f.map(m => ({ id: m.id, type: "rappel", bonus: true }));
    return this.file.shift();
  }

  suivant() {
    if (this.fini) return;
    if (this.temps <= 0) return this.terminer();
    const el = this.prochainElement();
    if (!el) return this.terminer();
    const mot = this.parId.get(el.id);
    son.prechargerVoix([...this.file.slice(0, 4), ...this.reprises].map(e => e.id));
    this.lancer(mot, el.type);
    this.sauverReprise();
  }

  lancer(mot, type) {
    const z = this.zone();
    const d = Math.round(Math.min(260, window.innerWidth * .68, (z.bas - z.haut) * .62));
    const copie = type === "copie";
    const duree = (28000 - 13000 * this.niveau) * (copie ? 1.3 : 1);
    const el = document.createElement("div");
    el.className = "bulle";
    el.style.setProperty("--d", d + "px");
    el.style.top = "0px";
    const longueur = (mot.pre + mot.cible + mot.post).length;
    const taille = Math.max(26, Math.min(52, Math.floor(d * 1.45 / Math.max(6, longueur))));
    el.innerHTML = `${copie ? '<div class="nouveau">Nouveau !</div>' : ""}
      ${mot.pre ? `<div class="contexte">${mot.pre}</div>` : ""}
      <div class="mot" style="font-size:${taille}px"></div>
      ${mot.post ? `<div class="contexte">${mot.post}</div>` : ""}
      <button class="ecouter" aria-label="Réécouter">${ICONE_HP}</button>`;
    this.ciel.appendChild(el);
    const c = this.courant = {
      mot, type, el, d, duree, progres: 0, phase: Math.random() * 6, saisie: [], resolu: false,
      debut: performance.now(), motEl: el.querySelector(".mot"),
    };
    el.querySelector(".ecouter").onpointerdown = e => { e.preventDefault(); this.dire(); };
    el.animate([{ opacity: 0, scale: .6 }, { opacity: 1, scale: 1 }], { duration: 280, easing: "cubic-bezier(.3,1.5,.5,1)" });
    this.placer(c);
    this.afficherSaisie();
    this.construireClavier(mot);
    setTimeout(() => this.dire(), 250);
    clearTimeout(this.minuteurAide);
    if (copie) this.minuteurAide = setTimeout(() => this.aider(), 5000);
  }

  dire() {
    const c = this.courant; if (!c) return;
    const b = c.el.querySelector(".ecouter");
    b.classList.add("parle");
    son.dire(c.mot.id, () => b.classList.remove("parle"));
  }

  construireClavier(mot) {
    // 8 touches au plus : elles gardent environ 2 cm de large (03 §10).
    const nb = Math.min(2 + Math.round(this.niveau * 3), 8 - new Set(mot.morceaux).size);
    const pieges = [];
    for (let rang = 0; rang < 4 && pieges.length < nb; rang++)
      for (const p of memoire.melanger(mot.pieges.map(x => x[rang]).filter(Boolean)))
        if (pieges.length < nb && !pieges.includes(p)) pieges.push(p);
    const touches = memoire.melanger([...new Set(mot.morceaux), ...pieges]).slice(0, 8);
    // aucune touche indispensable ne doit manquer
    for (const m of mot.morceaux) if (!touches.includes(m)) touches[touches.length - 1] = m;
    const col = touches.length <= 4 ? 2 : touches.length <= 6 ? 3 : 4;
    this.clavier.style.setProperty("--col", col);
    // Taille du texte adaptée à chaque touche, pour qu'un long morceau tienne.
    const largeur = (this.clavier.clientWidth - (col - 1) * 10) / col;
    this.clavier.innerHTML = touches.map(t => {
      const taille = Math.max(18, Math.min(38, Math.floor((largeur - 10) / (Math.max(1, t.trim().length) * .52))));
      return `<button class="touche" style="font-size:${taille}px" data-m="${t.replace(/"/g, "&quot;")}">${t.trim() || "␣"}</button>`;
    }).join("");
    this.clavier.classList.remove("bloque");
    const rangs = Math.ceil(touches.length / col);
    document.documentElement.style.setProperty("--h-clavier", (rangs * (this.hTouche + 10)) + "px");
  }

  aider() {
    const c = this.courant; if (!c || c.resolu || c.type !== "copie") return;
    const attendu = c.mot.morceaux[c.saisie.length];
    for (const b of this.clavier.children) b.classList.toggle("aide", b.dataset.m === attendu);
  }

  afficherSaisie(montrer) {
    const c = this.courant, m = c.mot;
    const cases = m.morceaux.map((morceau, i) => {
      if (montrer) {
        const faux = c.saisie[i] !== morceau;
        return `<span class="case pleine ${faux ? "juste" : ""}">${morceau}</span>`;
      }
      if (i < c.saisie.length) return `<span class="case pleine">${c.saisie[i]}</span>`;
      if (c.type === "copie") return `<span class="case modele">${morceau}</span>`;
      return `<span class="case">${" ".repeat(Math.max(1, Math.min(2, morceau.length)))}</span>`;
    });
    c.motEl.innerHTML = cases.join("");
  }

  poser(morceau) {
    const c = this.courant;
    son.touche(); vibrer(12);
    for (const b of this.clavier.children) b.classList.remove("aide");
    c.saisie.push(morceau);
    this.afficherSaisie();
    const saisi = normaliser(c.saisie.join(""));
    if (c.mot.acceptes.some(a => normaliser(a) === saisi)) return this.reussir();
    if (c.saisie.length >= c.mot.morceaux.length) return this.rater();
    if (c.type === "copie") { clearTimeout(this.minuteurAide); this.minuteurAide = setTimeout(() => this.aider(), 4000); }
  }

  // --- Issues ---
  noter(juste, echappe) {
    const c = this.courant;
    const ms = performance.now() - c.debut;
    const rapide = ms < 1500 + 1200 * c.mot.morceaux.length;
    const maitrise = memoire.noter(c.mot.id, juste, c.type, rapide);
    let n = this.niveau;
    n += juste ? (rapide ? .03 : .015) : (echappe ? -.1 : -.05);
    this.niveau = Math.max(0, Math.min(1, n));
    this.vus++;
    const j = lire("journal", []);
    j.push({ t: Date.now(), id: c.mot.id, type: c.type, rep: c.saisie.join(""), ok: juste, echappe: !!echappe, ms: Math.round(ms), niveau: +this.niveau.toFixed(3) });
    ecrire("journal", j.slice(-4000));
    return maitrise;
  }

  reussir() {
    const c = this.courant; c.resolu = true;
    clearTimeout(this.minuteurAide);
    const maitrise = this.noter(true);
    this.reussis++; this.erreursDeSuite = 0;
    this.combo++; this.comboMax = Math.max(this.comboMax, this.combo);
    let gain = 1;
    if (this.combo >= 5 && this.combo % 5 === 0) gain += 2;
    if (maitrise) { gain += 3; this.maitrises.push(c.mot.cible); }
    this.oeufs += gain;
    if (c.type === "copie") this.reprises.push({ id: c.mot.id, type: "rappel", dans: REPRISE_APRES });
    son.eclat(this.combo - 1); vibrer(30);
    this.afficherCombo();
    this.eclater(c, gain);
    if (maitrise) setTimeout(() => { son.fanfare(); this.message(`<b>${c.mot.cible}</b> : maîtrisé !`); }, 250);
    setTimeout(() => this.suivant(), PAUSE_ENTRE + (maitrise ? 500 : 0));
  }

  rater(echappe) {
    const c = this.courant; c.resolu = true;
    clearTimeout(this.minuteurAide);
    this.noter(false, echappe);
    this.combo = 0; this.afficherCombo();
    this.erreursDeSuite++;
    if (!this.aRevoir.includes(c.mot.id)) this.aRevoir.push(c.mot.id);
    this.reprises.push({ id: c.mot.id, type: "reprise", dans: REPRISE_APRES + (Math.random() < .5 ? 1 : 0) });
    if (this.erreursDeSuite >= 2) this.facile();
    this.clavier.classList.add("bloque");
    if (echappe) son.echappe(); else { son.erreur(); vibrer([40, 40, 40]); c.el.classList.add("tremble"); }
    // La forme fausse disparaît : on montre la bonne, la partie corrigée en couleur (02 §1.6).
    setTimeout(() => this.afficherSaisie(true), echappe ? 0 : 380);
    setTimeout(() => { c.el.classList.add("part"); }, 1900);
    setTimeout(() => { c.el.remove(); this.courant = null; this.suivant(); }, 2500);
  }

  echapper() { this.rater(true); }

  // Deux erreurs de suite : on redonne un mot connu, sans le dire (02 §3.4).
  facile() {
    this.niveau = Math.max(0, this.niveau - .1);
    const i = this.file.findIndex(e => memoire.etat(e.id).b >= memoire.BOITE_CONNU);
    if (i > 0) this.file.unshift(this.file.splice(i, 1)[0]);
    this.erreursDeSuite = 0;
  }

  afficherCombo() {
    const el = $("#combo");
    if (this.combo >= 3) { el.textContent = "×" + this.combo; el.classList.remove("vu"); void el.offsetWidth; el.classList.add("vu"); }
    else el.classList.remove("vu");
  }

  eclater(c, gain) {
    const r = c.el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    c.el.animate([{ scale: 1 }, { scale: 1.1, opacity: 1 }, { scale: 1.35, opacity: 0 }], { duration: 220, easing: "ease-out", fill: "forwards" });
    setTimeout(() => { c.el.remove(); if (this.courant === c) this.courant = null; }, 230);
    const couleurs = ["#ffd27a", "#fff4e6", "#f08a5d", "#ffb4a2", "#ffffff"];
    for (let i = 0; i < 22; i++) {
      const p = document.createElement("div");
      p.className = "particule";
      const s = 5 + Math.random() * 9, a = Math.random() * Math.PI * 2, v = r.width * (.35 + Math.random() * .45);
      Object.assign(p.style, { width: s + "px", height: s + "px", left: cx + "px", top: cy + "px", background: couleurs[i % couleurs.length] });
      document.body.appendChild(p);
      p.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * v}px), calc(-50% + ${Math.sin(a) * v + 30}px)) scale(.2)`, opacity: 0 }],
        { duration: 500 + Math.random() * 250, easing: "cubic-bezier(.2,.8,.4,1)" }).onfinish = () => p.remove();
    }
    // Les œufs volent jusqu'au compteur.
    const cible = $("#compteur").getBoundingClientRect();
    for (let i = 0; i < gain; i++) {
      const o = document.createElement("div");
      o.className = "vol-oeuf"; o.innerHTML = oeufSVG("v" + i);
      Object.assign(o.style, { left: cx - 13 + "px", top: cy - 16 + "px" });
      document.body.appendChild(o);
      const dx = cible.left + 12 - cx, dy = cible.top + 2 - cy;
      o.animate([{ transform: "translate(0,0) scale(1.3)" }, { transform: `translate(${dx * .4}px, ${dy * .3 - 40}px) scale(1.1)`, offset: .4 },
        { transform: `translate(${dx}px, ${dy}px) scale(.8)` }], { duration: 650, delay: i * 120, easing: "ease-in", fill: "both" })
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
    ecrire("partie", {
      jour: new Date().toDateString(), file: this.file, reprises: this.reprises, temps: this.temps,
      oeufs: this.oeufs, reussis: this.reussis, combo: this.combo, comboMax: this.comboMax,
      aRevoir: this.aRevoir, maitrises: this.maitrises, niveau: this.niveau, vus: this.vus,
      courant: this.courant && !this.courant.resolu ? { id: this.courant.mot.id, type: this.courant.type } : null,
    });
  }
  restaurer(r) {
    const file = r.courant ? [r.courant, ...r.file] : r.file;
    return { ...r, file, erreursDeSuite: 0 };
  }

  terminer(abandon) {
    if (this.fini) return;
    this.fini = true;
    clearTimeout(this.minuteurAide);
    document.removeEventListener("visibilitychange", this.surVisibilite);
    $("#pause").classList.remove("actif");
    this.ciel.innerHTML = ""; this.clavier.innerHTML = "";
    $("#temps").style.background = "";
    effacer("partie");
    // Les œufs encore en vol sont comptés.
    setTimeout(() => this.surFin({
      abandon: !!abandon, reussis: this.reussis, oeufs: this.oeufs, comboMax: this.comboMax,
      aRevoir: this.aRevoir.map(id => this.parId.get(id)).filter(Boolean).slice(0, 8),
      maitrises: this.maitrises, niveau: this.niveau,
    }), abandon ? 0 : 700);
  }
}
