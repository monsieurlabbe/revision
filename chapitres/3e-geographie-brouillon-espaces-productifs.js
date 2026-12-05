/*
  BROUILLON rédigé par Claude pour le prototype de « Repères » : à relire avant de le proposer aux élèves.
  Pour l'activer : ajouter dans liste.js la ligne
    { id: "3e-geographie-brouillon-espaces-productifs", niveau: "3e", matiere: "Géographie", titre: "Les espaces productifs" },
  (et renommer le fichier si tu veux enlever « brouillon » : le nom du fichier = l'id).
*/
window.CHAPITRE = {
  id: "3e-geographie-brouillon-espaces-productifs",
  niveau: "3e",
  matiere: "Géographie",
  titre: "Les espaces productifs",
  titreCourt: "Les espaces productifs",
  parties: [],
  /* Repères du chapitre : une ligne par fiche, champs séparés par |
       type | recto | verso | quand | indices
     type : date, notion, personnage ou lieu.
     quand : pour les dates (1917 · 1914-1918 · 1940-06-18 · -3300 · -52).
     indices : pour « Qui suis-je ? », du plus difficile au plus facile, séparés par ;
     Les questions de définition de la fiche (« Qu'est-ce que… ? ») deviennent déjà
     des notions toutes seules : inutile de les recopier ici. */
  reperes: `
notion | Espace productif | Espace aménagé et utilisé pour produire des richesses (agriculture, industrie, services)
notion | Mondialisation | Mise en relation des territoires du monde par les échanges de marchandises, de capitaux, d'informations et de personnes
notion | Délocalisation | Transfert d'une activité de production vers un autre pays, souvent là où la main-d'œuvre coûte moins cher
notion | Désindustrialisation | Recul des activités et des emplois industriels dans un territoire
notion | Technopôle | Espace qui rassemble des entreprises de haute technologie, des universités et des centres de recherche
notion | Pôle de compétitivité | Regroupement d'entreprises, de laboratoires et de centres de formation d'un même domaine pour innover ensemble
notion | Zone industrialo-portuaire (ZIP) | Espace industriel installé dans un port pour transformer les matières premières arrivées par la mer
notion | Agriculture productiviste | Agriculture qui recherche les rendements les plus élevés grâce à la mécanisation, aux engrais et aux techniques modernes
notion | AOP (appellation d'origine protégée) | Label qui garantit qu'un produit est fabriqué dans un territoire précis, selon un savoir-faire reconnu
notion | Tertiarisation | Augmentation de la part des services (secteur tertiaire) dans l'économie et les emplois
notion | Hub | Plateforme (aéroport, port) où les flux de passagers ou de marchandises se concentrent puis sont redistribués
notion | Littoralisation | Concentration de la population et des activités sur les littoraux
lieu | Fos-sur-Mer | Zone industrialo-portuaire du port de Marseille |  | Je suis située sur le littoral méditerranéen ; Je fais partie du Grand port maritime de Marseille ; Raffineries et sidérurgie s'y concentrent au bord de la mer
lieu | Roissy-Charles-de-Gaulle | Premier aéroport de France, hub international au nord de Paris |  | Je me trouve au nord de Paris ; Je suis un hub qui relie la France au monde entier ; Je suis le premier aéroport de France
lieu | La Défense | Quartier d'affaires de la métropole parisienne |  | Je suis à l'ouest de Paris ; Mes tours accueillent les sièges de grandes entreprises ; Je suis le premier quartier d'affaires d'Europe
lieu | Toulouse | Métropole du sud-ouest, capitale de l'aéronautique (Airbus) |  | Je suis une métropole du sud-ouest ; On me surnomme la « ville rose » ; Airbus y assemble ses avions
`
};
