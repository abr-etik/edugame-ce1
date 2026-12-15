// Rapaces à faire éclore, dans l'ordre. Le premier est offert au départ.
// forme : silhouette utilisée (faucon posé, planeur, milan, hibou, chouette).
export const RAPACES = [
  { nom: "Faucon crécerelle", latin: "Falco tinnunculus", forme: "faucon", fait: "Il fait du « vol sur place » pour repérer les campagnols." },
  { nom: "Buse variable", latin: "Buteo buteo", forme: "planeur", fait: "On la voit souvent posée sur un piquet, au bord des routes." },
  { nom: "Chouette hulotte", latin: "Strix aluco", forme: "chouette", fait: "La nuit, en forêt, on entend son « hou-hou »." },
  { nom: "Faucon pèlerin", latin: "Falco peregrinus", forme: "faucon", fait: "En piqué, il dépasse 300 km/h : c'est l'animal le plus rapide." },
  { nom: "Épervier d'Europe", latin: "Accipiter nisus", forme: "faucon", fait: "Il surgit des haies pour attraper les petits oiseaux. La femelle est bien plus grande que le mâle." },
  { nom: "Effraie des clochers", latin: "Tyto alba", forme: "chouette", fait: "Sa face blanche a la forme d'un cœur." },
  { nom: "Milan royal", latin: "Milvus milvus", forme: "milan", fait: "Sa longue queue rousse est fourchue." },
  { nom: "Hibou moyen-duc", latin: "Asio otus", forme: "hibou", fait: "Il a de longues aigrettes et des yeux orange." },
  { nom: "Autour des palombes", latin: "Accipiter gentilis", forme: "faucon", fait: "Il chasse dans les forêts. Il ressemble à un grand épervier." },
  { nom: "Balbuzard pêcheur", latin: "Pandion haliaetus", forme: "planeur", fait: "Il plonge les pattes en avant pour attraper des poissons." },
  { nom: "Chevêche d'Athéna", latin: "Athene noctua", forme: "chouette", fait: "Petite chouette d'environ 22 cm, elle chasse aussi le jour." },
  { nom: "Busard des roseaux", latin: "Circus aeruginosus", forme: "planeur", fait: "Il vole au ras des roseaux, les ailes levées en V." },
  { nom: "Circaète Jean-le-Blanc", latin: "Circaetus gallicus", forme: "planeur", fait: "Il se nourrit surtout de serpents." },
  { nom: "Aigle royal", latin: "Aquila chrysaetos", forme: "planeur", fait: "Ses ailes ouvertes mesurent plus de 2 mètres." },
  { nom: "Hibou grand-duc", latin: "Bubo bubo", forme: "hibou", fait: "C'est le plus grand hibou d'Europe." },
  { nom: "Vautour fauve", latin: "Gyps fulvus", forme: "planeur", fait: "Il plane pendant des heures et vit en groupe dans les falaises." },
  { nom: "Faucon hobereau", latin: "Falco subbuteo", forme: "faucon", fait: "Il attrape des libellules en plein vol." },
  { nom: "Bondrée apivore", latin: "Pernis apivorus", forme: "planeur", fait: "Elle déterre les nids de guêpes pour manger les larves." },
  { nom: "Harfang des neiges", latin: "Bubo scandiacus", forme: "chouette", fait: "Cette grande chouette blanche vit dans le Grand Nord." },
  { nom: "Gypaète barbu", latin: "Gypaetus barbatus", forme: "planeur", fait: "Il laisse tomber les os sur les rochers pour les casser." },
  { nom: "Pygargue à queue blanche", latin: "Haliaeetus albicilla", forme: "planeur", fait: "Un des plus grands aigles d'Europe. Il pêche des poissons." },
  { nom: "Faucon émerillon", latin: "Falco columbarius", forme: "faucon", fait: "C'est le plus petit faucon d'Europe." },
  { nom: "Aigle de Bonelli", latin: "Aquila fasciata", forme: "planeur", fait: "Très rare en France, il vit dans le Sud." },
  { nom: "Chouette de Tengmalm", latin: "Aegolius funereus", forme: "chouette", fait: "Elle vit dans les forêts de montagne." },
];

// Œufs nécessaires pour chaque éclosion : le premier vient vite, puis c'est plus long.
export function oeufsPourEclosion(n) {
  return Math.min(20 + n * 10, 70);
}
