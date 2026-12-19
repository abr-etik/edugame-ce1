// Mots en vol : navigation, accueil, fin de partie (le nid), couvoir, carte des territoires, espace parent.
import * as son from "./son.js";
import * as memoire from "./memoire.js";
import { lire, ecrire, effacer, toutesLesCles, jour, listeProfils, profilActif, lireDe, joueurChoisi, oublierJoueur,
  choisirProfil, creerProfil, renommerProfil, supprimerProfilActif, copierProgression } from "./stockage.js";
import { Partie, echapperHTML } from "./partie.js";
import { Chasse } from "./chasse.js";
import { Fins } from "./fins.js";
import { RAPACES, TERRITOIRES, RARETES, OFFERT, parId, prix, planche, vignette, territoire } from "./rapaces.js";
import { oeufSVG, plumeSVG, nidSVG, silhouette, iconeSon, ICONE_ENGRENAGE } from "./graphismes.js";

const $ = s => document.querySelector(s);
const PARTIES_PAR_SEANCE = 2;
const DUREE_SEANCE = 5 * 3600 * 1000;   // 2 parties toutes les 5 heures
const LISTE_PAR_DEFAUT = 13;   // listes 1 à 12 apprises, la 13 en cours (décembre 2026)

let donnees = null, partie = null;
let profil = lire("profil", null) || {};
profil = {
  liste: LISTE_PAR_DEFAUT, niveau: .2, oeufs: 0, plumes: 0, possedes: [OFFERT], compagnon: OFFERT,
  cible: null, territoires: ["jardins"], prenom: "", mode: "auto", nbSeances: 0, ...profil,
};
// Listes hebdomadaires cochées par le parent ; la plus récente est « en cours » (ses mots sont présentés).
if (!Array.isArray(profil.listes)) profil.listes = Array.from({ length: profil.liste }, (_, i) => i + 1);
const listes = () => ({ actives: profil.listes, enCours: Math.max(0, ...profil.listes) });
if (profilActif()) profil.prenom = profilActif().nom;   // le prénom vient de la liste des profils
if (profil.nid !== undefined) { profil.oeufs += profil.nid; delete profil.nid; delete profil.eclos; }  // profil de la V1
const sauverProfil = () => ecrire("profil", profil);

// Séance : 2 parties, puis 5 h de repos comptées à partir de la fin de la 2e partie (« repos »).
// Une séance laissée en plan (1 seule partie jouée) se ferme 5 h après son début.
// Chaque séance compte à part pour la progression (un mot monte d'un cran par séance au plus).
delete profil.jours;
function seance() {
  const s = profil.seance, depuis = s && (s.repos || s.debut);
  if (!s || (depuis && Date.now() - depuis >= DUREE_SEANCE)) profil.seance = { debut: null, repos: null, n: 0, bonus: 0 };
  return profil.seance;
}
// Fin d'une partie : si c'était la dernière de la séance, le compte à rebours de 5 h démarre.
function finirPartieSeance() {
  const s = seance();
  if (partiesRestantes() === 0) { s.repos = Date.now(); sauverProfil(); }
}
function commencerSeance() {
  const s = seance();
  if (!s.debut) { s.debut = Date.now(); profil.nbSeances = (profil.nbSeances || 0) + 1; }
  memoire.definirSeance(s.debut);
}
const partiesRestantes = () => { const p = seance(); return Math.max(0, PARTIES_PAR_SEANCE + p.bonus - p.n); };
const texteParties = n => n === 0 ? "c'était la dernière pour l'instant" : n === 1 ? "encore 1 partie" : `encore ${n} parties`;
// « dans 3 h », « dans 40 min » : temps avant la prochaine séance.
function attente() {
  const s = seance();
  if (!s.repos) { s.repos = Date.now(); sauverProfil(); }   // dernière partie abandonnée en route
  const ms = Math.max(0, s.repos + DUREE_SEANCE - Date.now()), min = Math.ceil(ms / 60000);
  return { ms, txt: min > 60 ? `dans ${Math.ceil(min / 60)} h` : `dans ${min} min` };
}
let minuteur = null;
const compteur = (svg, n) => `${svg}<span>${n}</span>`;
const possede = id => profil.possedes.includes(id);
const ouvert = t => profil.territoires.includes(t);

// --- Écrans ---
function montrer(id) {
  document.querySelectorAll(".ecran").forEach(e => e.classList.toggle("actif", e.id === id));
  if (id !== "accueil" && history.state?.ecran !== id) history.pushState({ ecran: id }, "");
}

function accueil() {
  montrer("accueil");
  if (aAnnoncer.length) setTimeout(() => { if ($("#accueil").classList.contains("actif")) annoncerTerritoires(); }, 400);
  $("#btn-son").innerHTML = iconeSon(son.sonActif());
  $("#btn-parent").innerHTML = ICONE_ENGRENAGE;
  $("#acc-oeufs").innerHTML = compteur(oeufSVG("a"), profil.oeufs);
  $("#acc-plumes").innerHTML = compteur(plumeSVG(), profil.plumes);
  $("#ico-couvoir").innerHTML = oeufSVG("t");
  $("#salut-titre").textContent = profil.prenom ? `Salut ${profil.prenom} !` : "Salut !";
  // Progrès de la liste en cours.
  const etats = memoire.tousLesEtats();
  const enCours = listes().enCours;
  const liste = donnees.mots.filter(m => m.liste === enCours);
  const vus = liste.filter(m => etats[m.id]?.vu > 0).length;
  const maitrises = liste.filter(m => (etats[m.id]?.b || 0) >= memoire.BOITE_MAITRISE).length;
  // Pas de « mots à revoir » ici : l'enfant n'y peut rien, le jeu les ramène tout seul.
  $("#salut-sous").innerHTML = (enCours ? `Liste ${enCours}` : "Aucune liste") + (profil.test ? ' · <b class="badge-test">mode test</b>' : "");
  $("#b-decouverts").style.width = (vus / Math.max(1, liste.length) * 100) + "%";
  $("#b-maitrises").style.width = (maitrises / Math.max(1, liste.length) * 100) + "%";
  $("#n-decouverts").textContent = `${vus}/${liste.length}`;
  $("#n-maitrises").textContent = `${maitrises}/${liste.length}`;
  const k = parId[profil.compagnon];
  $("#compagnon").src = planche(k);
  $("#compagnon-nom").textContent = k.nom;
  $("#compagnon-fait").textContent = k.fait;
  const reprise = lire("partie", null), reste = partiesRestantes(), b = $("#btn-jouer");
  if (reprise) { $("#btn-jouer-txt").textContent = "Continuer"; $("#btn-jouer-sous").textContent = "ta partie t'attend"; b.disabled = false; }
  else if (reste > 0) { $("#btn-jouer-txt").textContent = "Jouer"; $("#btn-jouer-sous").textContent = modeDuJeu() === "mots" ? texteParties(reste) : NOMS_JEUX[modeDuJeu()].toLowerCase(); b.disabled = false; }
  else {
    const a = attente();
    $("#btn-jouer-txt").textContent = "Reviens " + a.txt; $("#btn-jouer-sous").textContent = "tes rapaces se reposent"; b.disabled = true;
    clearTimeout(minuteur);   // réactive le bouton tout seul, à la minute près
    minuteur = setTimeout(() => { if ($("#accueil").classList.contains("actif")) accueil(); }, Math.min(a.ms, 60000) + 500);
  }
}

// Jeu de la prochaine partie. Automatique : « Mot à mot » d'abord ; une partie sur deux, dès que
// 8 mots des listes cochées sont connus, la chasse aux fautes ou « Ce qu'on n'entend pas » (une séance l'un,
// une séance l'autre). Le parent peut forcer un jeu.
const SEUIL_CHASSE = 8;
const JEUX = { mots: Partie, chasse: Chasse, fins: Fins };
const NOMS_JEUX = { mots: "Mot à mot", chasse: "Chasse aux fautes", fins: "Ce qu'on n'entend pas" };
function modeDuJeu() {
  if (JEUX[profil.mode]) return profil.mode;
  const connus = donnees.mots.filter(m => profil.listes.includes(m.liste) && ["connu", "maitrise"].includes(memoire.stade(m.id))).length;
  if (connus < SEUIL_CHASSE || seance().n % 2 === 0) return "mots";
  return profil.nbSeances % 2 ? "chasse" : "fins";
}

function jouer() {
  son.deverrouiller();
  const reprise = lire("partie", null);
  const mode = reprise ? "mots" : modeDuJeu();
  if (!reprise) {
    if (partiesRestantes() <= 0) return accueil();
    commencerSeance(); seance().n++; sauverProfil();
  } else commencerSeance();
  montrer("jeu");
  son.musique(true);
  partie = new JEUX[mode](donnees.mots, {
    listes: listes(), phrases: donnees.phrases, fins: donnees.fins, familles: donnees.familles,
    niveau: Math.max(0, profil.niveau - .1),   // échauffement : un cran en dessous
    compagnon: vignette(parId[profil.compagnon]),
    fond: planche(parId[profil.compagnon]),
    reprise, surFin: fin,
  });
}

// Partie d'essai lancée par le parent : ni statistiques, ni œufs, ni partie de la séance décomptée.
function essayer(mode) {
  son.deverrouiller();
  montrer("jeu");
  son.musique(true);
  partie = new JEUX[mode](donnees.mots, {
    listes: listes(), phrases: donnees.phrases, fins: donnees.fins, familles: donnees.familles, niveau: profil.niveau, essai: true,
    compagnon: vignette(parId[profil.compagnon]), fond: planche(parId[profil.compagnon]),
    surFin: () => { partie = null; son.musique(false); espaceParent(); },
  });
}

// L'oiseau dont le nid se remplit : celui choisi au couvoir, sinon le moins cher disponible.
function cibleCourante() {
  if (profil.cible && !possede(profil.cible)) return parId[profil.cible];
  return RAPACES.filter(r => !possede(r.id) && r.img && ouvert(r.t)).sort((a, b) => prix(a) - prix(b))[0] || null;
}

// --- Fin de partie : le nid se remplit, ploc, ploc, ploc ---
function fin(r) {
  partie = null;
  son.musique(false);
  profil.niveau = r.niveau;
  if (r.abandon) { sauverProfil(); return accueil(); }
  const plumes = Math.floor(r.reussis / 5) + 3 * r.maitrises.length;
  const avant = profil.oeufs;
  profil.oeufs += r.oeufs; profil.plumes += plumes;
  aAnnoncer.push(...debloquerTerritoires());
  sauverProfil();
  montrer("fin");
  const cible = cibleCourante();
  const P = cible ? prix(cible) : Math.max(10, r.oeufs);
  const dejaLa = cible ? Math.min(avant, P) : 0;
  const neufs = Math.min(dejaLa + r.oeufs, P) - dejaLa;
  const plein = cible && profil.oeufs >= P;
  $("#fin-titre").textContent = r.reussis ? (profil.prenom ? `Bravo ${profil.prenom} !` : "Bravo !") : "Bien essayé !";
  $("#fin-sous").innerHTML = cible ? `Le nid de la couvée : <b>${cible.nom}</b>` : "Tes œufs de la partie";
  $("#nid").innerHTML = nidSVG(P);
  const places = [...$("#nid").querySelectorAll(".place")];
  places.slice(0, dejaLa).forEach(p => p.classList.add("plein"));
  $("#fin-etat").innerHTML = "";
  neufs && places.slice(dejaLa, dejaLa + neufs).forEach((p, i) => setTimeout(() => {
    p.classList.add("plein", "neuf", "ploc");
    son.oeufArrive();
    if (i === neufs - 1) etatDuNid();
  }, 700 + i * Math.max(90, Math.min(220, 2400 / neufs))));
  const etatDuNid = () => {
    $("#fin-etat").innerHTML = !cible ? "" : plein ? "Le nid est plein ! 🎉" : `Plus que <b>${P - profil.oeufs}</b> œuf${P - profil.oeufs > 1 ? "s" : ""} !`;
    if (plein) son.fanfare();
  };
  if (!neufs) etatDuNid();
  // Nouveau territoire : annoncé une fois les œufs posés dans le nid (ou plus tard, à l'accueil).
  if (aAnnoncer.length) setTimeout(() => { if ($("#fin").classList.contains("actif")) annoncerTerritoires(); },
    700 + neufs * Math.max(90, Math.min(220, 2400 / Math.max(1, neufs))) + 1200);
  $("#puces").innerHTML = [
    `<span class="puce">✅ ${r.reussis} mot${r.reussis > 1 ? "s" : ""}</span>`,
    `<span class="puce oeufs">${oeufSVG("p1")} +${r.oeufs}</span>`,
    `<span class="puce plumes">${plumeSVG()} +${plumes}</span>`,
    r.maitrises.length ? `<span class="puce">⭐ ${r.maitrises.length} maîtrisé${r.maitrises.length > 1 ? "s" : ""}</span>` : "",
  ].join("");
  finirPartieSeance();
  const reste = partiesRestantes();
  if (plein) {
    $("#btn-fin-txt").textContent = "Faire éclore !"; $("#btn-fin-sous").textContent = cible.nom;
    $("#btn-fin").onclick = () => couvoir(cible.id);
  } else if (reste > 0) {
    $("#btn-fin-txt").textContent = "Rejouer"; $("#btn-fin-sous").textContent = texteParties(reste);
    $("#btn-fin").onclick = jouer;
  } else {
    $("#btn-fin-txt").textContent = "Reviens dans 5 h"; $("#btn-fin-sous").textContent = "tes rapaces vont se reposer";
    $("#btn-fin").onclick = () => history.back();
  }
  $("#btn-fin-accueil").style.display = plein || reste > 0 ? "" : "none";
}

// --- Couvoir : la liste des rapaces ; une fiche s'ouvre au toucher pour l'éclore ou le prendre comme compagnon ---
let selection = null;
const cache = x => !ouvert(x.t) && !possede(x.id);   // territoire pas encore découvert : rapace masqué

function couvoir(id, ouvrir = true, terr = null) {
  montrer("couvoir");
  dessinerCouvoir();
  if (terr) $(`#grille [data-sec="${terr}"]`)?.scrollIntoView({ block: "start" });
  else if (id) $(`#grille [data-id="${id}"]`)?.scrollIntoView({ block: "center" });
  else $("#grille").scrollTop = 0;
  if (id && ouvrir) ouvrirFiche(id);
}

function vignetteHTML(r, ombre) {
  return r.img && !ombre ? `<img src="${vignette(r)}" alt="">` : silhouette(r.forme, "#c9bfae");
}

function dessinerCouvoir() {
  $("#couv-oeufs").innerHTML = compteur(oeufSVG("k"), profil.oeufs);
  // En haut, « Mes rapaces » : le compagnon en grand, puis les autres rapaces éclos.
  // Ensuite, une section par territoire avec les rapaces qui restent à faire éclore.
  const g = $("#grille"), haut = g.scrollTop;
  const comp = parId[profil.compagnon];
  const miens = RAPACES.filter(x => possede(x.id) && x.id !== comp.id);
  const voliere = `<h3 class="section-terr section-miens">🪺 Mes rapaces <small>${profil.possedes.length} / ${RAPACES.length}</small></h3>
    <button class="fiche-compagnon" data-id="${comp.id}"><span class="vignette"><img src="${vignette(comp)}" alt=""></span>
      <span class="txt"><span class="titre-comp">⭐ Mon compagnon</span><b>${comp.nom}</b><small>il joue avec toi</small></span></button>
    ${miens.length ? `<div class="grille-terr">${miens.map(x => `<button class="fiche a-moi" data-id="${x.id}">
      <span class="gemme" style="background:${RARETES[x.r].couleur}"></span><span class="vignette">${vignetteHTML(x)}</span>
      <span class="nom">${x.nom}</span><span class="prix">✔ éclos</span></button>`).join("")}</div>`
      : `<p class="couv-vide">Fais éclore un œuf pour agrandir ta famille de rapaces !</p>`}`;
  g.innerHTML = voliere + TERRITOIRES.map(t => {
    const restants = RAPACES.filter(x => x.t === t.id && !possede(x.id));
    const fiches = restants.map(x => {
      const c = cache(x);
      const badge = x.id === profil.cible ? "Je le couve" : "";
      return `<button class="fiche a-eclore ${x.img || c ? "" : "bientot"} ${c ? "masquee" : ""}" data-id="${x.id}">
        ${c ? "" : `<span class="gemme" style="background:${RARETES[x.r].couleur}"></span>`}${badge ? `<span class="badge couve">${badge}</span>` : ""}
        <span class="vignette">${vignetteHTML(x, c)}</span><span class="nom">${c ? "?" : x.nom}</span>
        <span class="prix">${c ? "🔒" : x.img ? oeufSVG("f" + x.id) + (x.id === profil.cible ? `${Math.min(profil.oeufs, prix(x))}/${prix(x)}` : prix(x)) : "bientôt"}</span></button>`;
    }).join("");
    const ferme = !ouvert(t.id);
    return `<h3 class="section-terr ${ferme ? "ferme" : ""}" data-sec="${t.id}" ${ferme ? `data-t="${t.id}"` : ""}><span>${ferme ? "🔒" : t.ico}</span> ${t.nom}${ferme ? ` <small>${t.prix} ${plumeSVG()}</small>` : ""}</h3>
      ${restants.length ? `<div class="grille-terr">${fiches}</div>` : `<p class="couv-vide">Tous éclos ✔</p>`}`;
  }).join("");
  g.scrollTop = haut;
}

function ouvrirFiche(id) {
  selection = id;
  if (!$("#fiche-rapace").classList.contains("actif")) history.pushState({ ecran: "fiche" }, "");
  $("#fiche-rapace").classList.add("actif");
  dessinerFiche();
}

function fermerFiche() { $("#fiche-rapace").classList.remove("actif"); }

function dessinerFiche() {
  const r = parId[selection], masque = cache(r);
  $("#podium-oiseau").innerHTML = r.img && !masque ? `<img class="planche" src="${planche(r)}" alt="${r.nom}">` : silhouette(r.forme, "#c9bfae");
  $("#podium-nom").textContent = masque ? "Rapace mystère" : r.nom;
  $("#podium-rarete").innerHTML = masque ? "" : `<span class="gemme" style="background:${RARETES[r.r].couleur}"></span> ${RARETES[r.r].nom} · ${territoire(r.t).nom}`;
  $("#podium-fait").textContent = masque ? `Territoire « ${territoire(r.t).nom} » : découvre-le sur ta carte pour voir qui vit là.` : r.img ? r.fait : "Sa planche arrive bientôt.";
  const b = $("#btn-couv-action"), P = prix(r);
  b.disabled = false; b.className = "gros orange";
  let txt, sous = "", action = null;
  if (r.id === profil.compagnon) { txt = "Ton compagnon"; sous = "il joue avec toi"; b.disabled = true; }
  else if (possede(r.id)) { txt = "Choisir comme compagnon"; action = () => choisirCompagnon(r); b.className = "gros vert"; }
  else if (!ouvert(r.t)) { txt = "Voir la carte"; sous = "à découvrir avec tes plumes"; action = () => { fermerFiche(); territoires(r.t); }; b.className = "gros bleue"; }
  else if (!r.img) { txt = "Bientôt"; sous = "planche en préparation"; b.disabled = true; }
  else if (profil.oeufs >= P) { txt = "Faire éclore"; sous = `${P} œufs`; action = () => eclore(r); }
  // Pas assez d'œufs : il n'est pas encore à toi. On choisit seulement l'œuf à couver ;
  // il pourra éclore (et devenir compagnon) quand la réserve d'œufs suffira.
  else if (profil.cible === r.id) { txt = "Tu le couves"; sous = `encore ${P - profil.oeufs} œuf${P - profil.oeufs > 1 ? "s" : ""} à gagner en jouant`; b.disabled = true; }
  else { txt = "Couver cet œuf"; sous = `il faut ${P} œufs · tu en as ${profil.oeufs}`; action = () => { profil.cible = r.id; sauverProfil(); son.oeufArrive(); dessinerFiche(); dessinerCouvoir(); }; }
  $("#couv-action-txt").textContent = txt; $("#couv-action-sous").textContent = sous;
  b.onclick = action;
}

// Nouveau compagnon : on rentre à l'accueil, où il attend l'enfant.
function choisirCompagnon(r) {
  profil.compagnon = r.id; sauverProfil(); son.oeufArrive();
  fermerFiche(); $("#eclosion").classList.remove("actif");
  history.go(-2);   // fiche puis couvoir : le retour arrive à l'accueil
}

function eclore(r) {
  profil.oeufs -= prix(r);
  profil.possedes.push(r.id);
  if (profil.cible === r.id) profil.cible = null;
  profil.compagnon = r.id;
  sauverProfil();
  const v = $("#eclosion");
  v.innerHTML = `<div class="grand-oeuf craque">${oeufSVG("g")}</div>`;
  v.classList.add("actif");
  son.craquement();
  setTimeout(() => {
    v.innerHTML = `<img class="ne planche" src="${planche(r)}" alt=""><h2>Bienvenue,<br>${r.nom} !</h2><p style="text-align:center;max-width:320px">${r.fait}</p><button class="gros vert" id="btn-bienvenue">Super !</button>`;
    son.fanfare();
    $("#btn-bienvenue").onclick = () => choisirCompagnon(r);
  }, 950);
}

// --- Carte des territoires : les plumes ouvrent de nouveaux milieux, et leurs rapaces ---
const CONTOUR_FRANCE = "M150,12 L186,40 L236,54 L268,74 L258,118 L242,140 L258,176 L272,214 L232,240 L190,236 L160,250 L150,286 L110,272 L68,262 L84,202 L78,160 L46,128 L10,112 L28,94 L76,96 L88,76 L112,80 L126,56Z";
let terrChoisi = null;

const prochainTerritoire = () => TERRITOIRES.filter(t => !ouvert(t.id)).sort((a, b) => a.prix - b.prix)[0];

// Assez de plumes : le territoire suivant s'ouvre tout seul (les plumes sont dépensées).
let aAnnoncer = [];
function debloquerTerritoires() {
  const neufs = [];
  for (let t = prochainTerritoire(); t && profil.plumes >= t.prix; t = prochainTerritoire()) {
    profil.plumes -= t.prix; profil.territoires.push(t.id); neufs.push(t);
  }
  if (neufs.length) sauverProfil();
  return neufs;
}
function annoncerTerritoires() {
  const t = aAnnoncer.shift();
  if (!t) return;
  const v = $("#eclosion"), especes = RAPACES.filter(r => r.t === t.id);
  v.innerHTML = `<div class="annonce-ico">${t.ico}</div><h2>Nouveau territoire :<br>${t.nom} !</h2>
    <p style="text-align:center">${especes.length} rapaces vivent ici. À toi de les faire éclore !</p>
    <div class="especes">${especes.map(r => vignetteHTML(r)).join("")}</div>
    <button class="gros vert" id="btn-voir-terr">Voir ses rapaces<small>au couvoir</small></button>
    <button class="moyen discret" id="btn-plus-tard">Plus tard</button>`;
  v.classList.add("actif");
  son.fanfare();
  $("#btn-voir-terr").onclick = () => { aAnnoncer = []; v.classList.remove("actif"); couvoir(null, false, t.id); };
  $("#btn-plus-tard").onclick = () => { v.classList.remove("actif"); annoncerTerritoires(); };
}

function territoires(id) {
  montrer("territoires");
  terrChoisi = id || prochainTerritoire()?.id || "jardins";
  dessinerTerritoires();
}

function dessinerTerritoires() {
  $("#terr-plumes").innerHTML = compteur(plumeSVG(), profil.plumes);
  const proch = prochainTerritoire();
  const liens = TERRITOIRES.slice(1).map(t => `M150,70 L${t.x},${t.y}`).join(" ");
  $("#france").innerHTML = `<svg viewBox="0 0 300 300">
    <path d="${CONTOUR_FRANCE}" fill="#e3ead0" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M272,240 l8,-10 l6,14 l-4,22 l-8,-6Z" fill="#e3ead0" stroke="#fff" stroke-width="3"/>
    <path d="${liens}" stroke="#fff" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/>
    ${TERRITOIRES.map(t => {
      const o = ouvert(t.id), p = proch && t.id === proch.id;
      return `<g class="zone ${t.id === terrChoisi ? "choisie" : ""}" data-t="${t.id}" transform="translate(${t.x},${t.y})">
        <circle class="fond" r="24" fill="${o ? "#7ee36a" : p ? "#ffd27a" : "#cfd5dd"}" stroke="#fff" stroke-width="4"/>
        ${p ? '<circle r="31" fill="none" stroke="#ffb43a" stroke-width="3" stroke-dasharray="6 5"/>' : ""}
        <text y="8" text-anchor="middle" font-size="21" ${o || p ? "" : 'opacity=".55"'}>${o || p ? t.ico : "🔒"}</text>
        <text y="41" text-anchor="middle" font-size="12" font-family="Fredoka" fill="#2c2a3a">${t.court}</text></g>`;
    }).join("")}</svg>`;
  const t = territoire(terrChoisi), o = ouvert(t.id);
  const especes = RAPACES.filter(r => r.t === t.id);
  let bas;
  if (o) bas = `<button class="gros bleue" id="btn-terr">Voir ses rapaces<small>au couvoir</small></button>`;
  else {
    const ok = profil.plumes >= t.prix;
    bas = `<div class="ligne-prix"><div class="barre"><i class="bleue" style="width:${Math.min(100, profil.plumes / t.prix * 100)}%"></i></div>${plumeSVG()} ${Math.min(profil.plumes, t.prix)} / ${t.prix}</div>
      <button class="gros ${ok ? "vert" : "bleue"}" id="btn-terr" ${ok ? "" : "disabled"}>${ok ? "Découvrir !" : "Gagne des plumes"}<small>${ok ? `${t.prix} plumes` : `il s'ouvre tout seul à ${t.prix} plumes`}</small></button>`;
  }
  $("#terr-fiche").innerHTML = `<h3>${o ? t.ico : "🔒"} ${t.nom}</h3><p>${especes.map(r => r.nom).join(", ")}</p>
    <div class="especes">${especes.map(r => vignetteHTML(r, !o)).join("")}</div>${bas}`;
  $("#btn-terr").onclick = () => {
    if (o) return couvoir(null, false, t.id);
    profil.plumes -= t.prix; profil.territoires.push(t.id); sauverProfil();
    son.fanfare();
    dessinerTerritoires();
  };
}

// --- Espace parent (derrière une barrière : une multiplication) ---
function barriere() {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4), juste = String(a * b);
  let saisie = "";
  const maj = () => { $("#barriere-q").textContent = `${a} × ${b} = ${saisie || "?"}`; };
  maj();
  $("#barriere-choix").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "OK"]
    .map(c => `<button data-v="${c}"${c === "OK" ? ' class="ok"' : ""}>${c}</button>`).join("");
  $("#barriere").classList.add("actif");
  $("#barriere-choix").onclick = e => {
    const v = e.target.dataset.v; if (v === undefined) return;
    if (v === "⌫") saisie = saisie.slice(0, -1);
    else if (v === "OK") {
      if (saisie === juste) { $("#barriere").classList.remove("actif"); espaceParent(); return; }
      saisie = ""; $("#barriere-q").classList.remove("tremble"); void $("#barriere-q").offsetWidth; $("#barriere-q").classList.add("tremble");
    } else if (saisie.length < 3) saisie += v;
    maj();
  };
}

function espaceParent() {
  montrer("parent");
  const mots = donnees.mots, etats = memoire.tousLesEtats();
  const bil = memoire.bilan(mots, profil.listes);
  const p = seance();
  const fragiles = mots.filter(m => etats[m.id]?.err > 0 && profil.listes.includes(m.liste))
    .sort((a, b) => (etats[b.id].err - etats[b.id].b) - (etats[a.id].err - etats[a.id].b)).slice(0, 15);
  // Toutes les listes, chacune avec ses mots colorés selon leur stade d'acquisition.
  const enCours = listes().enCours;
  const blocListes = Object.entries(donnees.titres).map(([n, t]) => {
    n = +n;
    const vus = new Set(), uniques = mots.filter(m => m.liste === n && !vus.has(m.cible) && vus.add(m.cible));
    const nbM = uniques.filter(m => memoire.stade(m.id) === "maitrise").length;
    return `<details class="liste-p"><summary>
        <input type="checkbox" data-liste="${n}" ${profil.listes.includes(n) ? "checked" : ""} aria-label="Activer la liste ${n}">
        <span class="titre-l">Liste ${n}<small>${t}</small>${n === enCours ? "<em>en cours</em>" : ""}</span>
        <span class="score-l">${nbM}/${uniques.length}</span></summary>
      <div class="mots-l">${uniques.map(m => `<span class="st-${memoire.stade(m.id)}">${m.pre ? m.cible : m.cible.toLowerCase()}</span>`).join("")}</div></details>`;
  }).join("");
  const journal = lire("journal", []);
  const autres = listeProfils().filter(p => p.id !== profilActif()?.id);
  $("#parent-corps").innerHTML = `
  <div class="bloc"><h3>Profil</h3>
    <div class="ligne"><input type="text" id="p-prenom" value="${echapperHTML(profil.prenom)}" maxlength="20" placeholder="Prénom"><button class="btn-p" id="p-prenom-ok">Renommer</button></div>
    ${autres.length ? `<p>Copier la progression d'un autre profil dans celui-ci (mots, œufs, rapaces, carte, listes cochées). Le prénom de ce profil est gardé ; sa progression actuelle est remplacée.</p>
    <div class="ligne"><select id="p-source">${autres.map(p => `<option value="${p.id}">${echapperHTML(p.nom)}</option>`).join("")}</select><button class="btn-p" id="p-copier">Copier</button></div>` : "<p>Pour tester sans toucher à la progression de l'enfant : créez un autre profil depuis l'écran « Qui joue ? ».</p>"}</div>
  <div class="bloc"><h3>Listes de mots</h3>
    <p>Cochez les listes étudiées en classe. Touchez une liste pour voir ses mots.</p>
    <p>Chaque partie travaille d'abord le « chantier » (mots vus, pas encore maîtrisés), en commençant par les moins avancés. Des mots nouveaux n'entrent que quand la partie a fait le tour du chantier : d'abord ceux de la liste la plus récente, puis de la précédente, etc. Un mot sur 4 est un rappel d'un mot maîtrisé (celui qu'on n'a pas vu depuis le plus longtemps).</p>
    <p class="legende"><span class="st-jamais">pas vu</span><span class="st-encours">en cours</span><span class="st-connu">connu</span><span class="st-maitrise">maîtrisé</span></p>
    <p class="legende-txt">Une séance = 2 parties, puis 5 h de repos à partir de la fin de la 2e. Un mot ne monte que d'un cran par séance, au plus : on retient mieux en revoyant un mot à plusieurs moments. <b>Connu</b> : réussi de mémoire lors de 2 séances différentes. <b>Maîtrisé</b> : 4 séances différentes. Une erreur le fait redescendre de 2 crans.</p>
    <div id="p-listes">${blocListes}</div></div>
  <div class="bloc"><h3>Jeu</h3>
    <p>Automatique : « Mot à mot » ; une partie sur deux, dès que ${SEUIL_CHASSE} mots sont connus, « Chasse aux fautes » ou « Ce qu'on n'entend pas » (une séance l’un, une séance l’autre).</p>
    <div class="ligne"><select id="p-mode">
      <option value="auto" ${profil.mode === "auto" ? "selected" : ""}>Automatique</option>
      <option value="mots" ${profil.mode === "mots" ? "selected" : ""}>Toujours « Mot à mot »</option>
      <option value="chasse" ${profil.mode === "chasse" ? "selected" : ""}>Toujours « Chasse aux fautes »</option>
      <option value="fins" ${profil.mode === "fins" ? "selected" : ""}>Toujours « Ce qu'on n'entend pas »</option></select></div>
    <p>Essayer un jeu (rien n'est compté : ni progrès, ni œufs, ni parties de la séance) :</p>
    <div class="ligne"><button class="btn-p" id="p-essai-mots">Mot à mot</button><button class="btn-p" id="p-essai-chasse">Chasse aux fautes</button><button class="btn-p" id="p-essai-fins">Ce qu'on n'entend pas</button></div></div>
  <div class="bloc"><h3>Mode test</h3>
    <p>Pour essayer la progression sans attendre : un mot devient connu dès 2 bonnes réponses, maîtrisé dès 4, même dans la même séance. Les réponses comptent vraiment : à utiliser dans un profil de test, pas dans celui de l'enfant.</p>
    <label class="ligne"><input type="checkbox" id="p-test" ${profil.test ? "checked" : ""}> Activer le mode test</label></div>
  <div class="bloc"><h3>Séance en cours (2 parties toutes les 5 h)</h3>
    <p>Parties jouées : ${p.n} sur ${PARTIES_PAR_SEANCE + p.bonus}${p.debut && partiesRestantes() === 0 ? ` (prochaine séance ${attente().txt})` : ""}.</p>
    <div class="ligne"><button class="btn-p" id="p-bonus">Offrir une partie de plus</button><button class="btn-p" id="p-zero">Nouvelle séance maintenant</button></div></div>
  <div class="bloc"><h3>Progrès (listes cochées)</h3>
    <p>En chantier : <b>${memoire.chantier(donnees.mots, profil.listes).length}</b> mots</p>
    <table><tr><td>Maîtrisés</td><td><b>${bil.maitrise}</b></td></tr><tr><td>Connus</td><td><b>${bil.connu}</b></td></tr>
    <tr><td>En cours</td><td><b>${bil.encours}</b></td></tr><tr><td>Pas encore vus</td><td><b>${bil.jamais}</b></td></tr></table>
    <p>Rapaces : ${profil.possedes.length} sur ${RAPACES.length}. Territoires : ${profil.territoires.length} sur ${TERRITOIRES.length}.
    Œufs : ${profil.oeufs}, plumes : ${profil.plumes}. Niveau : ${Math.round(profil.niveau * 100)} %.</p></div>
  <div class="bloc"><h3>Mots fragiles</h3>
    ${fragiles.length ? `<p>${fragiles.map(m => `<b>${m.cible}</b> (${etats[m.id].err} erreur${etats[m.id].err > 1 ? "s" : ""})`).join(", ")}</p>
    <p>Idée : lui faire écrire ces mots à la main, en cursive.</p>` : "<p>Aucun pour l'instant.</p>"}</div>
  <div class="bloc"><h3>Sauvegarde et journal</h3>
    <p>${journal.length} réponses enregistrées. Le fichier contient la progression et le détail de chaque réponse.</p>
    <div class="ligne"><button class="btn-p" id="p-export">Exporter</button>
    <label class="btn-p" style="background:#fff;color:#2b2430;border:1px solid #c9bcc6">Restaurer<input type="file" id="p-import" accept=".json" hidden></label></div></div>
  <div class="bloc"><h3>Images</h3><p>Planches de John Gould, <i>The Birds of Great Britain</i> (1862-1873), domaine public (Wikimedia Commons).</p></div>
  <div class="bloc"><h3>Tout effacer</h3><div class="ligne"><button class="btn-p" id="p-raz" style="background:#a33">Remettre à zéro</button><button class="btn-p" id="p-suppr" style="background:#a33">Supprimer ce profil</button></div></div>
  <button class="btn-p retour-bas" id="p-retour">← Retour à l'accueil</button>`;
  $("#p-listes").onclick = e => { if (e.target.matches("input[type=checkbox]")) e.stopPropagation(); };
  $("#p-listes").onchange = e => {
    const n = +e.target.dataset.liste; if (!n) return;
    profil.listes = e.target.checked ? [...new Set([...profil.listes, n])].sort((a, b) => a - b) : profil.listes.filter(x => x !== n);
    sauverProfil();
    const ouverts = [...document.querySelectorAll(".liste-p")].map(d => d.open), haut = $("#parent-corps").scrollTop;
    espaceParent();
    document.querySelectorAll(".liste-p").forEach((d, i) => d.open = ouverts[i]);
    $("#parent-corps").scrollTop = haut;
  };
  $("#p-retour").onclick = () => history.back();
  $("#p-essai-mots").onclick = () => essayer("mots");
  $("#p-essai-chasse").onclick = () => essayer("chasse");
  $("#p-essai-fins").onclick = () => essayer("fins");
  $("#p-test").onchange = e => { profil.test = e.target.checked; memoire.activerModeTest(profil.test); sauverProfil(); };
  $("#p-mode").onchange = e => { profil.mode = e.target.value; sauverProfil(); };
  $("#p-prenom-ok").onclick = () => {
    const nom = $("#p-prenom").value.trim(); if (!nom) return;
    renommerProfil(nom); profil.prenom = nom; sauverProfil(); $("#p-prenom-ok").textContent = "Renommé ✓";
  };
  if ($("#p-copier")) $("#p-copier").onclick = () => {
    const src = $("#p-source").value, nomSrc = $("#p-source").selectedOptions[0].textContent;
    if (confirm(`Remplacer la progression de ${profil.prenom} par celle de ${nomSrc} ? (Le prénom ${profil.prenom} est gardé.)`)) copierProgression(src);
  };
  $("#p-suppr").onclick = () => { if (confirm(`Supprimer le profil ${profil.prenom} et toute sa progression ?`)) supprimerProfilActif(); };
  $("#p-bonus").onclick = () => { seance().bonus++; sauverProfil(); espaceParent(); };
  $("#p-zero").onclick = () => { profil.seance = null; seance(); sauverProfil(); espaceParent(); };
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
    if (!confirm(`Effacer toute la progression de ${profil.prenom} ?`)) return;
    toutesLesCles().forEach(effacer); location.reload();
  };
}

// --- Révision : les quelques mots du chantier les moins avancés, à écouter et à écrire ---
function revision() {
  montrer("revision");
  const mots = memoire.aReviser(donnees.mots, profil.listes);
  $("#rev-aide").textContent = mots.length
    ? "Touche un mot pour l'entendre. Puis écris-le sur une feuille, sans regarder !"
    : "Rien à réviser pour l'instant. Bravo !";
  $("#liste-rev").innerHTML = mots.map(m => {
    const b = memoire.etat(m.id).b;
    // Comme dans le jeu : majuscule au début (« Je vais marcher », « Souvent »).
    const debut = m.pre ? echapperHTML(m.pre) + " " : "";
    const cible = echapperHTML(m.cible);
    return `<button class="carte-rev" data-id="${m.id}"><span class="ecriture">${debut}<b>${cible}</b>${m.post ? " " + echapperHTML(m.post) : ""}</span>
      <span class="crans" aria-label="${b} sur ${memoire.BOITE_MAITRISE}">${"<i class=\"plein\"></i>".repeat(b)}${"<i></i>".repeat(memoire.BOITE_MAITRISE - b)}</span></button>`;
  }).join("");
}

// --- Choix du joueur ---
function ecranProfils() {
  montrer("profils");
  const cartes = listeProfils().map(p => {
    const pr = lireDe(p.id, "profil", {}) || {};
    const r = parId[pr.compagnon]?.img ? parId[pr.compagnon] : parId[OFFERT];
    const n = (pr.possedes || [OFFERT]).length;
    return `<button class="carte-joueur" data-p="${p.id}"><span class="portrait"><img src="${vignette(r)}" alt=""></span>
      <span class="nom-j">${echapperHTML(p.nom)}</span><span class="info-j">${n} rapace${n > 1 ? "s" : ""}</span></button>`;
  });
  $("#grille-profils").innerHTML = cartes.join("") +
    `<button class="carte-joueur ajout" id="btn-ajout"><span class="plus">+</span><span class="nom-j">Nouveau joueur</span></button>`;
}

// --- Démarrage ---
async function demarrer() {
  memoire.activerModeTest(profil.test);
  memoire.definirSeance(seance().debut);
  donnees = await (await fetch("data/mots.json")).json();
  if (!parId[profil.compagnon]?.img) profil.compagnon = OFFERT;
  aAnnoncer.push(...debloquerTerritoires());   // plumes gagnées avant cette version
  $("#btn-jouer").onclick = jouer;
  $("#grille-profils").onclick = e => {
    const c = e.target.closest("[data-p]"); if (c) return choisirProfil(c.dataset.p);
    if (e.target.closest("#btn-ajout")) { $("#np-nom").value = ""; $("#nouveau-profil").classList.add("actif"); $("#np-nom").focus(); }
  };
  $("#np-annuler").onclick = () => $("#nouveau-profil").classList.remove("actif");
  $("#form-profil").onsubmit = e => {
    e.preventDefault();
    const nom = $("#np-nom").value.trim(); if (!nom) return;
    choisirProfil(creerProfil(nom));
  };
  $("#btn-joueur").onclick = () => { oublierJoueur(); ecranProfils(); };
  $("#btn-son").onclick = () => { son.deverrouiller(); son.basculerSon(); $("#btn-son").innerHTML = iconeSon(son.sonActif()); };
  $("#btn-couvoir").onclick = () => couvoir();
  $("#btn-territoires").onclick = () => territoires();
  $("#btn-revision").onclick = () => revision();
  $("#btn-retour-rev").onclick = () => history.back();
  $("#liste-rev").onclick = e => {
    const c = e.target.closest("[data-id]"); if (!c) return;
    son.deverrouiller();
    document.querySelectorAll(".carte-rev.parle").forEach(x => x.classList.remove("parle"));
    c.classList.add("parle");
    son.dire(c.dataset.id, () => c.classList.remove("parle"));
  };
  $("#btn-fin-accueil").onclick = () => history.back();
  $("#btn-retour-couv").onclick = () => history.back();
  $("#btn-fermer-fiche").onclick = () => history.back();
  $("#fiche-rapace").onclick = e => { if (e.target.id === "fiche-rapace") history.back(); };
  $("#btn-retour-terr").onclick = () => history.back();
  $("#btn-retour-par").onclick = () => history.back();
  $("#grille").onclick = e => {
    const t = e.target.closest("h3[data-t]"); if (t) return territoires(t.dataset.t);
    const b = e.target.closest("[data-id]"); if (b) ouvrirFiche(b.dataset.id);
  };
  $("#france").onclick = e => { const g = e.target.closest("[data-t]"); if (g) { terrChoisi = g.dataset.t; dessinerTerritoires(); } };
  $("#barriere-annuler").onclick = () => $("#barriere").classList.remove("actif");
  // Appui long (1,5 s) sur l'engrenage pour ouvrir l'espace parent.
  $("#btn-parent").onclick = barriere;   // protégé par une petite multiplication
  // Le geste retour ne quitte jamais une partie : il la met en pause (03 §10).
  window.addEventListener("popstate", () => {
    if ($("#profils").classList.contains("actif")) { history.pushState({ ecran: "profils" }, ""); return; }   // pas de retour sans choisir
    if (partie && !partie.fini) { history.pushState({ ecran: "jeu" }, ""); partie.pause(); return; }
    if ($("#eclosion").classList.contains("actif")) { $("#eclosion").classList.remove("actif"); }
    if ($("#fiche-rapace").classList.contains("actif")) { fermerFiche(); if (history.state?.ecran === "couvoir") return; }
    accueil();
  });
  document.addEventListener("pointerdown", () => son.deverrouiller(), { once: true });
  if (joueurChoisi()) { sauverProfil(); accueil(); } else ecranProfils();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {});
    // Planches et voix : téléchargées en arrière-plan pour jouer hors ligne.
    navigator.serviceWorker.ready.then(r => r.active?.postMessage("medias"));
  }
}

demarrer();
