/*
  BROUILLON rédigé par Claude pour le prototype de « Repères » : à relire avant de le proposer aux élèves.
  Pour l'activer : ajouter dans liste.js la ligne
    { id: "3e-geographie-brouillon-amenager-le-territoire", niveau: "3e", matiere: "Géographie", titre: "Aménager le territoire" },
  (et renommer le fichier si tu veux enlever « brouillon » : le nom du fichier = l'id).
*/
window.CHAPITRE = {
  id: "3e-geographie-brouillon-amenager-le-territoire",
  niveau: "3e",
  matiere: "Géographie",
  titre: "Aménager le territoire",
  titreCourt: "Aménager le territoire",
  parties: [],
  /* Repères du chapitre : une ligne par fiche, champs séparés par |
       type | recto | verso | quand | indices
     type : date, notion, personnage ou lieu.
     quand : pour les dates (1917 · 1914-1918 · 1940-06-18 · -3300 · -52).
     indices : pour « Qui suis-je ? », du plus difficile au plus facile, séparés par ;
     Les questions de définition de la fiche (« Qu'est-ce que… ? ») deviennent déjà
     des notions toutes seules : inutile de les recopier ici. */
  reperes: `
notion | Aménagement du territoire | Actions des acteurs publics et privés pour organiser l'espace et réduire les inégalités entre territoires
notion | Acteur | Personne ou groupe (État, collectivités, entreprises, associations, habitants) qui agit sur un territoire
notion | Collectivité territoriale | Division du territoire administrée par des élus : commune, département, région
notion | Inégalités territoriales | Différences de richesse, d'équipements ou d'accès aux services entre les territoires
notion | Enclavement | Situation d'un territoire difficile d'accès, mal relié aux réseaux de transport
notion | Désenclavement | Actions pour mieux relier un territoire isolé aux réseaux de transport et de communication
notion | Métropole | Grande ville qui concentre population, activités et fonctions de commandement, et rayonne sur un vaste territoire
notion | LGV (ligne à grande vitesse) | Voie ferrée construite pour la circulation des trains à grande vitesse (TGV)
notion | Développement durable | Développement qui répond aux besoins du présent sans compromettre ceux des générations futures
notion | FEDER (fonds européens) | Aides de l'Union européenne qui financent des projets pour réduire les écarts entre les régions
`
};
