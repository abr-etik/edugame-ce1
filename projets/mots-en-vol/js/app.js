// Mots en vol : navigation, accueil, fin de partie, collection, espace parent.
import * as son from "./son.js";
import * as memoire from "./memoire.js";
import { lire, ecrire, effacer, toutesLesCles, jour } from "./stockage.js";
import { Partie } from "./partie.js";
import { RAPACES, oeufsPourEclosion } from "./rapaces.js";
import { decorAube, oeufSVG, silhouette, iconeSon, ICONE_ENGRENAGE, ICONE_MOT, ICONE_COMBO } from "./graphismes.js";

const $ = s => document.querySelector(s);
const PARTIES_PAR_JOUR = 2;
const LISTE_PAR_DEFAUT = 13;   // listes 1 à 12 apprises, la 13 en cours (décembre 2026)

let donnees = null, partie = null;
let profil = lire("profil", null) || {
  liste: LISTE_PAR_DEFAUT, niveau: .2, nid: 6, eclos: 1, jours: {},
};
const sauverProfil = () => ecrire("profil", profil);

function partiesDuJour() {
  const j = jour();
  if (!profil.jours[j]) profil.jours = { [j]: { n: 0, bonus: 0 } };
  return profil.jours[j];
}
const partiesRestantes = () => { const p = partiesDuJour(); return Math.max(0, PARTIES_PAR_JOUR + p.bonus - p.n); };

// --- Écrans ---
function montrer(id) {
  document.querySelectorAll(".ecran").forEach(e => e.classList.toggle("actif", e.id === id));
  if (id !== "accueil" && history.state?.ecran !== id) history.pushState({ ecran: id }, "");
}

function accueil() {
  montrer("accueil");
  const besoin = oeufsPourEclosion(profil.eclos);
  $("#nid-oeuf").innerHTML = oeufSVG("nid");
  $("#nid-jauge").style.width = Math.min(100, profil.nid / besoin * 100) + "%";
  $("#nid-texte").textContent = `${profil.nid} / ${besoin}`;
  $("#btn-son").innerHTML = iconeSon(son.sonActif());
  $("#btn-parent").innerHTML = ICONE_ENGRENAGE;
  $("#nb-rapaces").textContent = `${profil.eclos} / ${RAPACES.length}`;
  $(".ico-plume").innerHTML = silhouette("faucon", "#4a2330");
  $(".ico-plume").style.cssText = "width:26px;height:36px";
  const reprise = lire("partie", null);
  const reste = partiesRestantes();
  const b = $("#btn-jouer");
  if (reprise) { $("#btn-jouer-txt").textContent = "Continuer"; b.disabled = false; }
  else if (reste > 0) { $("#btn-jouer-txt").textContent = "Jouer"; b.disabled = false; }
  else { $("#btn-jouer-txt").textContent = "À demain !"; b.disabled = true; }
  const total = PARTIES_PAR_JOUR + partiesDuJour().bonus;
  $("#pastilles").innerHTML = reprise ? "" : Array.from({ length: total }, (_, i) => `<i class="${i < reste ? "" : "vide"}"></i>`).join("");
}

function jouer() {
  son.deverrouiller();
  const reprise = lire("partie", null);
  if (!reprise) {
    if (partiesRestantes() <= 0) return;
    partiesDuJour().n++; sauverProfil();
  }
  montrer("jeu");
  son.musique(true);
  partie = new Partie(donnees.mots, {
    listeEnCours: profil.liste,
    niveau: Math.max(0, profil.niveau - .1),   // échauffement : un cran en dessous
    reprise, surFin: fin,
  });
}

function fin(r) {
  partie = null;
  son.musique(false);
  if (r.abandon) { profil.niveau = r.niveau; sauverProfil(); return accueil(); }
  profil.niveau = r.niveau;
  profil.nid += r.oeufs;
  const eclosions = [];
  while (profil.eclos < RAPACES.length && profil.nid >= oeufsPourEclosion(profil.eclos)) {
    profil.nid -= oeufsPourEclosion(profil.eclos);
    eclosions.push(RAPACES[profil.eclos]);
    profil.eclos++;
  }
  sauverProfil();
  montrer("fin");
  $("#chiffres").innerHTML = [
    [ICONE_MOT, r.reussis, "mots"], [oeufSVG("f"), r.oeufs, "œufs"], [ICONE_COMBO, r.comboMax, "combo"],
  ].map(([ico, n, t]) => `<div class="chiffre"><span class="ico">${ico}</span>${n}<small>${t}</small></div>`).join("");
  const besoin = oeufsPourEclosion(profil.eclos);
  $("#ligne-forte").innerHTML = r.maitrises.length
    ? `${r.maitrises.length === 1 ? "1 mot maîtrisé" : r.maitrises.length + " mots maîtrisés"} !`
    : eclosions.length ? "" : `Prochain rapace : encore ${besoin - profil.nid} œufs`;
  $("#eclosion").innerHTML = eclosions.length ? `<div class="oeuf-eclot">${oeufSVG("e")}</div>
    <div class="rapace">${silhouette(eclosions[0].forme, "#fff4e6")}</div><div class="nom">${eclosions[0].nom} !</div>` : "";
  if (eclosions.length) { setTimeout(son.craquement, 300); setTimeout(son.fanfare, 1300); }
  $("#revoir").innerHTML = r.aRevoir.length
    ? `<h3>À revoir, ils reviendront bientôt</h3>` + r.aRevoir.map(m =>
      `<span class="puce">${m.pre ? `<small>${m.pre} </small>` : ""}${m.cible}${m.post ? `<small> ${m.post}</small>` : ""}</span>`).join("")
    : "";
  $("#btn-fin").textContent = "Accueil";
}

function collection() {
  montrer("collection");
  $("#grille").innerHTML = RAPACES.map((r, i) => i < profil.eclos
    ? `<button class="case-rapace" data-i="${i}">${silhouette(r.forme, "#fff4e6")}<span>${r.nom}</span></button>`
    : `<div class="case-rapace cache">${oeufSVG("g" + i)}<span>?</span></div>`).join("");
}

function fiche(i) {
  const r = RAPACES[i], f = $("#fiche");
  f.innerHTML = `<div class="carte">${silhouette(r.forme, "#fff4e6")}<h3>${r.nom}</h3><p class="latin">${r.latin}</p><p>${r.fait}</p></div>`;
  f.classList.add("actif");
  f.onclick = () => f.classList.remove("actif");
}

// --- Espace parent (derrière une barrière : appui long, puis une multiplication) ---
function barriere() {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4), juste = a * b;
  const choix = memoire.melanger([juste, juste + a, juste - b]);
  $("#barriere-q").textContent = `${a} × ${b} = ?`;
  $("#barriere-choix").innerHTML = choix.map(c => `<button data-v="${c}">${c}</button>`).join("");
  $("#barriere").classList.add("actif");
  $("#barriere-choix").onclick = e => {
    const v = e.target.dataset.v; if (!v) return;
    $("#barriere").classList.remove("actif");
    if (+v === juste) espaceParent();
  };
}

function espaceParent() {
  montrer("parent");
  const mots = donnees.mots, etats = memoire.tousLesEtats();
  const bil = memoire.bilan(mots, profil.liste);
  const p = partiesDuJour();
  const fragiles = mots.filter(m => etats[m.id]?.err > 0 && m.liste <= profil.liste)
    .sort((a, b) => (etats[b.id].err - etats[b.id].b) - (etats[a.id].err - etats[a.id].b)).slice(0, 15);
  const options = Object.entries(donnees.titres).map(([n, t]) =>
    `<option value="${n}" ${+n === profil.liste ? "selected" : ""}>Liste ${n} : ${t}</option>`).join("");
  const journal = lire("journal", []);
  $("#parent-corps").innerHTML = `
  <div class="bloc"><h3>Liste de la semaine</h3>
    <p>Les mots de la liste choisie sont nouveaux : ils sont d'abord montrés, puis demandés. Les listes précédentes passent en révision.</p>
    <div class="ligne"><select id="p-liste">${options}</select><button class="btn-p" id="p-declencher">Déclencher</button></div>
    <p id="p-liste-msg"></p></div>
  <div class="bloc"><h3>Aujourd'hui</h3>
    <p>Parties jouées : ${p.n} sur ${PARTIES_PAR_JOUR + p.bonus}.</p>
    <div class="ligne"><button class="btn-p" id="p-bonus">Offrir une partie de plus</button></div></div>
  <div class="bloc"><h3>Progrès (listes 1 à ${profil.liste})</h3>
    <table><tr><td>Maîtrisés</td><td><b>${bil.maitrise}</b></td></tr><tr><td>Connus</td><td><b>${bil.connu}</b></td></tr>
    <tr><td>En cours</td><td><b>${bil.encours}</b></td></tr><tr><td>Pas encore vus</td><td><b>${bil.jamais}</b></td></tr></table>
    <p>Rapaces éclos : ${profil.eclos} sur ${RAPACES.length}. Niveau de vitesse : ${Math.round(profil.niveau * 100)} %.</p></div>
  <div class="bloc"><h3>Mots fragiles</h3>
    ${fragiles.length ? `<p>${fragiles.map(m => `<b>${m.cible}</b> (${etats[m.id].err} erreur${etats[m.id].err > 1 ? "s" : ""})`).join(", ")}</p>
    <p>Idée : lui faire écrire ces mots à la main, en cursive.</p>` : "<p>Aucun pour l'instant.</p>"}</div>
  <div class="bloc"><h3>Sauvegarde et journal</h3>
    <p>${journal.length} réponses enregistrées. Le fichier contient la progression et le détail de chaque réponse.</p>
    <div class="ligne"><button class="btn-p" id="p-export">Exporter</button>
    <label class="btn-p" style="background:#fff;color:#2b2430;border:1px solid #c9bcc6">Restaurer<input type="file" id="p-import" accept=".json" hidden></label></div></div>
  <div class="bloc"><h3>Tout effacer</h3><div class="ligne"><button class="btn-p" id="p-raz" style="background:#a33">Remettre à zéro</button></div></div>`;
  $("#p-declencher").onclick = () => {
    profil.liste = +$("#p-liste").value; sauverProfil();
    $("#p-liste-msg").textContent = `Liste ${profil.liste} déclenchée.`;
  };
  $("#p-bonus").onclick = () => { partiesDuJour().bonus++; sauverProfil(); espaceParent(); };
  $("#p-export").onclick = () => {
    const tout = Object.fromEntries(toutesLesCles().map(k => [k, lire(k)]));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: "mots-en-vol", date: new Date().toISOString(), donnees: tout }, null, 1)], { type: "application/json" }));
    a.download = `mots-en-vol-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  };
  $("#p-import").onchange = async e => {
    try {
      const f = JSON.parse(await e.target.files[0].text());
      if (f.app !== "mots-en-vol") throw 0;
      if (!confirm("Remplacer la progression actuelle par ce fichier ?")) return;
      for (const [k, v] of Object.entries(f.donnees)) ecrire(k, v);
      location.reload();
    } catch { alert("Fichier non reconnu."); }
  };
  $("#p-raz").onclick = () => {
    if (!confirm("Effacer toute la progression ?")) return;
    toutesLesCles().forEach(effacer); location.reload();
  };
}

// --- Démarrage ---
async function demarrer() {
  $("#decor").innerHTML = decorAube();
  donnees = await (await fetch("data/mots.json")).json();
  $("#btn-jouer").onclick = jouer;
  $("#btn-son").onclick = () => { son.deverrouiller(); son.basculerSon(); $("#btn-son").innerHTML = iconeSon(son.sonActif()); };
  $("#btn-collection").onclick = collection;
  $("#grille").onclick = e => { const b = e.target.closest("[data-i]"); if (b) fiche(+b.dataset.i); };
  $("#btn-retour-col").onclick = () => history.back();
  $("#btn-retour-par").onclick = () => history.back();
  $("#btn-fin").onclick = () => history.back();
  $("#barriere-annuler").onclick = () => $("#barriere").classList.remove("actif");
  // Appui long (1,5 s) sur l'engrenage pour ouvrir l'espace parent.
  let appui;
  $("#btn-parent").onpointerdown = () => { appui = setTimeout(barriere, 1500); };
  ["pointerup", "pointerleave", "pointercancel"].forEach(ev => $("#btn-parent").addEventListener(ev, () => clearTimeout(appui)));
  // Le geste retour ne quitte jamais une partie : il la met en pause (03 §10).
  window.addEventListener("popstate", () => {
    if (partie && !partie.fini) { history.pushState({ ecran: "jeu" }, ""); partie.pause(); return; }
    $("#fiche").classList.remove("actif");
    accueil();
  });
  document.addEventListener("pointerdown", () => son.deverrouiller(), { once: true });
  sauverProfil();
  accueil();
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js");
}

demarrer();
