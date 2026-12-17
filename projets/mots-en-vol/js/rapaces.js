// Territoires de France à découvrir avec les plumes, et rapaces à faire éclore avec les œufs.
// Planches : John Gould, The Birds of Great Britain (1862-1873), domaine public, via Wikimedia Commons.
// img/planches/ : planche entière recadrée (sans la légende) ; img/vignettes/ : recadrage sur l'oiseau.
// img: false → planche pas encore préparée : l'oiseau est montré « bientôt ».
// forme : silhouette de secours (faucon, chouette, hibou, planeur).

export const TERRITOIRES = [
  { id: "jardins", nom: "Jardins et villes", court: "Jardins", prix: 0, x: 150, y: 70, ico: "🌷" },
  { id: "campagne", nom: "Campagne", court: "Campagne", prix: 15, x: 130, y: 150, ico: "🌾" },
  { id: "foret", nom: "Forêts", court: "Forêt", prix: 35, x: 215, y: 105, ico: "🌲" },
  { id: "marais", nom: "Marais et lacs", court: "Marais", prix: 60, x: 82, y: 222, ico: "🪶" },
  { id: "montagne", nom: "Montagnes", court: "Montagne", prix: 90, x: 232, y: 198, ico: "⛰️" },
  { id: "littoral", nom: "Bord de mer", court: "Littoral", prix: 130, x: 42, y: 112, ico: "🌊" },
];

// Rareté → prix en œufs et couleur de la gemme.
export const RARETES = {
  commun: { prix: 15, couleur: "#5fb0ff", nom: "commun" },
  peu: { prix: 25, couleur: "#3fbf6a", nom: "peu commun" },
  rare: { prix: 40, couleur: "#b26bff", nom: "rare" },
  tresrare: { prix: 60, couleur: "#ff8a2a", nom: "très rare" },
};

export const RAPACES = [
  // Jardins et villes
  { id: "crecerelle", nom: "Faucon crécerelle", latin: "Falco tinnunculus", t: "jardins", r: "commun", img: true, forme: "faucon",
    fait: "Il fait du « vol sur place » pour repérer les campagnols." },
  { id: "hulotte", nom: "Chouette hulotte", latin: "Strix aluco", t: "jardins", r: "commun", img: true, forme: "chouette",
    fait: "La nuit, dans les parcs et les bois, on entend son « hou-hou »." },
  { id: "effraie", nom: "Effraie des clochers", latin: "Tyto alba", t: "jardins", r: "peu", img: true, forme: "chouette",
    fait: "Sa face blanche a la forme d'un cœur. Elle niche dans les granges et les clochers." },
  { id: "epervier", nom: "Épervier d'Europe", latin: "Accipiter nisus", t: "jardins", r: "peu", img: true, forme: "faucon",
    fait: "Il surgit des haies pour attraper les petits oiseaux. La femelle est bien plus grande que le mâle." },
  { id: "pelerin", nom: "Faucon pèlerin", latin: "Falco peregrinus", t: "jardins", r: "rare", img: true, forme: "faucon",
    fait: "En piqué, il dépasse 300 km/h. Il niche parfois en haut des cathédrales." },
  // Campagne
  { id: "buse", nom: "Buse variable", latin: "Buteo buteo", t: "campagne", r: "commun", img: true, forme: "faucon",
    fait: "On la voit souvent posée sur un piquet, au bord des routes." },
  { id: "cheveche", nom: "Chevêche d'Athéna", latin: "Athene noctua", t: "campagne", r: "peu", img: true, forme: "chouette",
    fait: "Petite chouette d'environ 22 cm, elle chasse aussi le jour." },
  { id: "petitduc", nom: "Hibou petit-duc", latin: "Otus scops", t: "campagne", r: "peu", img: true, forme: "hibou",
    fait: "Pas plus gros qu'un merle. Les nuits d'été, il siffle « tiou… tiou… » toutes les trois secondes." },
  { id: "milan", nom: "Milan royal", latin: "Milvus milvus", t: "campagne", r: "rare", img: true, forme: "planeur",
    fait: "Sa longue queue rousse est fourchue." },
  { id: "busardcendre", nom: "Busard cendré", latin: "Circus pygargus", t: "campagne", r: "rare", img: true, forme: "planeur",
    fait: "Il niche par terre, au milieu des champs de blé." },
  // Forêts
  { id: "milannoir", nom: "Milan noir", latin: "Milvus migrans", t: "foret", r: "commun", img: true, forme: "planeur",
    fait: "Il passe l'hiver en Afrique et revient en France au printemps." },
  { id: "bondree", nom: "Bondrée apivore", latin: "Pernis apivorus", t: "foret", r: "peu", img: true, forme: "planeur",
    fait: "Elle déterre les nids de guêpes pour manger les larves." },
  { id: "autour", nom: "Autour des palombes", latin: "Accipiter gentilis", t: "foret", r: "rare", img: true, forme: "faucon",
    fait: "Il chasse dans les forêts. Il ressemble à un grand épervier." },
  { id: "hobereau", nom: "Faucon hobereau", latin: "Falco subbuteo", t: "foret", r: "rare", img: true, forme: "faucon",
    fait: "Il attrape des libellules en plein vol." },
  // Marais et lacs
  { id: "busardroseaux", nom: "Busard des roseaux", latin: "Circus aeruginosus", t: "marais", r: "peu", img: true, forme: "planeur",
    fait: "Il vole au ras des roseaux, les ailes levées en V." },
  { id: "hiboumarais", nom: "Hibou des marais", latin: "Asio flammeus", t: "marais", r: "rare", img: true, forme: "hibou",
    fait: "Il chasse le jour, en volant bas au-dessus des prairies humides." },
  { id: "balbuzard", nom: "Balbuzard pêcheur", latin: "Pandion haliaetus", t: "marais", r: "rare", img: true, forme: "planeur",
    fait: "Il plonge les pattes en avant pour attraper des poissons." },
  // Montagnes
  { id: "grandduc", nom: "Hibou grand-duc", latin: "Bubo bubo", t: "montagne", r: "rare", img: true, forme: "hibou",
    fait: "C'est le plus grand hibou d'Europe." },
  { id: "tengmalm", nom: "Chouette de Tengmalm", latin: "Aegolius funereus", t: "montagne", r: "rare", img: true, forme: "chouette",
    fait: "Elle vit dans les forêts de montagne et niche dans les trous de pics." },
  { id: "aigle", nom: "Aigle royal", latin: "Aquila chrysaetos", t: "montagne", r: "tresrare", img: true, forme: "planeur",
    fait: "Ses ailes ouvertes mesurent plus de 2 mètres." },
  { id: "percnoptere", nom: "Vautour percnoptère", latin: "Neophron percnopterus", t: "montagne", r: "tresrare", img: true, forme: "planeur",
    fait: "Il se sert de cailloux pour casser les œufs." },
  // Bord de mer
  { id: "emerillon", nom: "Faucon émerillon", latin: "Falco columbarius", t: "littoral", r: "rare", img: true, forme: "faucon",
    fait: "C'est le plus petit faucon d'Europe. L'hiver, il chasse sur les côtes." },
  { id: "pygargue", nom: "Pygargue à queue blanche", latin: "Haliaeetus albicilla", t: "littoral", r: "tresrare", img: true, forme: "planeur",
    fait: "Un des plus grands aigles d'Europe. Il pêche des poissons." },
];

export const OFFERT = "crecerelle";
export const parId = Object.fromEntries(RAPACES.map(r => [r.id, r]));
export const prix = r => RARETES[r.r].prix;
export const planche = r => `img/planches/${r.id}.webp`;
export const vignette = r => `img/vignettes/${r.id}.webp`;
export const territoire = id => TERRITOIRES.find(t => t.id === id);
