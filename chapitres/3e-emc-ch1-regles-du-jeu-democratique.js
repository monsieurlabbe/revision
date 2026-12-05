/*
  Chapitre : 3e – EMC – Chapitre 1 – Les règles du jeu démocratique (nouveau programme)
  (même format que les autres chapitres : voir 3e-histoire-ch2-totalitarismes.js)
*/
window.CHAPITRE = {
  id: "3e-emc-ch1-regles-du-jeu-democratique",
  niveau: "3e",
  matiere: "EMC",
  titre: "Chapitre 1 – Les règles du jeu démocratique",
  titreCourt: "Ch. 1 – Les règles du jeu démocratique",
  parties: [
    {
      titre: "1. La Constitution et les principes de la République",
      questions: [
        { dnb: true, q: "Qu'est-ce que la Constitution ?",
          r: "**Texte fondamental** qui **organise les pouvoirs de l'État**, définit le **fonctionnement des institutions** et **garantit les droits et libertés**.",
          bonne: "Le texte fondamental qui organise les pouvoirs de l'État, les institutions et garantit les droits et libertés",
          faux: ["Une loi ordinaire votée chaque année par le Parlement",
                 "Le texte qui fixe le budget de l'État",
                 "Un traité qui organise l'Union européenne"] },
        { dnb: true, q: "Quand la Constitution actuelle a-t-elle été adoptée ?", r: "En **1958**.", bonne: "En 1958",
          faux: ["En 1789", "En 1946", "En 1981"] },
        { dnb: true, notion: "République laïque", q: "Que veut dire « laïque » ?",
          r: "L'État est **indépendant des religions** : il **n'en favorise aucune** et garantit la **liberté de croire ou de ne pas croire**.",
          bonne: "L'État est indépendant des religions, n'en favorise aucune et garantit la liberté de croire ou de ne pas croire",
          faux: ["L'État interdit toutes les religions",
                 "L'État choisit une religion officielle",
                 "L'État finance toutes les religions à égalité"] },
        { dnb: true, q: "Quels sont les 4 principes de notre République ?",
          r: "**Indivisible**, **laïque**, **démocratique** et **sociale**.",
          bonne: "Indivisible, laïque, démocratique et sociale",
          faux: ["Liberté, égalité, fraternité, laïcité",
                 "Indivisible, religieuse, démocratique et fédérale",
                 "Libre, égale, solidaire et européenne"] },
        { dnb: true, q: "À qui appartient la souveraineté nationale ?",
          r: "Au **peuple**, qui l'exerce par ses **représentants élus** et par le **référendum**.",
          bonne: "Au peuple, qui l'exerce par ses représentants élus et par le référendum",
          faux: ["Au président de la République seul",
                 "Au Parlement, sans les citoyens",
                 "À l'Union européenne"] }
      ]
    },
    {
      titre: "2. Les pouvoirs et la loi",
      questions: [
        { dnb: true, q: "Quels sont les trois pouvoirs ? Donner leur rôle.",
          r: ["**Législatif** : voter les lois (**Parlement**)",
              "**Exécutif** : faire appliquer les lois (**président, Gouvernement**)",
              "**Judiciaire** : juger en appliquant les lois (**juges, tribunaux**)"],
          bonne: "Législatif (voter les lois), exécutif (les faire appliquer), judiciaire (juger)",
          faux: ["Législatif (juger), exécutif (voter les lois), judiciaire (faire appliquer les lois)",
                 "Présidentiel, ministériel et municipal",
                 "Législatif (faire appliquer les lois), exécutif (juger), judiciaire (voter les lois)"] },
        { dnb: true, q: "Quelles sont les 4 étapes du parcours d'une loi ?",
          r: ["- **Initiative** : le Gouvernement (**projet de loi**) ou un député / sénateur (**proposition de loi**)",
              "- **Examen du texte en commission**",
              "- **Discussion et vote** par l'**Assemblée nationale** et le **Sénat** (**navette**)",
              "- **Promulgation** par le **président de la République**"],
          bonne: "Initiative, examen en commission, discussion et vote par les deux assemblées (navette), promulgation",
          faux: ["Initiative, vote par les citoyens, signature du maire, publication",
                 "Promulgation, vote au Sénat, examen en commission, initiative",
                 "Proposition par un juge, vote au Conseil constitutionnel, application"] },
        { dnb: true, q: "Qu'est-ce qu'une QPC ?", r: "**Question prioritaire de constitutionnalité**.",
          bonne: "Une question prioritaire de constitutionnalité",
          faux: ["Une question posée par les citoyens lors d'un référendum",
                 "Une question écrite d'un député au Gouvernement",
                 "Une procédure pour élire le président de la République"] },
        { dnb: true, q: "À quoi sert une QPC ?",
          r: "Lors d'un **procès**, un justiciable peut **contester une disposition législative** qui porterait **atteinte aux droits et libertés garantis par la Constitution**. La question peut être transmise au **Conseil constitutionnel**.",
          bonne: "Lors d'un procès, contester une loi qui porterait atteinte aux droits garantis par la Constitution",
          faux: ["Proposer une nouvelle loi au Parlement",
                 "Faire appel d'un jugement devant un autre tribunal",
                 "Renverser le Gouvernement"] },
        { dnb: true, q: "Que veut dire abroger ?", r: "**Supprimer** une loi ou un texte.", bonne: "Supprimer une loi ou un texte",
          faux: ["Voter une nouvelle loi", "Modifier la Constitution par référendum", "Faire appliquer une loi"] }
      ]
    },
    {
      titre: "3. Syndicats et citoyenneté européenne",
      questions: [
        { q: "Qu'est-ce qu'un syndicat ?",
          r: "Organisation qui **défend les droits et les intérêts des salariés** (ou des employeurs) d'une profession.",
          bonne: "Une organisation qui défend les droits et les intérêts des salariés (ou des employeurs) d'une profession",
          faux: ["Un parti politique qui présente des candidats aux élections",
                 "Une entreprise qui embauche des salariés",
                 "Un tribunal qui juge les conflits du travail"] },
        { dnb: true, q: "Quelle est la condition pour avoir la citoyenneté européenne ?",
          r: "Il faut être **citoyen d'un État membre de l'UE**.",
          bonne: "Être citoyen d'un État membre de l'UE",
          faux: ["Habiter en Europe depuis au moins 5 ans", "Parler deux langues européennes", "Avoir voté aux élections européennes"] },
        { dnb: true, q: "Nommez trois droits liés à la citoyenneté européenne.",
          r: "**Voter / être élu**, **circuler librement** dans les États membres, **lancer des pétitions**.",
          bonne: "Voter et être élu, circuler librement dans l'UE, lancer des pétitions",
          faux: ["Ne plus payer d'impôts, voter dans tous les pays, choisir sa nationalité",
                 "Être exempté du service civique, travailler sans contrat, voyager sans papiers",
                 "Élire directement le président de la Commission, ne pas respecter les lois nationales, voter dès 14 ans"] }
      ]
    },
    {
      titre: "4. Les institutions (d'après les schémas)",
      questions: [
        { dnb: true, q: "Qui élit le président de la République, et pour combien de temps ?",
          r: "Les **citoyens**, pour **5 ans**.", bonne: "Les citoyens, pour 5 ans",
          faux: ["Les députés, pour 5 ans", "Les citoyens, pour 7 ans", "Le Parlement, pour 6 ans"] },
        { dnb: true, q: "Qui nomme le Premier ministre ?", r: "Le **président de la République**.", bonne: "Le président de la République",
          faux: ["Les citoyens", "L'Assemblée nationale", "Le Conseil constitutionnel"] },
        { dnb: true, q: "Que peut faire le président de la République face à l'Assemblée nationale ?",
          r: "Il **peut la dissoudre**.", bonne: "Il peut la dissoudre",
          faux: ["Il peut renverser les députés par une motion de censure", "Il peut voter les lois à sa place", "Il ne peut rien faire"] },
        { dnb: true, q: "Comment l'Assemblée nationale peut-elle renverser le Gouvernement ?",
          r: "Par la **motion de censure**.", bonne: "Par la motion de censure",
          faux: ["Par la dissolution", "Par une QPC", "Par un référendum"] },
        { dnb: true, q: "De quoi est composé le Parlement ? Que fait-il ?",
          r: "De l'**Assemblée nationale** (**577 députés**, élus par les citoyens pour 5 ans) et du **Sénat** (**348 sénateurs**, élus au suffrage indirect pour 6 ans). Les deux assemblées **discutent et votent les lois** (**navette**).",
          bonne: "De l'Assemblée nationale (577 députés) et du Sénat (348 sénateurs), qui discutent et votent les lois",
          faux: ["Du président de la République et du Gouvernement, qui font appliquer les lois",
                 "Des juges et des tribunaux, qui jugent selon les lois",
                 "Du Conseil constitutionnel et de l'Assemblée nationale, qui jugent les procès"] },
        { q: "Comment les sénateurs sont-ils élus ?",
          r: "Au **suffrage universel indirect** : ils sont élus par des « **grands électeurs** » (surtout des élus locaux), pour **6 ans**. Ils sont **348**.",
          bonne: "Au suffrage universel indirect, par des « grands électeurs », pour 6 ans",
          faux: ["Au suffrage universel direct, par tous les citoyens, pour 5 ans",
                 "Ils sont nommés par le président de la République",
                 "Par les députés de l'Assemblée nationale, pour 9 ans"] },
        { dnb: true, notion: "Conseil constitutionnel", q: "Quel est le rôle du Conseil constitutionnel ?",
          r: "Il **vérifie que les lois respectent la Constitution**.",
          bonne: "Il vérifie que les lois respectent la Constitution",
          faux: ["Il vote les lois", "Il nomme le Premier ministre", "Il juge les crimes"] },
        { notion: "Conseil européen", q: "Quel est le rôle du Conseil européen ?",
          r: "Il réunit les **chefs d'État ou de gouvernement** et fixe les **grandes orientations** de l'UE.",
          bonne: "Il réunit les chefs d'État ou de gouvernement et fixe les grandes orientations",
          faux: ["Il réunit 720 députés élus et vote les lois", "Il gère l'euro", "Il fait respecter le droit de l'UE"] },
        { dnb: true, notion: "Commission européenne", q: "Quel est le rôle de la Commission européenne ?",
          r: "**27 commissaires** : elle **propose les lois et les applique**.",
          bonne: "Elle propose les lois et les applique (27 commissaires)",
          faux: ["Elle réunit les ministres des États membres", "Elle gère l'euro", "Elle juge les citoyens européens"] },
        { dnb: true, q: "Qu'est-ce que le Parlement européen ?",
          r: "**720 députés élus par les citoyens** pour **5 ans**. Il **vote les lois et le budget** avec le Conseil de l'UE.",
          bonne: "720 députés élus par les citoyens pour 5 ans, qui votent les lois et le budget",
          faux: ["27 commissaires nommés qui proposent les lois",
                 "Les chefs d'État qui fixent les grandes orientations",
                 "Les juges qui font respecter le droit de l'UE"] },
        { q: "Quelles institutions votent ensemble les lois et le budget de l'UE ?",
          r: "Le **Parlement européen** et le **Conseil de l'UE** (ministres des États membres).",
          bonne: "Le Parlement européen et le Conseil de l'UE",
          faux: ["La Commission européenne et la Banque centrale européenne",
                 "Le Conseil européen et la Cour de justice de l'UE",
                 "L'Assemblée nationale et le Sénat"] },
        { notion: "Cour de justice de l'UE", q: "Quel est le rôle de la Cour de justice de l'UE ?",
          r: "Elle **fait respecter le droit de l'UE**.", bonne: "Elle fait respecter le droit de l'UE",
          faux: ["Elle gère l'euro", "Elle propose les lois", "Elle élit le président de la Commission"] },
        { notion: "BCE (Banque centrale européenne)", q: "Quel est le rôle de la Banque centrale européenne (BCE) ?",
          r: "Elle **gère l'euro** (politique monétaire).", bonne: "Elle gère l'euro (politique monétaire)",
          faux: ["Elle vote le budget de l'UE", "Elle fait respecter le droit de l'UE", "Elle fixe les grandes orientations"] }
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
date | 1958 | Adoption de la Constitution actuelle | 1958
notion | Souveraineté nationale | Elle appartient au peuple, qui l'exerce par ses représentants élus et par le référendum
notion | Pouvoir législatif | Voter les lois (Parlement)
notion | Pouvoir exécutif | Faire appliquer les lois (président, Gouvernement)
notion | Pouvoir judiciaire | Juger en appliquant les lois (juges, tribunaux)
notion | Motion de censure | Le moyen pour l'Assemblée nationale de renverser le Gouvernement
notion | Sénat | 348 sénateurs élus au suffrage universel indirect par des « grands électeurs », pour 6 ans
notion | Assemblée nationale | 577 députés élus par les citoyens pour 5 ans
notion | Citoyenneté européenne | Elle appartient à tout citoyen d'un État membre de l'UE
`
};
