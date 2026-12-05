/*
  Chapitre : 6e – Géographie – Chapitre 1 – Le monde habité
  (même format que les autres chapitres : voir 3e-histoire-ch2-totalitarismes.js)
*/
window.CHAPITRE = {
  id: "6e-geographie-ch1-monde-habite",
  niveau: "6e",
  matiere: "Géographie",
  titre: "Chapitre 1 – Le monde habité",
  titreCourt: "Ch. 1 – Le monde habité",
  parties: [
    {
      titre: "1. La répartition de la population mondiale",
      questions: [
        { q: "Qu'est-ce qu'un continent ?",
          r: "Une **vaste étendue de terre émergée**.",
          bonne: "Une vaste étendue de terre émergée",
          faux: ["Une vaste étendue d'eau salée", "Un pays très peuplé", "Un espace où la population est très nombreuse"] },
        { q: "Combien y a-t-il d'êtres humains sur Terre ?",
          r: "Environ **8,3 milliards** d'habitants (en 2026).",
          bonne: "Environ 8,3 milliards",
          faux: ["Environ 83 millions", "Environ 830 millions", "Environ 83 milliards"] },
        { q: "Sur quel continent vit 60 % de l'humanité ?",
          r: "Plus de la moitié de l'humanité (**60 %**) vit en **Asie**.",
          bonne: "En Asie",
          faux: ["En Afrique", "En Europe", "En Amérique"] },
        { q: "Qu'est-ce qu'un foyer de peuplement ?",
          r: "Un **espace où la population est très nombreuse**.",
          bonne: "Un espace où la population est très nombreuse",
          faux: ["Un espace presque vide d'habitants", "Une grande ville au bord de la mer", "Une vaste étendue de terre émergée"] },
        { q: "Donnez trois foyers de peuplement.",
          r: "Les trois foyers de peuplement majeurs sont : l'**Asie de l'Est**, l'**Asie du Sud** et l'**Europe**.",
          bonne: "L'Asie de l'Est, l'Asie du Sud et l'Europe",
          faux: ["Le Sahara, l'Amazonie et la Sibérie",
                 "L'Afrique du Nord, l'Australie et le Canada",
                 "L'Antarctique, le Groenland et l'Himalaya"] },
        { q: "Qu'est-ce que la densité ?",
          r: "Le **nombre d'habitants** divisé par la **surface**, généralement en **km²** (habitants par km²).",
          bonne: "Le nombre d'habitants par km²",
          faux: ["Le nombre total d'habitants d'un pays", "La surface d'un pays en km²", "Le nombre de villes d'un pays"] },
        { q: "Pourquoi l'Asie du Sud et l'Asie de l'Est sont-elles des foyers de peuplement ? (3 éléments)",
          r: ["L'Asie du Sud et l'Asie de l'Est sont des foyers de peuplement car :",
              "- elles regroupent **chacune plus de 1,6 milliard d'habitants** (environ 1,6 milliard en Asie de l'Est, environ 2 milliards en Asie du Sud) ;",
              "- on y trouve **2 pays très peuplés** : la **Chine** et l'**Inde** ;",
              "- la **densité est forte**."],
          bonne: "Elles ont chacune plus de 1,6 milliard d'habitants, deux pays très peuplés (Chine, Inde) et une forte densité",
          faux: ["Elles ont peu d'habitants mais de très grandes villes",
                 "Elles sont couvertes de déserts et de hautes montagnes",
                 "Elles ont une faible densité et peu de pays"] }
      ]
    },
    {
      titre: "2. Où vivent les hommes ?",
      questions: [
        { q: "Dans le monde, où les densités de population sont-elles les plus fortes ?",
          r: ["Dans 2 espaces importants :",
              "- **près des littoraux** : une grande partie de la population mondiale vit à moins de 50 km d'un littoral ;",
              "- **dans les villes** : plus de la moitié de la population mondiale vit en ville, à la suite de l'**exode rural**."],
          bonne: "Près des littoraux et dans les villes",
          faux: ["Dans les déserts et les hautes montagnes", "Dans les forêts denses", "Dans les régions très froides"] },
        { q: "Qu'est-ce qu'un littoral ?",
          r: "La **zone de contact entre la terre et la mer**.",
          bonne: "La zone de contact entre la terre et la mer",
          faux: ["Une vaste étendue de terre émergée", "Une région de montagnes", "Un fleuve qui traverse une ville"] },
        { q: "Qu'est-ce que l'exode rural ?",
          r: "Le **départ définitif des habitants des campagnes vers les villes**.",
          bonne: "Le départ définitif des habitants des campagnes vers les villes",
          faux: ["Le départ des habitants des villes vers les campagnes",
                 "Un voyage de vacances à la campagne",
                 "L'arrivée de touristes sur un littoral"] },
        { q: "Dans le monde, où les densités de population sont-elles les plus faibles ?",
          r: "Dans les **hautes montagnes**, les **climats froids ou secs** (les **déserts**) ou encore les **forêts denses**.",
          bonne: "Dans les hautes montagnes, les climats froids ou secs (déserts) et les forêts denses",
          faux: ["Sur les littoraux et dans les villes",
                 "Dans les plaines où l'on cultive le riz",
                 "En Asie de l'Est et en Asie du Sud"] },
        { q: "Qu'est-ce que le relief ?",
          r: "Les **différentes formes de la surface terrestre** (**montagnes, collines, plateaux, plaines**).",
          bonne: "Les différentes formes de la surface terrestre (montagnes, collines, plateaux, plaines)",
          faux: ["Le temps qu'il fait dans une région", "Le nombre d'habitants par km²", "La zone de contact entre la terre et la mer"] },
        { q: "Qu'est-ce qu'une migration ?",
          r: "Le **déplacement d'une personne ou d'un groupe** qui **quitte son lieu de résidence pour aller habiter ailleurs**.",
          bonne: "Le déplacement d'une personne ou d'un groupe qui quitte son lieu de résidence pour habiter ailleurs",
          faux: ["Un voyage de quelques jours pour les vacances",
                 "Le trajet entre la maison et l'école",
                 "Le nombre d'habitants par km²"] }
      ]
    },
    {
      titre: "3. Expliquer la répartition de la population",
      questions: [
        { q: "Donnez trois céréales nutritives et leur continent d'origine.",
          r: "Le **riz** en **Asie de l'Est**, le **blé** en **Europe**, le **maïs** en **Amérique latine**. Leur culture explique en partie la forte densité de population.",
          bonne: "Le riz en Asie de l'Est, le blé en Europe, le maïs en Amérique latine",
          faux: ["Le riz en Europe, le blé en Amérique latine, le maïs en Asie de l'Est",
                 "Le maïs en Asie de l'Est, le riz en Europe, le blé en Afrique",
                 "Le blé en Asie de l'Est, le maïs en Europe, le riz en Amérique latine"] },
        { q: "Qu'est-ce que la riziculture ?", r: "La **culture du riz**.", bonne: "La culture du riz",
          faux: ["La culture du blé", "L'apport d'eau dans un champ", "L'élevage des animaux"] },
        { q: "Qu'est-ce que l'irrigation ?", r: "L'**apport d'eau dans un champ**.", bonne: "L'apport d'eau dans un champ",
          faux: ["La culture du riz", "Le départ des habitants des campagnes", "La récolte des céréales"] },
        { q: "Quels sont les 5 facteurs qui expliquent la répartition de la population sur Terre ?",
          r: "L'**agriculture peuplante**, le **relief**, le **climat**, les **événements historiques** et les **déplacements de population**.",
          bonne: "L'agriculture peuplante, le relief, le climat, les événements historiques et les déplacements de population",
          faux: ["La couleur des sols, la langue, la religion, la monnaie et le sport",
                 "Le hasard, la chance, la météo du jour, les vacances et la mode",
                 "Uniquement le climat"] }
      ]
    }
  ],
  /* Repères du chapitre : une ligne par fiche, champs séparés par |
       type | recto | verso | quand | indices
     type : date, notion, personnage ou lieu.
     quand : pour les dates (1917 · 1914-1918 · 1940-06-18 · -3300 · -52).
     indices : pour « Qui suis-je ? », du plus difficile au plus facile, séparés par ;
     Les questions de définition de la fiche (« Qu'est-ce que… ? ») deviennent déjà
     des notions toutes seules : inutile de les recopier ici. */
  reperes: `
lieu | Asie | Le continent où vit 60 % de l'humanité
lieu | Asie de l'Est | Un foyer de peuplement d'environ 1,6 milliard d'habitants (Chine)
lieu | Asie du Sud | Un foyer de peuplement d'environ 2 milliards d'habitants (Inde)
lieu | Europe | Le troisième grand foyer de peuplement
`
};
