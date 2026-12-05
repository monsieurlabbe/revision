/*
  BROUILLON rédigé par Claude pour le prototype de « Repères » : à relire avant de le proposer aux élèves.
  Pour l'activer : ajouter dans liste.js la ligne
    { id: "3e-histoire-brouillon-monde-depuis-1945", niveau: "3e", matiere: "Histoire", titre: "Le monde depuis 1945" },
  (et renommer le fichier si tu veux enlever « brouillon » : le nom du fichier = l'id).
*/
window.CHAPITRE = {
  id: "3e-histoire-brouillon-monde-depuis-1945",
  niveau: "3e",
  matiere: "Histoire",
  titre: "Le monde depuis 1945",
  titreCourt: "Le monde depuis 1945",
  parties: [],
  /* Repères du chapitre : une ligne par fiche, champs séparés par |
       type | recto | verso | quand | indices
     type : date, notion, personnage ou lieu.
     quand : pour les dates (1917 · 1914-1918 · 1940-06-18 · -3300 · -52).
     indices : pour « Qui suis-je ? », du plus difficile au plus facile, séparés par ;
     Les questions de définition de la fiche (« Qu'est-ce que… ? ») deviennent déjà
     des notions toutes seules : inutile de les recopier ici. */
  reperes: `
date | 1947 | Indépendance de l'Inde ; début de la guerre froide | 1947
date | 1961 | Construction du mur de Berlin | 1961
date | 1962 | Fin de la guerre d'Algérie : indépendance de l'Algérie | 1962
date | 1989 | Chute du mur de Berlin | 1989
lieu | Berlin | Ville coupée par un mur de 1961 à 1989, symbole de la guerre froide |  | Après 1945, je suis partagée entre quatre puissances ; En 1948-1949, je subis un blocus ; Un mur me coupe en deux de 1961 à 1989
`
};
