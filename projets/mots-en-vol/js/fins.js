// Mode « Ce qu'on n'entend pas » : la fin muette d'un mot, dans une phrase lue par la voix.
// Deux sortes de trous : un accord (s, x, nt, e…), avec le mot qui commande en bleu ;
// une lettre muette (t, d, s…), avec un mot de la même famille pour l'entendre.
// Les bulles ne portent que des fins de mots : aucun mot mal écrit n'est montré en entier.
import * as son from "./son.js";
import * as memoire from "./memoire.js";
import { lire, ecrire } from "./stockage.js";
import { Partie, echapperHTML as echapper } from "./partie.js";

const $ = s => document.querySelector(s);
const vibrer = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch { } };
const etiquetteFin = f => f ? "-" + f : "rien";

export class Fins extends Partie {
  constructor(mots, opts) {
    super(mots, { ...opts, reprise: null });
    $("#jeu").classList.add("chasse", "fins");
    $("#phrase").onpointerdown = e => {
      const w = e.target.closest("[data-i]");
      const c = this.courant;
      if (!w || !c || c.bloque || this.enPause) return;
      const i = +w.dataset.i, t = c.trous.get(i);
      if (t && !t.fini && i !== c.actif) { e.preventDefault(); son.touche(); this.activer(i); }
    };
  }

  preparer(mots, { listes, fins, familles }) {
    this.toutes = fins; this.familles = familles; this.listesCours = listes;
    const jouables = fins.filter(f => f.liste <= Math.max(1, listes.enCours));
    return memoire.melanger(jouables.slice()).map(f => ({ id: f.id }));
  }

  suivant() {
    if (this.fini) return;
    if (this.temps <= 0) return this.terminer();
    if (!this.file.length) this.file = this.preparer(this.tousLesMots, { listes: this.listesCours, fins: this.toutes, familles: this.familles });
    const el = this.file.shift();
    if (!el) return this.terminer();
    son.prechargerVoix(this.file.slice(0, 3).map(e => e.id));
    this.lancer(this.toutes.find(f => f.id === el.id));
  }

  lancer(phrase) {
    const trous = new Map(phrase.jetons.map((j, i) => [j, i]).filter(([j]) => "fin" in j).map(([, i]) => [i, { fini: false, choix: [] }]));
    this.courant = { phrase, trous, actif: null, debut: performance.now(), bloque: false };
    const fam = [...trous.keys()].map(i => phrase.jetons[i].famille).filter(Boolean);
    son.prechargerVoix([phrase.id, ...fam.map(f => "fa-" + this.familles[f])]);
    this.activer([...trous.keys()][0], true);
  }

  restantes() { return [...this.courant.trous.values()].filter(t => !t.fini).length; }

  majEtiquette() {
    const n = this.restantes(), total = this.courant.trous.size, etiq = $("#etiquette");
    etiq.textContent = n === total ? (n === 2 ? "2 fins à trouver" : "1 fin à trouver") : "Encore 1 fin";
    etiq.classList.toggle("vu", n > 0);
  }

  // Le trou actif : surligné, son indice affiché (et dit), ses bulles posées.
  activer(i, debut) {
    const c = this.courant, j = c.phrase.jetons[i];
    c.actif = i;
    this.majEtiquette();
    this.afficherPhrase();
    this.afficherAide();
    const nb = 2 + Math.round(this.niveau * 1.4);   // 3 ou 4 bulles
    const choix = memoire.melanger([j.fin, ...j.choix.slice(1, nb)]);
    this.dessinerBulles(choix.map(etiquetteFin), false, 22);
    // « Rien » : pas de lettres dans la bulle (on les prendrait pour une fin à écrire),
    // mais une case vide, la même que le trou de la phrase : on la laisse vide.
    const vide = this.zoneBulles.querySelector('[data-t="rien"] span');
    if (vide) { vide.innerHTML = '<i class="fin-vide"></i>'; vide.parentElement.setAttribute("aria-label", "rien à ajouter"); }
    c.bloque = false;
    if (debut) setTimeout(() => this.dire(), 250);
    else if (j.famille) this.direFamille();
  }

  dire() {
    const c = this.courant; if (!c) return;
    const b = $("#btn-ecouter");
    b.classList.add("parle");
    son.dire(c.phrase.id, () => { b.classList.remove("parle"); if (this.courant === c) this.direFamille(); });
  }

  // Indice « Sa famille » : le mot est aussi dit, pour que l'enfant entende la lettre.
  direFamille() {
    const c = this.courant, j = c?.phrase.jetons[c.actif];
    if (j?.famille && !c.trous.get(c.actif).fini) setTimeout(() => { if (this.courant === c) son.dire("fa-" + this.familles[j.famille]); }, 250);
  }

  afficherAide() {
    const c = this.courant, j = c.actif !== null ? c.phrase.jetons[c.actif] : null;
    const el = $("#aide-fin");
    if (!j) { el.innerHTML = ""; return; }
    el.innerHTML = j.famille
      ? `<div class="indice-fam">Sa famille : <span class="ecriture">${echapper(j.famille)}</span></div>`
      : `<div class="indice-fam bleu">Qui commande ? <span class="ecriture cmd">${echapper(j.cmd)}</span> → ${echapper(j.aide)}</div>`;
  }

  afficherPhrase() {
    const c = this.courant, groupes = [];
    const j0 = c.actif !== null ? c.phrase.jetons[c.actif] : null;
    const cmd = new Set(j0?.cmdI || []);
    c.phrase.jetons.forEach((j, i) => {
      const t = c.trous.get(i);
      let html, cls = cmd.has(i) ? "cmd" : "";
      if (t) {
        const fin = t.fini ? `<span class="fin-ok">${echapper(j.fin)}</span>` : `<span class="fin-trou"></span>`;
        if (i === c.actif && !t.fini) cls += " choisi";
        html = `<span class="mc ${cls}" data-i="${i}">${echapper(j.t)}${fin}</span>`;
      } else html = `<span class="mc ${cls}">${echapper(j.t)}</span>`;
      if (j.colle && groupes.length) groupes[groupes.length - 1] += html; else groupes.push(html);
    });
    $("#phrase").innerHTML = groupes.map(g => `<span class="groupe">${g}</span>`).join("");
  }

  choisir(b) {
    const c = this.courant;
    if (c.actif === null) return;
    const i = c.actif, j = c.phrase.jetons[i], t = c.trous.get(i), bon = etiquetteFin(j.fin);
    t.choix.push(b.dataset.t);
    c.bloque = true;
    if (b.dataset.t === bon) {
      son.touche(); vibrer(12);
      this.eclater(b, 12);
      this.terminerTrou(i, true);
      return;
    }
    // Erreur : la bonne fin s'allume puis se pose ; l'indice reste affiché pour comprendre.
    son.erreur(); vibrer([40, 40, 40]);
    b.classList.add("faux");
    this.penche();
    const bonne = [...this.zoneBulles.children].find(x => x.dataset.t === bon);
    bonne?.classList.add("indice");
    setTimeout(() => { if (this.fini) return; if (bonne) this.eclater(bonne, 6); this.terminerTrou(i, false); }, 1300);
  }

  terminerTrou(i, juste) {
    const c = this.courant, t = c.trous.get(i), j = c.phrase.jetons[i];
    t.fini = true; t.ok = juste;
    // Seules les lettres muettes d'un mot des listes comptent pour la mémoire de ce mot.
    const maitrise = j.mot && j.famille ? this.noterMot(j.mot, juste, t) : (this.journal(j, juste, t), false);
    this.zoneBulles.innerHTML = "";
    if (juste) {
      this.reussis++;
      this.combo++; this.comboMax = Math.max(this.comboMax, this.combo);
      let gain = 1;
      if (this.combo >= 5 && this.combo % 5 === 0) { gain += 2; this.oeufsCombo += 2; }
      if (maitrise) { gain += 3; this.maitrises.push(this.parId.get(j.mot).cible); }
      this.oeufs += gain;
      son.eclat(this.combo - 1); vibrer(30);
      this.afficherCombo(); this.content(); this.volerOeufs(gain);
    } else {
      this.combo = 0; this.afficherCombo();
      if (j.mot && !this.aRevoir.includes(j.mot)) this.aRevoir.push(j.mot);
    }
    const suivant = [...c.trous.entries()].find(([, x]) => !x.fini)?.[0];
    if (suivant !== undefined) {
      c.actif = null; this.afficherPhrase(); this.majEtiquette();
      setTimeout(() => { if (!this.fini && this.courant === c) this.activer(suivant); }, juste ? 450 : 1400);
      return;
    }
    // Phrase complète : elle reste un instant à l'écran (pas relue à voix haute, choix du parent).
    const garderAide = !juste;
    c.actif = null; this.afficherPhrase(); this.majEtiquette();
    if (!garderAide) this.afficherAide();
    setTimeout(() => { $("#aide-fin").innerHTML = ""; if (!this.fini) { this.courant = null; this.suivant(); } }, juste ? 1400 : 2100);
  }

  noterMot(id, juste, t) {
    const ms = performance.now() - this.courant.debut;
    const maitrise = this.essai ? false : memoire.noter(id, juste, "rappel", ms < 9000);
    this.majNiveau(juste, ms);
    this.journal(this.courant.phrase.jetons[this.courant.actif ?? 0], juste, t, id, ms);
    return maitrise;
  }

  majNiveau(juste, ms) {
    this.niveau = Math.max(0, Math.min(1, this.niveau + (juste ? (ms < 9000 ? .04 : .02) : -.07)));
    this.vus++;
  }

  journal(j, juste, t, id, ms) {
    if (id === undefined) this.majNiveau(juste, performance.now() - this.courant.debut);
    if (this.essai) return;
    const jl = lire("journal", []);
    jl.push({ t: Date.now(), id: id || null, mode: "fins", phrase: this.courant.phrase.id, fin: j.fin, rep: t.choix.join("|"), ok: juste, niveau: +this.niveau.toFixed(3) });
    ecrire("journal", jl.slice(-4000));
  }

  sauverReprise() { }

  terminer(abandon) {
    $("#jeu").classList.remove("chasse", "fins");
    $("#phrase").onpointerdown = null;
    $("#aide-fin").innerHTML = "";
    super.terminer(abandon);
  }
}
