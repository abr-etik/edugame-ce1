#!/usr/bin/env python3
"""Génère data/mots.json à partir de ressources/donnees/listes-graphemo-theme1.json.

Pour chaque mot de liste :
- la partie à écrire (cible) et ce qui est déjà écrit autour (déterminant, pronom, contexte) ;
- un contexte quand le son seul ne dit pas comment écrire (« je vais marcher », « il est blessé ») ;
- les étapes : syllabes écrites (va-can-ces), celles sans piège raccrochées à la suivante ;
- pour chaque étape, 1 à 3 variantes plausibles (ressources/05-fautes-plausibles.md §5) ;
- les formes acceptées (orthographe rectifiée et traditionnelle).

Usage : python3 tools/generer_mots.py   (depuis projets/mots-en-vol/)
"""
import json, re, unicodedata, pathlib

ICI = pathlib.Path(__file__).resolve().parent.parent
SOURCE = ICI.parent.parent / "ressources" / "donnees" / "listes-graphemo-theme1.json"
SORTIE = ICI / "data" / "mots.json"

VOY = set("aeiouyéèêëàâîïôûùœ")
MUETTE = re.compile(r"^[^aeiouyéèêëàâîïôûùœ]+es?$", re.I)   # « sse », « tte », « ces » (pas « -ent » : con-tent)
DETS = ["un ", "une ", "le ", "la ", "les ", "du ", "des ", "l'"]

# Formes à part : homophones dits dans un contexte, verbes avec leur pronom, locutions.
# pre / post : texte déjà écrit autour de la cible ; dit : ce que dit la voix.
SPECIAUX = {
    "il/elle est (être)": dict(pre="il", cible="est", post="content", dit="il est content"),
    "ils/elles sont (être)": dict(pre="ils", cible="sont", post="contents", dit="ils sont contents"),
    "ils/elles ont (avoir)": dict(pre="ils", cible="ont", post="faim", dit="ils ont faim"),
    "ils/elles vont (aller)": dict(pre="ils", cible="vont", post="à l'école", dit="ils vont à l'école"),
    "à/au": [dict(pre="il va", cible="à", post="l'école", dit="il va à l'école"),
             dict(pre="il va", cible="au", post="parc", dit="il va au parc")],
    "son/sa": [dict(pre="", cible="son", post="vélo", dit="son vélo"),
               dict(pre="", cible="sa", post="maison", dit="sa maison")],
    "un ver": dict(pre="un", cible="ver", post="de terre", dit="un ver de terre"),
    "avoir besoin": dict(pre="avoir", cible="besoin", post="", dit="avoir besoin"),
    "avoir lieu": dict(pre="avoir", cible="lieu", post="", dit="avoir lieu"),
    "à côté de": dict(pre="", cible="à côté", post="de", dit="à côté de"),
    "plus": dict(pre="", cible="plus", post="grand", dit="plus grand"),
    "tout": dict(pre="", cible="tout", post="le monde", dit="tout le monde"),
    "pour": dict(pre="", cible="pour", post="toi", dit="pour toi"),
    "dans": dict(pre="", cible="dans", post="la classe", dit="dans la classe"),
    "comme": dict(pre="", cible="comme", post="toi", dit="comme toi"),
    "leur": dict(pre="", cible="leur", post="maison", dit="leur maison"),
    "chaque": dict(pre="", cible="chaque", post="jour", dit="chaque jour"),
    "six": dict(pre="", cible="six", post="", dit="six"),
}

# Découpages faits à la main quand l'automatique se trompe.
DECOUPES = {
    "aujourd'hui": ["au", "jour", "d'", "hui"],
    "monsieur": ["m", "on", "sieur"],
    "voyage": ["v", "oy", "a", "ge"],
    "voyelle": ["v", "oy", "e", "lle"],
    "travailler": ["tr", "a", "v", "a", "ill", "er"],
    "feuille": ["f", "eu", "ill", "e"],
    "abeille": ["a", "b", "e", "ill", "e"],
    "citrouille": ["c", "i", "tr", "ou", "ill", "e"],
    "soleil": ["s", "o", "l", "eil"],
    "briller": ["br", "i", "ll", "er"],
    "vieil": ["v", "i", "eil"],
    "épouvantail": ["é", "p", "ou", "v", "an", "t", "ail"],
    "tailler": ["t", "a", "ill", "er"],
    "bouteille": ["b", "ou", "t", "e", "ill", "e"],
    "appareil photo": ["a", "pp", "a", "r", "eil", " ", "ph", "o", "t", "o"],
    "bille": ["b", "i", "ll", "e"],
    "ensoleillé": ["en", "s", "o", "l", "e", "ill", "é"],
    "chaussette": ["ch", "au", "ss", "e", "tt", "e"],
    "pique-nique": ["p", "i", "qu", "e", "-", "n", "i", "qu", "e"],
    "vingt": ["v", "in", "gt"],
    "compter": ["c", "om", "pt", "er"],
    "sang": ["s", "an", "g"],
    "banc": ["b", "an", "c"],
    "gentil": ["g", "en", "t", "i", "l"],
    "excellent": ["e", "xc", "e", "ll", "en", "t"],
    "deuxième": ["d", "eu", "x", "i", "è", "m", "e"],
    "extraordinaire": ["e", "x", "tr", "a", "or", "d", "i", "n", "ai", "re"],
    "extérieur": ["e", "x", "t", "é", "r", "i", "eu", "r"],
    "moelleux": ["m", "oe", "ll", "eu", "x"],
    "femme": ["f", "e", "mm", "e"],
    "second": ["s", "e", "c", "on", "d"],
    "pollution": ["p", "o", "ll", "u", "tion"],
    "exposition": ["e", "x", "p", "o", "s", "i", "tion"],
    "dictionnaire": ["d", "i", "c", "tio", "nn", "ai", "re"],
    "examen": ["e", "x", "a", "m", "en"],
    "seulement": ["s", "eu", "le", "m", "en", "t"],
    "maintenant": ["m", "ain", "te", "n", "an", "t"],
    "parents": ["p", "a", "r", "en", "ts"],
    "content": ["c", "on", "t", "en", "t"],
    "souvent": ["s", "ou", "v", "en", "t"],
    "comment": ["c", "o", "mm", "en", "t"],
    "impatient": ["im", "p", "a", "ti", "en", "t"],
    "pendant": ["p", "en", "d", "an", "t"],
    "ensemble": ["en", "s", "em", "ble"],
    "novembre": ["n", "o", "v", "em", "bre"],
    "dimanche": ["d", "i", "m", "an", "che"],
    "emporter": ["em", "p", "or", "t", "er"],
    "empreinte": ["em", "pr", "ein", "te"],
    "simple": ["s", "im", "ple"],
    "campagne": ["c", "am", "p", "a", "gne"],
    "mangeoire": ["m", "an", "ge", "oi", "re"],
    "pigeon": ["p", "i", "ge", "on"],
    "courageux": ["c", "ou", "r", "a", "ge", "u", "x"],
    "heureux": ["h", "eu", "r", "eu", "x"],
    "curieux": ["c", "u", "r", "i", "eu", "x"],
    "nombreux": ["n", "om", "br", "eu", "x"],
    "un vœu": None,  # géré par la normalisation : cible « vœu »
}

# Morceaux et pièges écrits à la main : [(morceau, [pièges]), …]
MANUEL = {
    "est": [("est", ["et", "es", "ai", "é"])],
    "sont": [("sont", ["son", "sons"])],
    "ont": [("ont", ["on", "ons"])],
    "vont": [("vont", ["von", "vons"])],
    "son": [("son", ["sont"])],
    "sa": [("sa", ["ça"])],
    "à": [("à", ["a"])],
    "au": [("au", ["o", "aux", "eau"])],
    "monsieur": [("mon", ["me", "mo"]), ("sieur", ["sieu", "sieure"])],
    "tri": [("tr", []), ("i", ["ie", "is", "it"])],
    "dragon": [("dra", []), ("g", ["gu"]), ("on", ["ont", "om"])],
    "lieu": [("li", []), ("eu", ["eux", "eut", "eus"])],
    "mercredi": [("mer", ["mair", "mè"]), ("cre", []), ("di", ["dit", "die"])],
    "parc": [("parc", ["parque", "park"])],
    "sec": [("s", []), ("e", ["è"]), ("c", ["que", "k"])],
    "sac": [("sac", ["saque", "sak"])],
    "neige": [("neige", ["nège", "naige", "neig"])],   # « nège » d'abord (demande du parent)
    "six": [("six", ["sis", "sisse"])],
    "plus": [("pl", []), ("us", ["u", "ut", "ue"])],
    "aujourd'hui": [("au", ["o"]), ("jour", []), ("d'", ["d"]), ("hui", ["ui"])],
    "courageux": [("cou", []), ("ra", []), ("ge", ["j", "g"]), ("ux", ["u", "us", "ut"])],
    "gentil": [("g", ["j"]), ("en", ["an"]), ("til", ["ti", "tile", "tis"])],
    "bleu": [("bl", []), ("eu", ["eux", "eue", "eut"])],
    "jeu": [("j", []), ("eu", ["eux", "eut"])],
    "bon": [("b", []), ("on", ["om", "ont", "onne"])],
    "loin": [("l", []), ("oin", ["oi", "ouin", "oint"])],
    "ver": [("v", []), ("er", ["ert", "ers", "erre"])],
    "hiver": [("hi", ["i"]), ("ver", ["vert", "vère"])],
    "histoire": [("his", ["is"]), ("toi", []), ("re", ["r"])],
    "heureux": [("heu", ["eu"]), ("r", ["rr"]), ("eux", ["eu", "eus", "eut"])],
    "dehors": [("de", []), ("hors", ["ors", "hor", "hort"])],
    "chaque": [("cha", []), ("que", ["k", "ke", "c"])],
    "pique-nique": [("pi", []), ("que-", ["k-", "ke-"]), ("ni", []), ("que", ["k", "ke"])],
    "deuxième": [("deu", []), ("x", ["z", "s"]), ("i", []), ("è", ["é", "ai"]), ("me", ["m"])],
    "appareil photo": [("a", []), ("pp", ["p"]), ("areil", ["areille", "arail"]), (" photo", [" foto"])],
}

# Lettres finales muettes (sauf exceptions où la lettre se prononce).
MUETTES = set("tdsxpgc")
FINALE_PRONONCEE = {"parc", "sec", "six", "bus", "ciel", "chef", "sac"}

# Pièges par graphème : mêmes sons, autres graphies (05 §5.2).
# Seulement des pièges qui gardent le son du mot et qu'un enfant écrit vraiment.
ALT = {
    "o": ["au"], "au": ["o"], "eau": ["o", "au"], "ô": ["o"],
    "è": ["é", "ai", "e"], "ê": ["è", "e", "ai"],
    "ai": ["è", "é", "ei"], "ei": ["ai", "è"],
    "er": ["é", "ez", "et"], "ée": ["é", "er"], "ez": ["é", "er"], "et": ["é", "ai", "è"],
    "an": ["en"], "en": ["an"], "am": ["an", "em"], "em": ["en", "am"],
    "in": ["ain", "ein"], "ain": ["in", "ein"], "ein": ["ain", "in"], "im": ["in", "ein"],
    "ph": ["f"], "qu": ["k"], "ç": ["c", "s"],
    "ge": ["j"], "gn": ["ni"], "ss": ["s", "c"],
    "à": ["a"], "â": ["a"], "î": ["i"], "û": ["u"],
    "œu": ["eu", "oeu"], "œ": ["eu"], "eil": ["eille", "ail"],
    "ill": ["y", "i"], "ail": ["aille", "aye"], "xc": ["x", "ss"],
    "tion": ["sion", "ssion"], "oy": ["oi", "oill"], "d'": ["d"],
}
DOUBLABLES = set("rtpnlmf")

GRAPHEMES = sorted("""eau ain ein aim oin ien tion ill eil ail œu œ ou oi au ai ei eu an am en em in im on om un
ch ph gn qu gu ge ss tt rr pp nn mm ll cc ff er ez et ée""".split(), key=len, reverse=True)


def nfc(s):
    return unicodedata.normalize("NFC", s)


# Contexte pour lever l'ambiguïté (mêmes sons, autres écritures) : (avant, après).
CONTEXTE = {
    "blessé": ("il est", ""), "ensoleillé": ("un jour", ""), "nouvelle": ("une", "maison"),
    "fière": ("elle est", ""), "bleu": ("un ciel", ""), "beau": ("un", "jour"),
    "gentil": ("il est", ""), "vert": ("un arbre", ""), "petit": ("un", "chat"),
    "grand": ("un", "arbre"), "chaud": ("il fait", ""), "sec": ("un temps", ""),
    "bon": ("un", "gâteau"), "ancien": ("un", "château"), "prochain": ("le", "bus"),
    "dernier": ("le", "jour"), "content": ("il est", ""), "vingt": ("", "ans"),
    "deux": ("", "chats"), "trop": ("", "grand"), "frais": ("un jus", ""),
    "gros": ("un", "chien"), "drôle": ("un film", ""), "rose": ("une", ""),
    "méfiant": ("il est", ""), "impatient": ("il est", ""), "amusant": ("un jeu", ""),
    "filant": ("un", "nuage"), "excellent": ("un", "gâteau"), "heureux": ("il est", ""),
    "curieux": ("il est", ""), "courageux": ("il est", ""), "moelleux": ("un gâteau", ""),
    "nombreux": ("ils sont", ""), "vieil": ("un", "arbre"), "plein": ("un verre", ""),
    "même": ("le", "jour"), "simple": ("un jeu", ""), "énorme": ("un", "rocher"),
    "proche": ("tout", ""), "gourmand": ("un chat", ""), "six": ("", "ans"),
    "s'occuper": ("il va", "du chat"), "deuxième": ("le", "jour"),
    "extraordinaire": ("un voyage", ""), "dimanche": ("", "matin"), "mercredi": ("", "matin"),
    "novembre": ("en", ""),
}
VERBES_SANS = {"dernier"}


def avec_contexte(f):
    """Ajoute un contexte aux mots seuls quand le son ne suffit pas pour savoir comment écrire."""
    if f["pre"] or f["post"]:
        return f
    c = f["cible"]
    if c in CONTEXTE:
        pre, post = CONTEXTE[c]
    elif c.endswith(("er", "ir", "re")) and c not in VERBES_SANS and " " not in c:
        pre, post = "je vais", ""   # infinitif : « je vais marcher » (et pas marché)
    else:
        return f
    dit = " ".join(x for x in (pre, c, post) if x).replace("' ", "'")
    return dict(f, pre=pre, post=post, dit=dit)


def normaliser(brut):
    """Sépare le déterminant et la cible, applique les cas spéciaux."""
    brut = nfc(brut.strip())
    if brut in SPECIAUX:
        sp = SPECIAUX[brut]
        return sp if isinstance(sp, list) else [sp]
    for d in DETS:
        if brut.startswith(d):
            cible = brut[len(d):]
            pre = d.strip()
            return [dict(pre=pre, cible=cible, post="", dit=brut)]
    return [dict(pre="", cible=brut, post="", dit=brut)]


def nasale_ok(mot, i, g):
    """an/en/in/on… ne sont nasals que s'ils ne sont pas suivis d'une voyelle ou de n/m."""
    j = i + len(g)
    if j >= len(mot):
        return True
    return mot[j] not in VOY and mot[j] not in "nmh"


def graphemes(mot):
    res, i = [], 0
    while i < len(mot):
        trouve = None
        for g in GRAPHEMES:
            if mot.startswith(g, i):
                if g in ("an", "am", "en", "em", "in", "im", "on", "om", "un", "ain", "ein", "aim", "oin", "ien") and not nasale_ok(mot, i, g):
                    continue
                if g == "er" and mot in ("ver", "hiver", "fer", "mer", "cher", "hier", "fier", "cuiller"):
                    continue  # « er » prononcé [ɛʁ]
                if g in ("er", "ez", "et") and i + len(g) != len(mot):
                    continue  # seulement en fin de mot
                if g == "ée" and i + 2 != len(mot):
                    continue
                if g == "ge" and not (i + 2 < len(mot) and mot[i + 2] in "aoué"):
                    continue
                if g == "ill" and (i == 0 or mot[i - 1] not in "aeou"):
                    continue
                if g == "ien":
                    continue
                trouve = g
                break
        if not trouve:
            trouve = mot[i]
        res.append(trouve)
        i += len(trouve)
    return res


def alternatives(gs, k, mot):
    g = gs[k]
    fin = k == len(gs) - 1
    suiv = gs[k + 1] if not fin else ""
    alts = list(ALT.get(g, []))
    if g == "é":
        alts = ["er", "ez", "et"] if fin else ["è", "e"]
    if g == "o" and fin:
        alts = ["au", "eau"]
    # m devant p, b : on / om, an / am, en / em
    if g in ("on", "an", "en", "in") and suiv[:1] in ("p", "b"):
        alts.append(g[0] + "m" if len(g) == 2 else g[:-1] + "m")
    if g in ("om", "am", "em", "im"):
        alts.append(g[:-1] + "n")
    # r ou l final prononcé : « peure »
    if fin and g in ("r", "l") and len(gs) > 1:
        alts.append(g + "e")
    # consonne double
    if len(g) == 2 and g[0] == g[1] and g[0] in DOUBLABLES | {"s"}:
        alts.append(g[0])
    if len(g) == 1 and g in DOUBLABLES and 0 < k < len(gs) - 1:
        avant, apres = gs[k - 1][-1], gs[k + 1][0]
        if avant in VOY and apres in VOY:
            alts.append(g + g)
    # s entre deux voyelles (= [z])
    if g == "s" and 0 < k < len(gs) - 1 and gs[k - 1][-1] in VOY and gs[k + 1][0] in VOY:
        alts += ["z", "ss"]
    # c, g devant e, i (= [s], [ʒ])
    if g == "c" and suiv[:1] in tuple("eiéèy"):
        alts = ["s", "ss"]
    if g == "g" and suiv[:1] in tuple("eiéèy"):
        alts = ["j"]
    # c dur devant a, o, u : « qu » est une erreur fréquente (vaquances)
    if g == "c" and suiv[:1] in tuple("aou") and k > 0:
        alts = ["qu"]
    if g == "qu":
        alts = ["c"] if suiv[:1] in tuple("aou") else []
    # x au milieu du mot (= [ks])
    if g == "x" and not fin:
        alts = ["cs"]
    # majuscule fautive (mois, langue) : un vrai piège seulement pour ces mots (02 §7.3)
    if k == 0 and mot in ("novembre", "français"):
        alts.append(g[0].upper() + g[1:])
    vus, out = set(), []
    for a in alts:
        if a != g and a not in vus:
            vus.add(a)
            out.append(a)
    return out


def fin_muette(gs, mot):
    """Repère une fin muette : lettre(s) finale(s) muette(s) ou e final après consonne.
    Elle est fusionnée avec le graphème précédent, pour que le nombre de cases
    ne trahisse pas sa présence. Renvoie (nombre de graphèmes fusionnés, pièges) ou None."""
    if len(gs) < 2 or mot in FINALE_PRONONCEE:
        return None
    der, avant = gs[-1], gs[-2]
    if avant.endswith(("'", "-", " ")):
        return None
    base_alts = [avant] + alternatives(gs[:-1], len(gs) - 2, mot[: -len(der)])
    if der in ("t", "d", "s", "x", "p", "ts", "gt", "g", "c", "pt"):
        if avant[-1] not in VOY and avant not in ("an", "en", "on", "in", "ain", "ein", "eu", "ou", "au", "oi", "ai", "r", "rr") and not avant.endswith("n"):
            if avant[-1] != "r":
                return None
        finales = ["", "t", "d", "s"]
        if der == "x" or avant in ("eu", "au", "ou"):
            finales.append("x")
        if der == "p":
            finales.append("p")
        pieges = [b + f for b in base_alts for f in finales if not (f and b.endswith("e"))]
        return pieges
    if der == "e" and avant[-1] not in VOY:
        pieges = [b + f for b in base_alts for f in ("", "e") if not (f and b.endswith("e"))]
        return pieges
    if der == "e" and avant in ("i", "u", "é", "oi"):
        pieges = [b + f for b in base_alts for f in ("", "e")]
        return pieges
    return None


def morceaux(mot):
    if mot in MANUEL:
        return [m for m, _ in MANUEL[mot]], [a for _, a in MANUEL[mot]]
    return morceaux_auto(mot)


def morceaux_auto(mot):
    """Découpe en morceaux à toucher : les graphèmes porteurs d'un piège restent seuls,
    les autres sont regroupés avec leurs voisins sans piège."""
    if mot in DECOUPES and DECOUPES[mot]:
        gs = DECOUPES[mot]
        assert "".join(gs) == mot, (mot, gs)
        pieges_par = [ALT.get(g, []) if True else [] for g in gs]
        pieges_par = [alternatives(gs, k, mot) for k in range(len(gs))]
    else:
        gs = graphemes(mot)
        pieges_par = [alternatives(gs, k, mot) for k in range(len(gs))]
    fm = fin_muette(gs, mot)
    if fm is not None:
        gs = gs[:-2] + [gs[-2] + gs[-1]]
        pieges_par = pieges_par[:-2] + [[p for p in fm if p != gs[-1]]]
    # regrouper
    out, alts = [], []
    for g, a in zip(gs, pieges_par):
        if g in (" ", "-", "'") and out:
            out[-1] += g
            continue
        if not a and out and not alts[-1] and not out[-1].endswith((" ", "-")):
            out[-1] += g
        else:
            if out and out[-1].endswith("'"):
                out[-1] += g
                alts[-1] = a
                continue
            out.append(g)
            alts.append(a)
    # trop de morceaux : fusionner les plus courts sans piège avec un voisin
    while len(out) > 7:
        i = min(range(len(out) - 1), key=lambda j: len(out[j]) + len(out[j + 1]) + (10 if alts[j] and alts[j + 1] else 0))
        out[i:i + 2] = [out[i] + out[i + 1]]
        alts[i:i + 2] = [[]] if not (alts[i] or alts[i + 1]) else [[]]
    assert "".join(out) == mot, (mot, out)
    return out, alts


NON_VOYELLES = {"ge", "gu", "qu", "ill", "gn", "d'"}
INSEPARABLES_2 = set("lr")
INSEPARABLES_1 = set("bcdfgptv")


def est_voyelle(u):
    u = u.strip(" -'").lower()
    if u in NON_VOYELLES or not u:
        return False
    return any(c in VOY for c in u)


def unites(mot):
    """Graphèmes (ou morceaux manuels) et leurs pièges, fin muette fusionnée."""
    if mot in MANUEL:
        return [m for m, _ in MANUEL[mot]], [list(a) for _, a in MANUEL[mot]]
    gs = DECOUPES[mot] if DECOUPES.get(mot) else graphemes(mot)
    assert "".join(gs) == mot, (mot, gs)
    alts = [alternatives(gs, k, mot) for k in range(len(gs))]
    fm = fin_muette(gs, mot)
    if fm is not None:
        gs = gs[:-2] + [gs[-2] + gs[-1]]
        alts = alts[:-2] + [[p for p in fm if p != gs[-1]]]
    # séparateurs collés à l'unité d'avant
    out, oa = [], []
    for g, a in zip(gs, alts):
        if g in (" ", "-", "'") and out:
            out[-1] += g
            continue
        out.append(g)
        oa.append(a)
    return out, oa


def syllabes(us):
    """Découpe une suite d'unités en syllabes écrites (va-can-ces, ca-ro-tte, mar-cher).
    Renvoie des listes d'indices d'unités."""
    noyaux = [i for i, u in enumerate(us) if est_voyelle(u)]
    if not noyaux:
        return [list(range(len(us)))]
    coupes = []
    for a, b in zip(noyaux, noyaux[1:]):
        cons = list(range(a + 1, b))
        if us[a].endswith((" ", "-", "'")):
            coupes.append(a + 1)
            continue
        if not cons:
            # « i » devant une voyelle se dit avec elle (fière, infirmière, assiette, impatient) : pas de coupe
            if us[a].lower() == "i" and a > 0 and not est_voyelle(us[a - 1]):
                continue
            coupes.append(b)
        elif us[b][:1].lower() not in VOY:
            coupes.append(b)   # « tio » commence déjà par sa consonne : dic-tio
        elif len(cons) == 1:
            coupes.append(cons[0])
        else:
            x, y = us[cons[-2]], us[cons[-1]]
            if len(x) == 1 and x in INSEPARABLES_1 and y[:1] in INSEPARABLES_2 and len(y) == 1:
                coupes.append(cons[-2])
            else:
                coupes.append(cons[-1])
    bornes = [0] + coupes + [len(us)]
    return [list(range(bornes[i], bornes[i + 1])) for i in range(len(bornes) - 1)]


def leurres(us, alts, idx):
    """Variantes plausibles d'une syllabe : un changement d'abord, puis deux."""
    bon = "".join(us[i] for i in idx)
    simples, doubles = [], []
    porteurs = [i for i in idx if alts[i]]
    for i in porteurs:
        for a in alts[i]:
            simples.append("".join(a if j == i else us[j] for j in idx))
    for n, i in enumerate(porteurs):
        for j in porteurs[n + 1:]:
            for a in alts[i][:2]:
                for b in alts[j][:2]:
                    doubles.append("".join(a if k == i else b if k == j else us[k] for k in idx))
    out = []
    for v in simples + doubles:
        if v != bon and v not in out:
            out.append(v)
    return out


def etapes(mot, pre=""):
    us, alts = unites(mot)
    groupes = syllabes(us)
    # une syllabe qui finit par une consonne double (lett-re) reste avec la suivante
    i = 0
    while i < len(groupes) - 1:
        der = us[groupes[i][-1]]
        if len(der) == 2 and der[0] == der[1] and not est_voyelle(der):
            groupes[i:i + 2] = [groupes[i] + groupes[i + 1]]
        else:
            i += 1
    # Une dernière syllabe muette (« sse », « tte », « ve », « ces ») se dit avec la précédente :
    # on coupe comme à l'oral, mai|tresse, ca|rotte, é|lève (et non maitre|sse).
    i = 1
    while i < len(groupes):
        t = "".join(us[j] for j in groupes[i])
        fin_de_mot = i == len(groupes) - 1 or t.endswith((" ", "-"))
        prec = "".join(us[j] for j in groupes[i - 1])
        if fin_de_mot and MUETTE.match(t.strip(" -")) and not prec.endswith((" ", "-", "'")):
            groupes[i - 1:i + 1] = [groupes[i - 1] + groupes[i]]
        else:
            i += 1
    # Syllabe par syllabe : la première reste seule même sans piège (elle reçoit une majuscule
    # ou une liaison fautive, voir leurres_debut) ; une autre syllabe sans piège se colle à la précédente.
    fus = []
    for g in groupes:
        if fus and not any(alts[i] for i in g):
            fus[-1] = fus[-1] + g
        else:
            fus.append(g)
    # au plus 5 étapes
    while len(fus) > 5:
        k = min(range(len(fus) - 1), key=lambda j: len(fus[j]) + len(fus[j + 1]))
        fus[k:k + 2] = [fus[k] + fus[k + 1]]
    # Mot de plusieurs syllabes : jamais le mot entier dans une bulle (il serait montré mal écrit),
    # on coupe en deux, première syllabe | reste. Un mot d'une syllabe (sac, six, sont) se choisit entier.
    if len(fus) == 1 and len(groupes) > 1:
        fus = [groupes[0], [i for g in groupes[1:] for i in g]]
    res = []
    for k, g in enumerate(fus):
        t = "".join(us[i] for i in g)
        lr = leurres(us, alts, g)
        if not lr:
            lr = leurres_debut(t, pre) if k == 0 else leurres_fin(t)
        elif k == 0:
            # Piège de liaison toujours proposé, en tête (« je vais arriver » → sarriver)
            lr = [x for x in liaisons(t, pre) if x not in lr] + lr
        res.append(dict(t=t, leurres=lr))
    assert "".join(e["t"] for e in res) == mot, (mot, res)
    return res


def leurres_fin(t):
    """Dernière partie sans piège : lettre finale muette oubliée ou ajoutée."""
    if t.endswith("e"):
        return [t[:-1], t + "s"]
    return [t + "e"] + ([t + "s"] if not t.endswith(("s", "x")) else [])


def liaisons(t, pre):
    """Liaison ou enchaînement écrits avec le mot : « je vais arriver » → sa, za ; « une amie » → na."""
    if not (pre and not pre.endswith("'") and t and (t[0] in VOY or (t[0] == "h" and len(t) > 1 and t[1] in VOY))):
        return []
    w = pre.split()[-1].lower()
    if w.endswith(("s", "x", "z")):
        return ["s" + t, "z" + t]
    if w.endswith(("t", "d")):
        return ["t" + t]
    if w.endswith("ne") or w in ("un", "mon", "ton", "son", "en", "on", "bien", "rien", "aucun"):
        return ["n" + t]
    if w.endswith("le") or w in ("il",):
        return ["l" + t]
    return []


def leurres_debut(t, pre):
    """Première syllabe sans piège : liaison ou enchaînement écrits avec le mot, puis majuscule fautive
    (« tu es arrivé » → sa, za, A ; « une amie » → na, A)."""
    return liaisons(t, pre) + [t[0].upper() + t[1:]]


ELISIONS = ("l'", "d'", "j'", "n'", "s'", "c'", "qu'", "m'", "t'")


def decouper_phrase(texte):
    """Phrase -> jetons {t, colle} ; colle = collé au jeton précédent (après l', avant la ponctuation)."""
    jetons = []
    for brut in texte.split():
        if brut in (":", "?", "!", ";"):
            jetons.append(dict(t="\u00a0" + brut, colle=True)); continue
        fin = ""
        while brut and brut[-1] in ".,!?;:":
            fin = brut[-1] + fin; brut = brut[:-1]
        bas = brut.lower()
        el = next((e for e in ELISIONS if bas.startswith(e) and len(bas) > len(e)), None)
        if el and bas != "aujourd'hui":
            jetons.append(dict(t=brut[:len(el)], colle=False))
            jetons.append(dict(t=brut[len(el):], colle=True))
        else:
            jetons.append(dict(t=brut, colle=False))
        if fin:
            jetons.append(dict(t=fin, colle=True))
    return jetons


HOMOPHONES = {"à", "a", "au", "est", "et", "ont", "on", "sont", "son", "sa", "vont"}


def fautes_mot(mot, interdits):
    """Le mot entier écrit avec une seule faute plausible (mêmes pièges que le mode Mot à mot).
    Pas de liaison écrite ni de majuscule ici ; pas de faute qui soit un autre mot des listes
    (« loup » pour « loupe »), sauf pour les homophones travaillés exprès (à/a, son/sont…)."""
    et = etapes(mot, "")
    acc = variantes(mot)
    out = []
    for k, e in enumerate(et):
        for x in e["leurres"]:
            faux = "".join(x if j == k else o["t"] for j, o in enumerate(et))
            if faux in acc or faux.lower() == mot.lower() or faux in out:
                continue
            if faux != faux.lower() and faux != maj(mot):   # majuscule : seulement « Novembre », « Français »
                continue
            if faux.lower() in interdits and mot not in HOMOPHONES:
                continue
            out.append(faux)
    return out


def phrases(mots):
    """Phrases de la chasse aux fautes : chaque mot des listes y est repéré, avec ses fautes possibles."""
    par_cible = {}
    for m in mots:
        if " " not in m["cible"]:
            par_cible.setdefault(m["cible"].lower(), m)   # la première liste où il apparaît
    res = []
    for n, ligne in enumerate((ICI / "tools" / "phrases.txt").read_text().splitlines()):
        ligne = ligne.strip()
        if not ligne or ligne.startswith("#"):
            continue
        jetons = decouper_phrase(ligne)
        pieges = []
        for i, j in enumerate(jetons):
            m = par_cible.get(j["t"].lower())
            if not m:
                continue
            fs = fautes_mot(j["t"].lower(), par_cible)
            if i == 0:
                fs = [maj(f) for f in fs]
            if fs:
                j["mot"] = m["id"]; j["fautes"] = fs[:4]
                pieges.append(m["liste"])
        if not pieges:
            print("  phrase sans mot des listes :", ligne)
            continue
        res.append(dict(id=f"ph-{len(res) + 1:03d}", texte=ligne, liste=max(pieges), jetons=jetons))
    return res


# Leurres des fins de mots : la bonne fin et 3 autres, dans l'ordre de plausibilité.
LEURRES_FIN = {
    "s": ["x", "nt", ""], "x": ["s", "nt", ""], "nt": ["s", "", "x"], "": ["s", "nt", "x"],
    "e": ["", "s", "es"], "es": ["e", "s", ""], "ons": ["ont", "ent", "e"],
    "t": ["d", "s", ""], "d": ["t", "s", ""], "p": ["t", "d", ""], "c": ["t", "d", ""],
}


def fins(mots):
    """Phrases du mode « Ce qu'on n'entend pas » (tools/fins.txt)."""
    par_cible = {}
    for m in mots:
        par_cible.setdefault(m["cible"].lower(), m)
    res, familles = [], {}
    for ligne in (ICI / "tools" / "fins.txt").read_text().splitlines():
        ligne = ligne.strip()
        if not ligne or ligne.startswith("#"):
            continue
        # les espaces dans les accolades ne coupent pas les mots
        protege = re.sub(r"\{[^}]*\}", lambda x: x.group(0).replace(" ", "\u0001"), ligne)
        jetons, texte = [], []
        for brut in protege.split():
            m = re.match(r"^(.*?)\{([^}]*)\}(.*)$", brut)
            if not m:
                jetons.append(dict(t=brut)); texte.append(brut); continue
            base, code, apres = m.group(1), m.group(2).replace("\u0001", " "), m.group(3)
            if "#" in code:
                fin, fam = code.split("#")
                trou = dict(t=base, fin=fin, famille=fam)
                familles[fam] = ident(fam)
            else:
                fin, reste = code.split("@")
                cmd, aide = reste.split(":")
                trou = dict(t=base, fin=fin, cmd=cmd, aide=aide)
            trou["choix"] = [fin] + LEURRES_FIN[fin]
            mot = par_cible.get((base + fin).lower())
            if mot:
                trou["mot"] = mot["id"]
            jetons.append(trou)
            if apres:
                jetons.append(dict(t=apres, colle=True))
            texte.append(base + fin + apres)
        # repère les mots qui commandent (la première suite de jetons qui les écrit, avant le trou)
        for i, j in enumerate(jetons):
            if "cmd" not in j:
                continue
            cible = j["cmd"].split()
            mots_vus = [(k, (x["t"] + x.get("fin", ""))) for k, x in enumerate(jetons[:i])]
            for a in range(len(mots_vus)):
                if [w for _, w in mots_vus[a:a + len(cible)]] == cible:
                    j["cmdI"] = [k for k, _ in mots_vus[a:a + len(cible)]]
                    break
            assert "cmdI" in j, (ligne, j["cmd"])
        listes = [par_cible[(j["t"] + j["fin"]).lower()]["liste"] for j in jetons if "fin" in j and (j["t"] + j["fin"]).lower() in par_cible]
        res.append(dict(id=f"fi-{len(res) + 1:03d}", texte=" ".join(texte).replace(" .", ".").replace(" ,", ","),
                        liste=max(listes) if listes else 1, jetons=jetons))
    return res, familles


def maj(t):
    return t[:1].upper() + t[1:]


def variantes(cible):
    """Orthographe rectifiée et traditionnelle : les deux sont acceptées."""
    v = {cible}
    trad = {"maitresse": "maîtresse", "gouter": "goûter", "fraiche": "fraîche", "boite": "boîte"}
    for r, t in trad.items():
        if r in cible:
            v.add(cible.replace(r, t))
        if t in cible:
            v.add(cible.replace(t, r))
    if "œ" in cible:
        v.add(cible.replace("œ", "oe"))
    return sorted(v)


def ident(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = s.replace("œ", "oe")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def main():
    src = json.loads(SOURCE.read_text())
    mots, vus = [], set()
    for liste in src["listes"]:
        for niv in (1, 2):
            for brut in liste[f"niveau{niv}"]:
                for f in normaliser(brut):
                    f = avec_contexte(f)
                    cible = f["cible"]
                    acc = variantes(cible)
                    et = etapes(cible, f["pre"])
                    # Début de phrase : majuscule. Si le mot ouvre la phrase, c'est lui qui la prend,
                    # et le piège devient l'oubli de la majuscule (« Six » / « six »).
                    if f["pre"]:
                        f["pre"] = maj(f["pre"])
                    else:
                        e0, bas = et[0], et[0]["t"]
                        e0["t"] = maj(bas)
                        e0["leurres"] = [bas] + [maj(x) for x in e0["leurres"] if maj(x) != e0["t"]]
                        cible = maj(cible)
                        acc = [maj(a) for a in acc]
                    for k, e in enumerate(et):
                        garde = []
                        for x in e["leurres"]:
                            if e["t"][-1:] in (" ", "-") and not x.endswith(e["t"][-1]):
                                x += e["t"][-1]
                            mot_faux = "".join(x if j == k else o["t"] for j, o in enumerate(et))
                            if mot_faux not in acc and x not in garde and x != e["t"]:
                                garde.append(x)
                        e["leurres"] = garde[:3]
                    base = ident(f["dit"])
                    i, mid = 2, base
                    while mid in vus:
                        mid = f"{base}-{i}"; i += 1
                    vus.add(mid)
                    mots.append(dict(id=mid, liste=liste["numero"], niveau=niv, source=brut,
                                     pre=f["pre"], cible=cible, post=f["post"], dit=f["dit"],
                                     etapes=et, acceptes=acc))
    SORTIE.parent.mkdir(parents=True, exist_ok=True)
    titres = {l["numero"]: l["titre"] for l in src["listes"]}
    ph = phrases(mots)
    fi, familles = fins(mots)
    SORTIE.write_text(json.dumps(dict(source=src["source"], titres=titres, mots=mots, phrases=ph, fins=fi,
                                      familles=familles), ensure_ascii=False, indent=1))
    print(len(mots), "mots,", len(ph), "phrases,", len(fi), "phrases à fins ->", SORTIE)


if __name__ == "__main__":
    main()
