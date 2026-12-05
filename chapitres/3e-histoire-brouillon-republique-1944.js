/*
  BROUILLON rédigé par Claude pour le prototype de « Repères » : à relire avant de le proposer aux élèves.
  Pour l'activer : ajouter dans liste.js la ligne
    { id: "3e-histoire-brouillon-republique-1944", niveau: "3e", matiere: "Histoire", titre: "La République de 1944 à nos jours" },
  (et renommer le fichier si tu veux enlever « brouillon » : le nom du fichier = l'id).
*/
window.CHAPITRE = {
  id: "3e-histoire-brouillon-republique-1944",
  niveau: "3e",
  matiere: "Histoire",
  titre: "La République de 1944 à nos jours",
  titreCourt: "La République de 1944 à nos jours",
  parties: [],
  /* Repères du chapitre : une ligne par fiche, champs séparés par |
       type | recto | verso | quand | indices
     type : date, notion, personnage ou lieu.
     quand : pour les dates (1917 · 1914-1918 · 1940-06-18 · -3300 · -52).
     indices : pour « Qui suis-je ? », du plus difficile au plus facile, séparés par ;
     Les questions de définition de la fiche (« Qu'est-ce que… ? ») deviennent déjà
     des notions toutes seules : inutile de les recopier ici. */
  reperes: `
date | 1944 | Libération de la France ; droit de vote des femmes | 1944
date | 1981 | Alternance : élection du socialiste François Mitterrand à la présidence | 1981
personnage | Charles de Gaulle | Chef de la France libre, fondateur et premier président de la Ve République |  | Je suis un militaire devenu homme politique ; Je lance un appel depuis Londres le 18 juin 1940 ; Je suis le premier président de la Ve République
personnage | Simone Veil | Rescapée d'Auschwitz, ministre de la Santé, présidente du Parlement européen |  | J'ai survécu à la déportation à Auschwitz ; Ministre de la Santé, je fais voter en 1975 la loi autorisant l'IVG ; Je deviens en 1979 la première présidente du Parlement européen élu
personnage | François Mitterrand | Président socialiste de la République de 1981 à 1995 |  | J'ai été plusieurs fois ministre sous la IVe République ; Je suis le premier socialiste élu président sous la Ve République ; Je préside la République de 1981 à 1995
`
};
