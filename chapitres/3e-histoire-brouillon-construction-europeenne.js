/*
  BROUILLON rédigé par Claude pour le prototype de « Repères » : à relire avant de le proposer aux élèves.
  Pour l'activer : ajouter dans liste.js la ligne
    { id: "3e-histoire-brouillon-construction-europeenne", niveau: "3e", matiere: "Histoire", titre: "La construction européenne" },
  (et renommer le fichier si tu veux enlever « brouillon » : le nom du fichier = l'id).
*/
window.CHAPITRE = {
  id: "3e-histoire-brouillon-construction-europeenne",
  niveau: "3e",
  matiere: "Histoire",
  titre: "La construction européenne",
  titreCourt: "La construction européenne",
  parties: [],
  /* Repères du chapitre : une ligne par fiche, champs séparés par |
       type | recto | verso | quand | indices
     type : date, notion, personnage ou lieu.
     quand : pour les dates (1917 · 1914-1918 · 1940-06-18 · -3300 · -52).
     indices : pour « Qui suis-je ? », du plus difficile au plus facile, séparés par ;
     Les questions de définition de la fiche (« Qu'est-ce que… ? ») deviennent déjà
     des notions toutes seules : inutile de les recopier ici. */
  reperes: `
date | 1957 | Traités de Rome : naissance de la Communauté économique européenne (CEE) | 1957
date | 1992 | Traité de Maastricht : naissance de l'Union européenne | 1992
`
};
