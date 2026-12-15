"""Génère js/data/listes.js à partir du livret (ressources/donnees/) et des phrases (tools/).
Usage : python3 tools/build_data.py  (depuis le dossier du projet)"""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
listes = json.load(open(os.path.join(R, '..', '..', 'ressources', 'donnees', 'listes-graphemo-theme1.json')))['listes']
ex = {}
for line in open(os.path.join(R, 'tools/phrases_exemples.txt')):
    line = line.strip()
    if not line or line.startswith('#'): continue
    k, v = line.split('|', 1); ex[k] = v
dic = {}
for line in open(os.path.join(R, 'tools/dictees.txt')):
    line = line.strip()
    if not line or line.startswith('#'): continue
    n, ph, src = line.split('|')
    dic.setdefault(int(n), []).append({'groupes': [g.strip() for g in ph.split('/')], 'source': src})
def expand(raw):
    if raw == 'à/au': return ['à', 'au']
    if raw == 'son/sa': return ['son', 'sa']
    return [raw]
missing = []
out = []
for L in listes:
    item = {'n': L['numero'], 'titre': L['titre'], 'mots': [], 'dictees': dic.get(L['numero'], [])}
    for niv, key in ((1, 'niveau1'), (2, 'niveau2')):
        for raw in L[key]:
            for w in expand(raw):
                if w not in ex: missing.append(w)
                item['mots'].append({'brut': w, 'niv': niv, 'ex': ex.get(w, '')})
    out.append(item)
if missing: raise SystemExit('Phrases manquantes : %s' % missing)
js = '// Fichier généré par tools/build_data.py : ne pas modifier à la main.\n'
js += '// Source : Graphémo CE1-CE2, Mon livret de mots, Thème 1 (MDI 2023).\n'
js += 'export const LISTES = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n'
os.makedirs(os.path.join(R, 'js/data'), exist_ok=True)
open(os.path.join(R, 'js/data/listes.js'), 'w').write(js)
print('ok', len(out), 'listes', sum(len(x['mots']) for x in out), 'mots')
