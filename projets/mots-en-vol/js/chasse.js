// Mode 3b « Chasse aux fautes » : une phrase lue par la voix, 1 ou 2 mots des listes y sont mal écrits.
// L'enfant touche un mot qu'il croit faux ; 3 ou 4 bulles proposent des écritures (la bonne, la fausse
// affichée et d'autres fautes plausibles, générées comme pour le mode Mot à mot).
import * as son from "./son.js";
import * as memoire from "./memoire.js";
import { lire, ecrire } from "./stockage.js";
import { Partie, echapperHTML as echapper } from "./partie.js";

const $ = s => document.querySelector(s);
const vibrer = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch { } };
const AIDE_APRES = 14000;   // sans trouver : les mots faux se signalent doucement

export class Chasse extends Partie {
  constructor(mots, opts) {
    super(mots, { ...opts, reprise: null });
    $("#jeu").classList.add("chasse");
    $("#phrase").onpointerdown = e => {
      const w = e.target.closest("[data-i]");
      if (!w || !this.courant || this.courant.bloque || this.enPause) return;
      e.preventDefault();
      this.toucherMot(+w.dataset.i, w);
    };
  }

  // Phrases jouables : tous leurs mots des listes sont déjà étudiés ; les mots piégés viennent des listes cochées.
  preparer(mots, { listes, phrases }) {
    this.phrases = new Map(phrases.map(p => [p.id, p]));
    this.listesActives = listes.actives;
    const pieges = p => p.jetons.map((j, i) => i).filter(i => p.jetons[i].mot && listes.actives.includes(this.parId.get(p.jetons[i].mot)?.liste));
    const jouables = phrases.filter(p => p.liste <= listes.enCours && pieges(p).length);
    // D'abord les phrases qui contiennent des mots du chantier (surtout ceux qui ont eu des erreurs récentes),
    // puis celles avec des mots maîtrisés (rappel) ; les mots jamais vus ne comptent pas.
    const poids = p => pieges(p).reduce((s, i) => s + memoire.interetChasse(p.jetons[i].mot), 0) + Math.random() * 2;
    return memoire.melanger(jouables).sort((a, b) => poids(b) - poids(a)).map(p => ({ id: p.id, type: "rappel" }));
  }

  suivant() {
    if (this.fini) return;
    if (this.temps <= 0) return this.terminer();
    if (!this.file.length) this.file = this.preparer(this.tousLesMots, { listes: { actives: this.listesActives, enCours: Math.max(...this.listesActives) }, phrases: [...this.phrases.values()] });
    const el = this.file.shift();
    if (!el) return this.terminer();
    son.prechargerVoix(this.file.slice(0, 3).map(e => e.id));
    this.lancer(this.phrases.get(el.id));
  }

  lancer(phrase) {
    const actifs = phrase.jetons.map((j, i) => i).filter(i => {
      const m = this.parId.get(phrase.jetons[i].mot);
      return m && this.listesActives.includes(m.liste);
    });
    // Fautes sur les mots du chantier en priorité, puis les maîtrisés ; 2 fautes quand l'enfant est à l'aise.
    const vus = actifs.filter(i => memoire.estVu(phrase.jetons[i].mot));
    const pool = memoire.melanger(vus.length ? vus : actifs).sort((a, b) => memoire.interetChasse(phrase.jetons[b].mot) - memoire.interetChasse(phrase.jetons[a].mot));
    const nb = this.niveau >= .45 && actifs.length >= 3 && pool.length >= 2 ? 2 : 1;
    const fautes = new Map(pool.slice(0, nb).map(i => {
      const fs = phrase.jetons[i].fautes;
      return [i, { faux: fs[Math.floor(Math.random() * Math.min(3, fs.length))], fini: false, choix: [] }];
    }));
    this.courant = { phrase, fautes, debut: performance.now(), bloque: false, choisi: null, toucheVides: 0 };
    this.majEtiquette();
    this.afficherPhrase();
    this.consigne();
    clearTimeout(this.minuteurAide);
    this.minuteurAide = setTimeout(() => this.indice(), AIDE_APRES);
    setTimeout(() => this.dire(), 250);
  }

  restantes() { return [...this.courant.fautes.values()].filter(f => !f.fini).length; }

  majEtiquette() {
    const n = this.restantes(), etiq = $("#etiquette");
    const debut = this.courant.fautes.size;
    etiq.textContent = n === 2 ? "2 fautes" : n === debut ? "1 faute" : "Encore 1 faute";
    etiq.classList.toggle("vu", n > 0);
  }

  consigne() {
    this.zoneBulles.innerHTML = `<p class="consigne-chasse">Touche le mot mal écrit.</p>`;
  }

  dire() {
    const c = this.courant; if (!c) return;
    const b = $("#btn-ecouter");
    b.classList.add("parle");
    son.dire(c.phrase.id, () => b.classList.remove("parle"));
  }

  afficherPhrase() {
    const c = this.courant, groupes = [];
    c.phrase.jetons.forEach((j, i) => {
      const f = c.fautes.get(i);
      let texte = j.t, cls = "";
      if (f) { texte = f.fini ? j.t : f.faux; cls = f.fini ? (f.ok ? "corrige ok" : "corrige") : ""; }
      if (c.choisi === i) cls += " choisi";
      const mot = /[\p{L}]/u.test(j.t)
        ? `<span class="mc ${cls}" data-i="${i}">${echapper(texte)}</span>`
        : `<span class="ponct">${echapper(texte)}</span>`;
      if (j.colle && groupes.length) groupes[groupes.length - 1] += mot; else groupes.push(mot);
    });
    $("#phrase").innerHTML = groupes.map(g => `<span class="groupe">${g}</span>`).join("");
  }

  toucherMot(i, el) {
    const c = this.courant, f = c.fautes.get(i);
    if (f && !f.fini) {
      // Bon mot repéré : on propose ses écritures possibles.
      son.touche(); vibrer(12);
      c.choisi = i;
      this.afficherPhrase();
      const j = c.phrase.jetons[i];
      const autres = j.fautes.filter(x => x !== f.faux);
      const nb = 2 + Math.round(this.niveau * 1.4);   // 3 ou 4 bulles
      this.dessinerBulles(memoire.melanger([j.t, f.faux, ...autres.slice(0, nb - 2)]), false, 15);
      return;
    }
    if (f?.fini) return;
    // Mot bien écrit : il tremble, pas de punition.
    son.erreur(); vibrer([30, 30]);
    el.classList.remove("tremble"); void el.offsetWidth; el.classList.add("tremble");
    this.penche();
    c.toucheVides++;
    this.niveau = Math.max(0, this.niveau - .02);
    if (c.toucheVides >= 2) this.indice();
  }

  indice() {
    const c = this.courant; if (!c) return;
    for (const [i, f] of c.fautes) if (!f.fini) $(`#phrase [data-i="${i}"]`)?.classList.add("indice");
  }

  choisir(b) {
    const c = this.courant;
    if (c.choisi === null) return;
    const i = c.choisi, j = c.phrase.jetons[i], f = c.fautes.get(i);
    f.choix.push(b.dataset.t);
    c.bloque = true;
    if (b.dataset.t === j.t) {
      son.touche(); vibrer(12);
      this.eclater(b, 12);
      this.corriger(i, !f.erreur);   // trouvé après une erreur : bien joué, mais pas d'œuf
      return;
    }
    // Erreur : la bulle fausse tremble et se ternit ; l'enfant cherche lui-même parmi les autres.
    f.erreur = true;
    son.erreur(); vibrer([40, 40, 40]);
    b.classList.add("faux");
    this.penche();
    setTimeout(() => { if (!this.fini && this.courant === c && c.choisi === i) c.bloque = false; }, 450);
  }

  corriger(i, juste) {
    const c = this.courant, f = c.fautes.get(i), id = c.phrase.jetons[i].mot;
    f.fini = true; f.ok = juste; c.choisi = null;
    const maitrise = this.noterMot(id, juste, f);
    this.afficherPhrase();
    this.majEtiquette();
    this.zoneBulles.innerHTML = "";
    if (juste) {
      this.reussis++;
      this.combo++; this.comboMax = Math.max(this.comboMax, this.combo);
      let gain = 1;
      if (this.combo >= 5 && this.combo % 5 === 0) { gain += 2; this.oeufsCombo += 2; }
      if (maitrise) { gain += 3; this.maitrises.push(this.parId.get(id).cible); }
      this.oeufs += gain;
      son.eclat(this.combo - 1); vibrer(30);
      this.afficherCombo(); this.content(); this.volerOeufs(gain);
      if (maitrise) setTimeout(() => { son.fanfare(); this.message(`<b>${echapper(this.parId.get(id).cible)}</b> : maîtrisé !`); }, 300);
    } else {
      this.combo = 0; this.afficherCombo();
      if (!this.aRevoir.includes(id)) this.aRevoir.push(id);
    }
    if (this.restantes() > 0) { c.bloque = false; this.consigne(); return; }
    // Phrase terminée : elle reste un instant à l'écran, juste (pas relue à voix haute, choix du parent).
    clearTimeout(this.minuteurAide);
    $("#phrase").classList.add("finie");
    setTimeout(() => { $("#phrase").classList.remove("finie"); if (!this.fini) { this.courant = null; this.suivant(); } }, juste ? 1400 : 1800);
  }

  noterMot(id, juste, f) {
    const ms = performance.now() - this.courant.debut;
    const rapide = ms < 12000;
    const maitrise = this.essai ? false : memoire.noter(id, juste, "rappel");
    this.niveau = Math.max(0, Math.min(1, this.niveau + (juste ? (rapide ? .04 : .02) : -.07)));
    this.vus++;
    if (this.essai) return maitrise;
    const jl = lire("journal", []);
    jl.push({ t: Date.now(), id, mode: "chasse", phrase: this.courant.phrase.id, faux: f.faux, rep: f.choix.join("|"), ok: juste, ms: Math.round(ms), niveau: +this.niveau.toFixed(3) });
    ecrire("journal", jl.slice(-4000));
    return maitrise;
  }

  sauverReprise() { }   // une chasse interrompue n'est pas reprise

  terminer(abandon) {
    $("#jeu").classList.remove("chasse");
    $("#phrase").onpointerdown = null;
    super.terminer(abandon);
  }
}
