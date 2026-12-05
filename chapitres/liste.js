/*
  Liste des chapitres proposés aux élèves, dans l'ordre d'affichage.
  Pour ajouter un chapitre : créer son fichier dans ce dossier, puis ajouter une ligne ici.
  Le jeu n'utilise que « id » (= nom du fichier sans ".js").
  Le titre, le niveau et la matière affichés viennent du fichier du chapitre
  (titreCourt, niveau, matiere) : c'est là qu'il faut les modifier.
  Les autres champs ci-dessous servent seulement à t'y retrouver.
*/
window.LISTE_CHAPITRES = [
  { id: "6e-histoire-ch1-debuts-humanite", niveau: "6e", matiere: "Histoire",
    titre: "Ch. 1 – Les débuts de l'humanité",
    sousTitre: "Toumaï, Lucy, Homo sapiens, Paléolithique, art pariétal" },
  { id: "6e-histoire-ch2-revolution-neolithique", niveau: "6e", matiere: "Histoire",
    titre: "Ch. 2 – La révolution du Néolithique",
    sousTitre: "Agriculture, sédentarisation, artisanat, dates, chiffres romains" },
  { id: "6e-histoire-ch3-premiers-etats-ecritures", niveau: "6e", matiere: "Histoire",
    titre: "Ch. 3 – Premiers États, premières écritures",
    sousTitre: "Cités-États de Mésopotamie, Égypte des pharaons, cunéiforme et hiéroglyphes" },
  { id: "5e-histoire-ch2-debuts-islam", niveau: "5e", matiere: "Histoire",
    titre: "Ch. 2 – Les débuts de l'islam",
    sousTitre: "Muhammad, le Coran, les califats, la mosquée, les croisades" },
  { id: "6e-geographie-ch1-monde-habite", niveau: "6e", matiere: "Géographie",
    titre: "Ch. 1 – Le monde habité",
    sousTitre: "Foyers de peuplement, densités, littoraux, exode rural, facteurs" },
  { id: "3e-histoire-ch1-civils-et-militaires", niveau: "3e", matiere: "Histoire",
    titre: "Ch. 1 – Civils et militaires dans la Première Guerre mondiale (1914-1918)",
    sousTitre: "Guerre totale, génocide arménien, révolutions de 1917, traité de Versailles" },
  { id: "3e-histoire-ch2-totalitarismes", niveau: "3e", matiere: "Histoire",
    titre: "Ch. 2 – Démocraties fragilisées et expériences totalitaires dans l'Europe de l'entre-deux-guerres",
    sousTitre: "URSS de Staline, Allemagne nazie, la France du Front populaire" },
  { id: "3e-geographie-ch1-aires-urbaines", niveau: "3e", matiere: "Géographie",
    titre: "Ch. 1 – Les aires urbaines",
    sousTitre: "Ville-centre, périurbanisation, étalement urbain, acteurs" },
  { id: "3e-emc-ch1-regles-du-jeu-democratique", niveau: "3e", matiere: "EMC",
    titre: "Ch. 1 – Les règles du jeu démocratique",
    sousTitre: "Constitution, pouvoirs, loi, QPC, citoyenneté européenne, institutions" }
];
