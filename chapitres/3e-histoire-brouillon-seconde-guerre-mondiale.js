/*
  BROUILLON rédigé par Claude pour le prototype de « Repères » : à relire avant de le proposer aux élèves.
  Pour l'activer : ajouter dans liste.js la ligne
    { id: "3e-histoire-brouillon-seconde-guerre-mondiale", niveau: "3e", matiere: "Histoire", titre: "La Seconde Guerre mondiale" },
  (et renommer le fichier si tu veux enlever « brouillon » : le nom du fichier = l'id).
*/
window.CHAPITRE = {
  id: "3e-histoire-brouillon-seconde-guerre-mondiale",
  niveau: "3e",
  matiere: "Histoire",
  titre: "La Seconde Guerre mondiale",
  titreCourt: "La Seconde Guerre mondiale",
  parties: [],
  /* Repères du chapitre : une ligne par fiche, champs séparés par |
       type | recto | verso | quand | indices
     type : date, notion, personnage ou lieu.
     quand : pour les dates (1917 · 1914-1918 · 1940-06-18 · -3300 · -52).
     indices : pour « Qui suis-je ? », du plus difficile au plus facile, séparés par ;
     Les questions de définition de la fiche (« Qu'est-ce que… ? ») deviennent déjà
     des notions toutes seules : inutile de les recopier ici. */
  reperes: `
date | 1939-1945 | Seconde Guerre mondiale | 1939-1945
date | 18 juin 1940 | Appel du général de Gaulle, depuis Londres, à poursuivre le combat | 1940-06-18
date | 1945 | Fin de la Seconde Guerre mondiale (8 mai en Europe) ; bombes atomiques sur Hiroshima et Nagasaki | 1945
personnage | Philippe Pétain | Maréchal, chef de l'État français (régime de Vichy) de 1940 à 1944 |  | On me surnomme le « vainqueur de Verdun » ; Je signe l'armistice avec l'Allemagne en juin 1940 ; Je dirige le régime de Vichy et choisis la collaboration
personnage | Jean Moulin | Résistant chargé par de Gaulle d'unifier la Résistance intérieure |  | J'étais préfet avant la guerre ; De Gaulle me charge d'unifier les mouvements de résistance ; Je fonde le Conseil national de la Résistance en 1943 puis je suis arrêté et meurs
lieu | Auschwitz-Birkenau | Le plus grand centre de mise à mort nazi, en Pologne occupée |  | Je me trouve en Pologne occupée ; Je suis à la fois un camp de concentration et un centre de mise à mort ; Plus d'un million de Juifs y ont été assassinés
lieu | Hiroshima | Ville japonaise détruite par la première bombe atomique (6 août 1945) |  | Je suis une ville du Japon ; J'ai été frappée le 6 août 1945 ; J'ai été détruite par la première bombe atomique utilisée dans une guerre
`
};
