/*
  Chapitre : 3e – Histoire – Chapitre 2
  Format de chaque question :
    q     : la question
    r     : la réponse complète (cartes-éclair et correction du QCM). **gras** autorisé.
            Plusieurs lignes : mettre un tableau ["ligne 1", "ligne 2"].
    bonne : la bonne réponse, version courte, pour le QCM (facultatif : sinon "r" est utilisée)
    dnb   : true = question essentielle pour le brevet (bouton « Spécial brevet »)
    faux  : les mauvaises réponses du QCM (3 ou plus ; le moteur en tire 3 au hasard)
            Si "faux" est absent, le moteur prend les bonnes réponses d'autres questions.
*/
window.CHAPITRE = {
  id: "3e-histoire-ch2-totalitarismes",
  niveau: "3e",
  matiere: "Histoire",            // Histoire (orange) · Géographie (vert) · EMC (bleu)
  titre: "Chapitre 2 – Démocraties fragilisées et expériences totalitaires dans l'Europe de l'entre-deux-guerres",
  titreCourt: "Ch. 2 – Démocraties et totalitarismes",
  parties: [
    {
      titre: "1. Les notions clés",
      questions: [
        { dnb: true, q: "Qu'est-ce qu'un régime totalitaire ?",
          r: "Une **dictature** qui cherche à **contrôler l'ensemble de la société** par la **propagande**, l'**embrigadement** et la **terreur**, afin d'**imposer une idéologie**.",
          bonne: "Une dictature qui cherche à contrôler toute la société par la propagande, l'embrigadement et la terreur pour imposer une idéologie",
          faux: ["Un régime où le pouvoir appartient au peuple, qui l'exerce par l'intermédiaire de représentants élus",
                 "Un régime où plusieurs partis se partagent le pouvoir après des élections libres",
                 "Un régime où un roi gouverne seul tout en respectant les libertés fondamentales"] },
        { dnb: true, q: "Qu'est-ce qu'une dictature ?",
          r: "Un régime politique dans lequel **un homme ou un parti** exerce le pouvoir **sans contrôle démocratique** et **limite les libertés politiques**.",
          bonne: "Un régime où un homme ou un parti exerce le pouvoir sans contrôle démocratique et limite les libertés politiques",
          faux: ["Un régime où le pouvoir appartient au peuple, dans le respect des libertés fondamentales",
                 "Un régime où le pouvoir est partagé entre plusieurs partis élus",
                 "Un régime où le roi partage le pouvoir avec un Parlement élu"] },
        { dnb: true, q: "Qu'est-ce qu'une démocratie ?",
          r: "Un régime politique dans lequel **le pouvoir appartient au peuple**, qui l'exerce directement ou par l'intermédiaire de **représentants élus**, dans le **respect des libertés fondamentales**.",
          bonne: "Un régime où le pouvoir appartient au peuple, qui l'exerce directement ou par des représentants élus, dans le respect des libertés fondamentales",
          faux: ["Un régime où un homme ou un parti exerce le pouvoir sans contrôle et limite les libertés politiques",
                 "Un régime où le pouvoir appartient aux plus riches, qui choisissent les dirigeants",
                 "Un régime où un parti unique gouverne au nom du peuple"] },
        { q: "Qu'est-ce que le prolétariat ?",
          r: "La **classe sociale** constituée par les **ouvriers** ne vivant que du **revenu de leur travail**, revenu généralement **très bas**.",
          bonne: "La classe sociale des ouvriers qui ne vivent que du revenu de leur travail, généralement très bas",
          faux: ["La classe sociale qui possède les usines et les terres",
                 "L'ensemble des paysans propriétaires de leurs terres",
                 "Le parti unique de l'URSS"] }
      ]
    },
    {
      titre: "2. L'URSS : un régime totalitaire communiste",
      questions: [
        { q: "Qui dirige la Russie de 1917 à 1924 ?", r: "**Lénine**.", bonne: "Lénine",
          faux: ["Staline", "Trotski", "Le tsar Nicolas II"] },
        { q: "Quelles sont les dates de la guerre civile russe ?", r: "**1917 – 1922**.", bonne: "1917 – 1922",
          faux: ["1914 – 1918", "1922 – 1924", "1929 – 1933"] },
        { q: "Quand l'URSS est-elle créée ? Que signifie ce sigle ?",
          r: "En **1922** : **Union des républiques socialistes soviétiques**.",
          bonne: "En 1922 : Union des républiques socialistes soviétiques",
          faux: ["En 1917 : Union des républiques socialistes soviétiques",
                 "En 1922 : Union des régions slaves et soviétiques",
                 "En 1924 : Union des républiques sociales et syndicales"] },
        { q: "Quel est le symbole de l'URSS ?", r: "La **faucille et le marteau**.", bonne: "La faucille et le marteau",
          faux: ["La croix gammée", "L'aigle à deux têtes", "L'épée et la balance"] },
        { q: "Quelle est l'idéologie de l'URSS ?", r: "Le **communisme**.", bonne: "Le communisme",
          faux: ["Le nazisme", "Le capitalisme", "La démocratie"] },
        { dnb: true, q: "Qui dirige l'URSS de 1924 à 1953 ?", r: "**Staline**.", bonne: "Staline",
          faux: ["Lénine", "Trotski", "Hitler"] },
        { q: "Comment Staline arrive-t-il au pouvoir ?", r: "À la **mort de Lénine en 1924**.", bonne: "À la mort de Lénine en 1924",
          faux: ["Par un coup d'État en 1917", "En gagnant des élections libres en 1922", "À la fin de la guerre civile en 1922"] },
        { q: "Quel est le parti unique en URSS ?", r: "Le **PCUS** : Parti communiste d'Union soviétique.",
          bonne: "Le PCUS (Parti communiste d'Union soviétique)",
          faux: ["Le NSDAP", "Le NKVD", "Le Komsomol"] },
        { q: "Quel rival Staline écarte-t-il ?", r: "**Trotski**.", bonne: "Trotski",
          faux: ["Lénine", "Goebbels", "Hindenburg"] },
        { q: "Que sont les procès de Moscou ? Quand ont-ils lieu ?",
          r: "Des procès truqués qui éliminent les opposants à Staline, de **1936 à 1938**.",
          bonne: "Des procès truqués qui éliminent les opposants à Staline (1936-1938)",
          faux: ["Des procès qui jugent les dirigeants nazis (1945-1946)",
                 "Des procès qui jugent le tsar et sa famille (1918)",
                 "Des procès qui condamnent Lénine pour trahison (1924)"] },
        { q: "Quel est le projet de société communiste ?",
          r: "La **suppression des classes sociales** et l'**abolition de la propriété privée**.",
          bonne: "Supprimer les classes sociales et abolir la propriété privée",
          faux: ["Créer une société raciste fondée sur la supériorité aryenne",
                 "Développer la propriété privée et la libre entreprise",
                 "Rétablir le pouvoir du tsar et de la noblesse"] },
        { dnb: true, q: "Que se passe-t-il en 1929 dans les campagnes ?",
          r: "La **collectivisation des terres** : les paysans doivent travailler dans des fermes collectives, les **kolkhozes**.",
          bonne: "La collectivisation des terres : les paysans travaillent dans des kolkhozes",
          faux: ["Les terres sont distribuées aux paysans en propriété privée",
                 "Les grands propriétaires récupèrent leurs terres",
                 "Les paysans quittent tous les campagnes pour les usines"] },
        { q: "Quelle industrie est prioritaire dans l'URSS de Staline ?", r: "L'**industrie lourde** : **sidérurgie, mines**.",
          bonne: "L'industrie lourde : sidérurgie, mines",
          faux: ["Les biens de consommation : vêtements, meubles", "L'industrie du luxe", "L'industrie du tourisme"] },
        { dnb: true, q: "Comment l'État dirige-t-il l'économie (étatisation) ?", r: "Par des **plans quinquennaux** (plans de **5 ans**).",
          bonne: "Par des plans quinquennaux (plans de 5 ans)",
          faux: ["Par des plans décennaux (plans de 10 ans)", "En laissant faire le marché et la concurrence", "Par des plans annuels décidés par chaque usine"] },
        { q: "Quelle est la police politique soviétique ?", r: "L'**OGPU**, puis le **NKVD**.", bonne: "L'OGPU, puis le NKVD",
          faux: ["La Gestapo", "Les SS", "Les SA"] },
        { dnb: true, notion: "Grande Terreur", q: "Qu'est-ce que la Grande Terreur ? Quand ?",
          r: "Une vague de répression de masse (arrestations, exécutions, déportations) en **1937 – 1938**.",
          bonne: "Une vague de répression de masse en 1937-1938",
          faux: ["La collectivisation des terres en 1929", "La guerre civile de 1917-1922", "Un pogrom contre les Juifs en 1938"] },
        { q: "Quelles organisations embrigadent la jeunesse soviétique ?", r: "Les **Pionniers** et le **Komsomol**.", bonne: "Les Pionniers et le Komsomol",
          faux: ["Les Jeunesses hitlériennes", "Les SA et les SS", "Les spartakistes"] },
        { q: "Quel surnom montre le culte de la personnalité de Staline ?", r: "Le « **Petit père des peuples** ».",
          bonne: "Le « Petit père des peuples »",
          faux: ["Le « Führer »", "Le « Grand frère des ouvriers »", "Le « Père de la nation »"] },
        { dnb: true, q: "Comment s'appellent les camps de travail soviétiques ?", r: "Le **Goulag**.", bonne: "Le Goulag",
          faux: ["Dachau", "Les kolkhozes", "Le Komsomol"] }
      ]
    },
    {
      titre: "3. L'Allemagne : de la République de Weimar à Hitler",
      questions: [
        { q: "Que se passe-t-il le 9 novembre 1918 en Allemagne ?",
          r: "C'est la **fin de l'Empire allemand** et le début de la **République de Weimar**.",
          bonne: "La fin de l'Empire allemand et le début de la République de Weimar",
          faux: ["La signature de l'armistice", "Hitler est nommé chancelier", "La signature du traité de Versailles"] },
        { q: "Quels événements fragilisent la République de Weimar ?",
          r: ["- La **défaite militaire** et l'**armistice du 11 novembre 1918**",
              "- La **révolution communiste** (**spartakistes**) qui échoue en **janvier 1919**",
              "- Les conditions dures du **traité de Versailles** (le « **diktat** ») en **juin 1919**"],
          bonne: "La défaite et l'armistice (1918), la révolution spartakiste (1919), le traité de Versailles (1919)",
          faux: ["La crise de 1929, la Nuit des longs couteaux, les lois de Nuremberg",
                 "La révolution russe, la guerre civile, la création de l'URSS",
                 "La victoire militaire, l'Anschluss, l'invasion de la Pologne"] },
        { q: "Quelle crise frappe l'Allemagne à partir d'octobre 1929 ?", r: "Une grave **crise économique**.",
          bonne: "Une grave crise économique",
          faux: ["Une guerre civile", "Une révolution communiste", "Une invasion de l'armée française"] },
        { q: "À quel parti Hitler appartient-il ?",
          r: "Au **parti nazi** : **NSDAP** (Parti national-socialiste des travailleurs allemands).",
          bonne: "Le NSDAP (parti nazi)",
          faux: ["Le PCUS", "Le parti spartakiste", "Le parti communiste allemand"] },
        { q: "Que se passe-t-il en Allemagne en 1923 ?",
          r: "Hitler **échoue à prendre le pouvoir par la force** : c'est le **coup d'État de Munich**.",
          bonne: "Hitler échoue à prendre le pouvoir par la force (coup d'État de Munich)",
          faux: ["Hitler est nommé chancelier", "Hitler obtient les pleins pouvoirs", "Hitler organise la Nuit des longs couteaux"] },
        { q: "Quel livre Hitler écrit-il en prison ? Que signifie son titre ?",
          r: "**Mein Kampf**, c'est-à-dire « **Mon combat** ».",
          bonne: "Mein Kampf (« Mon combat »)",
          faux: ["Mein Kampf (« Ma victoire »)", "Le Capital (« Mon combat »)", "Lebensraum (« Mon pays »)"] },
        { dnb: true, q: "Quelles théories raciales Hitler expose-t-il dans Mein Kampf ?",
          r: "La **supériorité de la race aryenne** et l'**antisémitisme** (**haine des Juifs**).",
          bonne: "La supériorité de la « race aryenne » et l'antisémitisme",
          faux: ["L'égalité de tous les peuples", "La lutte des classes et la fin de la propriété privée", "La supériorité des peuples slaves"] },
        { notion: "Aryens", q: "Qu'appelle-t-on les Aryens ?",
          r: "Une **race inventée** par les théoriciens racistes, d'où seraient issus les Allemands. Les nazis la considèrent comme **pure et supérieure**.",
          bonne: "Une race inventée par les théoriciens racistes, que les nazis considèrent comme pure et supérieure",
          faux: ["Les opposants politiques au nazisme", "La police politique nazie", "Les soldats de l'armée allemande en 1918"] },
        { q: "Quel projet politique Hitler expose-t-il dans Mein Kampf ?",
          r: "Un projet **antidémocratique**, basé sur le **culte d'un chef** et la **haine du communisme**.",
          bonne: "Un projet antidémocratique, basé sur le culte d'un chef et la haine du communisme",
          faux: ["Un projet démocratique, basé sur des élections libres",
                 "Un projet communiste, basé sur la suppression des classes sociales",
                 "Un projet royaliste, basé sur le retour de l'empereur"] },
        { dnb: true, q: "Pourquoi les Allemands votent-ils pour les nazis ?",
          r: "Ils perdent confiance dans la République de Weimar, le chômage devient très élevé et ils sont attirés par les solutions radicales des nazis.",
          bonne: "Ils perdent confiance dans la République de Weimar, le chômage est très élevé et les nazis promettent des solutions radicales",
          faux: ["Les nazis promettent de défendre la démocratie et la paix",
                 "Le vote pour les nazis est obligatoire depuis 1923",
                 "Les communistes ont interdit tous les autres partis"] }
      ]
    },
    {
      titre: "4. Le régime nazi : un État raciste, antisémite, totalitaire et guerrier",
      questions: [
        { q: "Quel est le symbole du nazisme ?", r: "La **croix gammée**.", bonne: "La croix gammée",
          faux: ["La faucille et le marteau", "L'étoile rouge", "L'aigle à deux têtes"] },
        { q: "Quelle est l'idéologie de l'Allemagne d'Hitler ?", r: "Le **nazisme**.", bonne: "Le nazisme",
          faux: ["Le communisme", "La démocratie", "Le capitalisme"] },
        { dnb: true, q: "Que se passe-t-il en Allemagne le 30 janvier 1933 ?", r: "**Hitler est nommé chancelier**.", bonne: "Hitler est nommé chancelier",
          faux: ["Hitler obtient les pleins pouvoirs", "L'incendie du Parlement", "Hitler devient le Führer"] },
        { q: "Que se passe-t-il en Allemagne les 27-28 février 1933 ?",
          r: "L'**incendie du Parlement** (Reichstag), dont les nazis accusent les communistes.",
          bonne: "L'incendie du Parlement (Reichstag)",
          faux: ["La Nuit de Cristal", "La Nuit des longs couteaux", "Hitler est nommé chancelier"] },
        { dnb: true, q: "Qu'obtient Hitler du Parlement en mars 1933 ?", r: "Les **pleins pouvoirs**.", bonne: "Les pleins pouvoirs",
          faux: ["Le titre de président de la République", "L'Anschluss", "La dissolution des SS"] },
        { q: "Quel est le parti unique en Allemagne ?", r: "Le **NSDAP** (parti nazi).", bonne: "Le NSDAP (parti nazi)",
          faux: ["Le PCUS", "La Gestapo", "Le parti spartakiste"] },
        { q: "Qu'est-ce que la Nuit des longs couteaux ? Quand ?",
          r: "Le **30 juin 1934** : les **dirigeants des SA sont assassinés** sur ordre d'Hitler.",
          bonne: "L'assassinat des dirigeants des SA, le 30 juin 1934",
          faux: ["Un pogrom contre les Juifs, en novembre 1938", "L'incendie du Parlement, en février 1933", "L'assassinat des chefs spartakistes, en janvier 1919"] },
        { q: "Quel titre Hitler prend-il en 1934 ?", r: "Il devient le **Führer** (le guide).", bonne: "Führer (le guide)",
          faux: ["Kaiser (l'empereur)", "Petit père des peuples", "Président de la République"] },
        { q: "Comment s'appelle le régime d'Hitler (1933 – 1945) ?", r: "Le **IIIe Reich**.", bonne: "Le IIIe Reich",
          faux: ["La République de Weimar", "Le IIe Reich", "L'URSS"] },
        { notion: "SA (Sturmabteilung)", q: "Qui sont les SA (Sturmabteilung) ?",
          r: "Les **sections d'assaut** : le service d'ordre du parti nazi jusqu'en 1934, en **uniforme brun**.",
          bonne: "Les sections d'assaut du parti nazi, en uniforme brun",
          faux: ["Les escouades de protection d'Hitler, en uniforme noir", "La police politique soviétique", "L'organisation de jeunesse nazie"] },
        { notion: "SS (Schutzstaffel)", q: "Qui sont les SS (Schutzstaffel) ?",
          r: "Les **escouades de protection** : service d'ordre du parti nazi, chargé de la **protection d'Hitler**, en **uniforme noir**.",
          bonne: "Les escouades de protection d'Hitler, en uniforme noir",
          faux: ["Les sections d'assaut du parti nazi, en uniforme brun", "La police politique soviétique", "Les soldats spartakistes de 1919"] },
        { q: "Qu'est-ce que la Gestapo ?", r: "La **police politique** nazie (Geheime Staatspolizei).", bonne: "La police politique nazie",
          faux: ["Le parti unique nazi", "Le service d'ordre nazi en uniforme brun", "La police politique soviétique"] },
        { dnb: true, q: "Quelle organisation embrigade la jeunesse allemande ?", r: "Les **Jeunesses hitlériennes**.", bonne: "Les Jeunesses hitlériennes",
          faux: ["Le Komsomol", "Les Pionniers", "Les spartakistes"] },
        { q: "Qui est le ministre de la Propagande ?", r: "**Goebbels**.", bonne: "Goebbels",
          faux: ["Hindenburg", "Trotski", "Staline"] },
        { q: "Donne un exemple de camp de concentration nazi.", r: "**Dachau** (ouvert en 1933).", bonne: "Dachau",
          faux: ["Le Goulag", "Munich", "Weimar"] },
        { dnb: true, q: "Que sont les lois de Nuremberg ? Quand ?",
          r: "En **1935** : des lois qui organisent l'**exclusion et la persécution des Juifs**.",
          bonne: "Des lois de 1935 qui organisent l'exclusion et la persécution des Juifs",
          faux: ["Des lois de 1933 qui donnent les pleins pouvoirs à Hitler",
                 "Les articles du traité de 1919 qui punissent l'Allemagne",
                 "Des lois de 1929 qui collectivisent les terres"] },
        { q: "Qu'est-ce qu'un pogrom ?",
          r: "Une **émeute sanglante** dirigée contre une **minorité ethnique ou religieuse**.",
          bonne: "Une émeute sanglante dirigée contre une minorité ethnique ou religieuse",
          faux: ["Un camp de travail soviétique", "Une loi qui exclut les Juifs de la société", "Un procès truqué contre des opposants"] },
        { dnb: true, notion: "Nuit de Cristal", q: "Qu'est-ce que la Nuit de Cristal ? Quand ?", r: "Un **pogrom** contre les Juifs d'Allemagne, en **1938**.",
          bonne: "Un pogrom contre les Juifs d'Allemagne, en 1938",
          faux: ["L'assassinat des dirigeants des SA, en 1934", "L'incendie du Parlement, en 1933", "Un procès de Moscou, en 1937"] },
        { notion: "Anschluss", q: "Qu'est-ce que l'Anschluss ? Quand ?",
          r: "L'**annexion de l'Autriche** par l'Allemagne en **1938**, pour agrandir l'« **espace vital** ».",
          bonne: "L'annexion de l'Autriche en 1938, pour agrandir l'« espace vital »",
          faux: ["L'invasion de la Pologne en 1939", "Un traité de paix avec la France en 1938", "La collectivisation des terres allemandes en 1933"] },
        { q: "Comment l'État nazi prépare-t-il la guerre ?", r: "Par le **réarmement** et une **économie de guerre**.",
          bonne: "Par le réarmement et une économie de guerre",
          faux: ["En réduisant son armée comme l'exige le traité de Versailles",
                 "En privilégiant l'agriculture et le tourisme",
                 "En supprimant le service militaire"] },
        { q: "Quelle dictature Hitler aide-t-il de 1936 à 1939 ?", r: "Celle de **Franco** en **Espagne** (bombardement de **Guernica**).",
          bonne: "Celle de Franco en Espagne",
          faux: ["Celle de Staline en URSS", "Celle de Lénine en Russie", "Celle du tsar en Russie"] },
        { q: "Que se passe-t-il en septembre 1939 ?", r: "**Hitler envahit la Pologne**.", bonne: "Hitler envahit la Pologne",
          faux: ["Hitler annexe l'Autriche", "Hitler est nommé chancelier", "La Nuit de Cristal"] }
      ]
    },
    {
      titre: "5. La France des années 1930 : le Front populaire",
      questions: [
        { q: "Quelles crises touchent la France dans les années 1930 ?",
          r: ["Dans les années 1930, la France est touchée par plusieurs crises :",
              "- **économique et sociale** : après le **krach boursier de Wall Street** (octobre 1929), la France est touchée à partir de **1931** : chute de la production, **chômage**, misère ;",
              "- **internationale** : **montée des dictatures** (Italie avec Mussolini en 1922, Allemagne avec Hitler en 1933, Espagne avec Franco en 1939) et menace de guerre ;",
              "- **politique** : montée de l'**antisémitisme**, de l'**antiparlementarisme** et des **ligues d'extrême droite**, qui menacent la démocratie."],
          bonne: "Une crise économique et sociale, une crise internationale et une crise politique",
          faux: ["Seulement une crise économique, sans conséquence politique",
                 "Une guerre civile et une révolution communiste",
                 "Une crise religieuse et une épidémie"] },
        { q: "Qu'est-ce que l'antiparlementarisme ?",
          r: "L'**opposition au régime parlementaire**, accusé de favoriser l'**instabilité gouvernementale** et la **corruption**.",
          bonne: "L'opposition au régime parlementaire, accusé de favoriser l'instabilité et la corruption",
          faux: ["Le soutien au Parlement et aux élections libres",
                 "Le refus de payer les impôts votés par le Parlement",
                 "Une alliance des partis de gauche"] },
        { q: "Qu'est-ce qu'une ligue d'extrême droite ?",
          r: "Une **association qui s'oppose à la République**, avec une **organisation souvent paramilitaire**.",
          bonne: "Une association opposée à la République, souvent organisée de façon paramilitaire",
          faux: ["Un parti de gauche membre du Front populaire",
                 "Un groupe de travailleurs qui défend ses droits",
                 "Une organisation internationale chargée de maintenir la paix"] },
        { dnb: true, q: "Que se passe-t-il le 6 février 1934 ? Comment réagit la gauche ?",
          r: "Une **manifestation des ligues d'extrême droite** et des **anciens combattants** tourne à l'**émeute** à Paris, devant la **Chambre des députés** (une quinzaine de morts). Quelques jours plus tard, **socialistes et communistes manifestent ensemble** contre la menace fasciste.",
          bonne: "Une manifestation des ligues d'extrême droite tourne à l'émeute ; socialistes et communistes manifestent ensuite ensemble",
          faux: ["Léon Blum devient président du Conseil ; la droite manifeste contre lui",
                 "Les ouvriers occupent les usines ; le patronat signe des accords",
                 "Hitler est nommé chancelier ; la France déclare la guerre"] },
        { dnb: true, notion: "Front populaire", q: "Qu'est-ce que le Front populaire ? Qui sont ses principaux leaders ?",
          r: ["Le Front populaire est une **alliance des partis de gauche** formée en **1935** :",
              "- le **Parti communiste (PCF)** avec **Maurice Thorez** ;",
              "- la **SFIO** avec **Léon Blum** ;",
              "- le **Parti radical** avec **Édouard Daladier**."],
          bonne: "Une alliance des partis de gauche (PCF, SFIO, radicaux) : Thorez, Blum, Daladier",
          faux: ["Une alliance des ligues d'extrême droite contre la République",
                 "Une alliance des partis de droite soutenue par le patronat",
                 "Un syndicat dirigé par Léon Blum"] },
        { dnb: true, q: "Quand le Front populaire gagne-t-il les élections ? Qui dirige le gouvernement ?",
          r: "En **mai 1936**. **Léon Blum** (SFIO, ancêtre du Parti socialiste) devient en **juin** **président du Conseil** = **chef du gouvernement**.",
          bonne: "En mai 1936 ; Léon Blum devient président du Conseil",
          faux: ["En mai 1936 ; Maurice Thorez devient président du Conseil",
                 "En février 1934 ; Léon Blum devient président de la République",
                 "En juin 1937 ; Édouard Daladier devient président du Conseil"] },
        { q: "Que se passe-t-il juste après les élections de mai 1936 ?",
          r: "Les **ouvriers occupent les usines** pour obtenir rapidement les réformes promises. L'ambiance est festive : ce sont les « **grèves joyeuses** ».",
          bonne: "Les ouvriers occupent les usines : ce sont les « grèves joyeuses »",
          faux: ["Les ligues prennent le pouvoir par la force",
                 "Les ouvriers partent tous en vacances à la mer",
                 "Le gouvernement interdit les syndicats"] },
        { dnb: true, notion: "Accords de Matignon", q: "Que sont les accords de Matignon ?",
          r: ["Les accords de Matignon sont signés le **7 juin 1936** entre le **patronat**, la **CGT** et le **gouvernement** pour **mettre fin aux grèves**. Ils prévoient :",
              "- des **salaires augmentés** de 15 % pour les moins élevés et de 7 % pour les plus élevés ;",
              "- la **liberté d'opinion** et le **droit d'adhérer à un syndicat** ;",
              "- des **délégués du personnel** élus pour représenter les ouvriers face au patron ;",
              "- des **conventions collectives** (accords qui fixent les conditions de travail dans chaque métier)."],
          bonne: "Des accords du 7 juin 1936 (patronat, CGT, gouvernement) : hausse des salaires, droit syndical, délégués du personnel, conventions collectives",
          faux: ["Un traité de paix signé avec l'Allemagne en 1936",
                 "Des accords de 1938 qui suppriment la semaine de 40 heures",
                 "Des accords du 7 juin 1936 qui interdisent les grèves et les syndicats"] },
        { dnb: true, q: "Quelles lois sociales sont votées en juin 1936 ?",
          r: ["- la **durée du travail limitée à 40 heures** par semaine (au lieu de 48 h) ;",
              "- **2 semaines de congés payés** par an : de nombreux ouvriers partent en vacances pour la première fois."],
          bonne: "La semaine de 40 heures et 2 semaines de congés payés",
          faux: ["La semaine de 48 heures et 1 semaine de congés payés",
                 "La semaine de 35 heures et 5 semaines de congés payés",
                 "Le droit de vote des femmes et la retraite à 60 ans"] },
        { q: "Qu'est-ce qu'un syndicat ? Quel est le principal syndicat ?",
          r: "Un **groupe de travailleurs** qui s'unissent pour **défendre leurs droits et leurs intérêts**. Le principal est la **CGT** (Confédération générale du travail).",
          bonne: "Un groupe de travailleurs qui défendent leurs droits ; le principal est la CGT",
          faux: ["Une association paramilitaire ; la principale est la CGT",
                 "Un parti politique ; le principal est la SFIO",
                 "Un groupe de patrons ; le principal est le PCF"] },
        { q: "Qui s'oppose au Front populaire ? Pourquoi ?",
          r: ["- la **droite et le patronat** : les réformes coûtent trop cher et affaiblissent le pays face aux dictatures ;",
              "- Léon Blum subit des **attaques antisémites** ;",
              "- à gauche, le **PCF** lui reproche de **ne pas aider les républicains espagnols** (1936)."],
          bonne: "La droite et le patronat, des antisémites, et le PCF qui lui reproche de ne pas aider l'Espagne républicaine",
          faux: ["Uniquement les communistes, opposés aux congés payés",
                 "Les ouvriers, mécontents des accords de Matignon",
                 "Personne : le Front populaire fait l'unanimité"] },
        { q: "Quand Léon Blum démissionne-t-il ? Pourquoi ?",
          r: "En **juin 1937**, à cause des **difficultés économiques** (hausse des prix / **inflation**).",
          bonne: "En juin 1937, à cause des difficultés économiques (inflation)",
          faux: ["En février 1934, après l'émeute des ligues",
                 "En mai 1936, après sa défaite aux élections",
                 "En septembre 1939, à cause de la guerre"] },
        { q: "Comment le Front populaire prend-il fin ?",
          r: "En **avril 1938**, **Daladier** (radical) forme un nouveau gouvernement qui **se rapproche de la droite**. En **novembre 1938**, il **revient sur la semaine de 40 heures** et les **radicaux quittent le Front populaire**.",
          bonne: "En 1938, Daladier se rapproche de la droite, revient sur les 40 heures, et les radicaux quittent le Front populaire",
          faux: ["En 1936, les communistes quittent l'alliance ; Blum supprime les congés payés",
                 "En 1937, les ligues prennent le pouvoir par un coup d'État",
                 "En 1940, le Front populaire perd la guerre contre l'Allemagne"] },
        { q: "Quels acquis durables laisse le Front populaire ?",
          r: "Les **congés payés**, le **droit syndical**, les **délégués du personnel** et les **conventions collectives**.",
          bonne: "Les congés payés, le droit syndical, les délégués du personnel et les conventions collectives",
          faux: ["Le droit de vote des femmes et la Sécurité sociale",
                 "La semaine de 35 heures",
                 "La fin définitive du chômage"] }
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
date | 9 novembre 1918 | Fin de l'Empire allemand et début de la République de Weimar | 1918-11-09
date | 1917-1922 | La guerre civile russe | 1917-1922
date | 1922 | Création de l'URSS | 1922
date | 1923 | Hitler échoue à prendre le pouvoir par la force : le coup d'État de Munich | 1923
date | 1924 | Mort de Lénine : Staline arrive au pouvoir | 1924
date | 1929 | Collectivisation des terres en URSS | 1929
date | Octobre 1929 | Début de la grave crise économique qui frappe l'Allemagne | 1929-10-24
date | 30 janvier 1933 | Hitler est nommé chancelier | 1933-01-30
date | 27-28 février 1933 | Incendie du Parlement (Reichstag) | 1933-02-27
date | Mars 1933 | Hitler obtient les pleins pouvoirs | 1933-03-23
date | 6 février 1934 | Une manifestation des ligues d'extrême droite tourne à l'émeute | 1934-02-06
date | 30 juin 1934 | La Nuit des longs couteaux : les dirigeants des SA sont assassinés | 1934-06-30
date | 1935 | Lois de Nuremberg : exclusion et persécution des Juifs | 1935
date | 1936-1938 | Les procès de Moscou | 1936-1938
date | Mai 1936 | Victoire du Front populaire ; Léon Blum devient président du Conseil | 1936-05-03
date | 7 juin 1936 | Accords de Matignon | 1936-06-07
date | Juin 1936 | Lois sociales : semaine de 40 heures et 2 semaines de congés payés | 1936-06-20
date | 1937-1938 | La Grande Terreur en URSS | 1937-1938
date | Juin 1937 | Démission de Léon Blum | 1937-06-21
date | Mars 1938 | L'Anschluss : annexion de l'Autriche par l'Allemagne | 1938-03-12
date | Novembre 1938 | La Nuit de Cristal ; Daladier revient sur la semaine de 40 heures | 1938-11-09
date | Septembre 1939 | Hitler envahit la Pologne | 1939-09-01
notion | URSS | Union des républiques socialistes soviétiques, créée en 1922
notion | PCUS | Le Parti communiste d'Union soviétique, parti unique en URSS
notion | Collectivisation | Les paysans doivent travailler dans des fermes collectives, les kolkhozes
notion | Plans quinquennaux | Des plans de 5 ans par lesquels l'État dirige l'économie
notion | NKVD | La police politique soviétique (après l'OGPU)
notion | Komsomol | Une organisation qui embrigade la jeunesse soviétique, comme les Pionniers
notion | Goulag | Les camps de travail soviétiques
notion | NSDAP | Le parti nazi, parti unique en Allemagne
notion | Mein Kampf | Le livre écrit par Hitler en prison : « Mon combat »
notion | Führer | Le titre pris par Hitler en 1934 : le guide
notion | IIIe Reich | Le régime d'Hitler (1933-1945)
notion | Jeunesses hitlériennes | L'organisation qui embrigade la jeunesse allemande
notion | Grèves joyeuses | Les ouvriers occupent les usines dans une ambiance festive après les élections de mai 1936
notion | CGT | Confédération générale du travail : le principal syndicat
personnage | Lénine | Chef des bolcheviks, il dirige la Russie de 1917 à 1924 |  | Je suis le chef des bolcheviks ; Je dirige la Russie à partir d'octobre 1917 ; Je crée l'URSS en 1922 et meurs en 1924
personnage | Staline | Le dirigeant de l'URSS de 1924 à 1953 |  | J'ai écarté mon rival Trotski ; Mes opposants sont éliminés lors de procès truqués ; On me surnomme le « Petit père des peuples »
personnage | Trotski | Le rival écarté par Staline
personnage | Adolf Hitler | Chef du parti nazi, Führer du IIIe Reich (1933-1945) |  | J'échoue à prendre le pouvoir par la force en 1923 ; J'écris Mein Kampf en prison ; Je suis nommé chancelier le 30 janvier 1933
personnage | Goebbels | Le ministre de la Propagande nazi
personnage | Franco | Le dictateur espagnol aidé par Hitler de 1936 à 1939
personnage | Léon Blum | Leader de la SFIO, président du Conseil du Front populaire en 1936 |  | Je dirige la SFIO ; Je deviens président du Conseil en mai 1936 ; Je démissionne en juin 1937
personnage | Maurice Thorez | Le leader du Parti communiste (PCF) au sein du Front populaire
personnage | Édouard Daladier | Leader du Parti radical, il met fin au Front populaire en 1938
lieu | Dachau | Un exemple de camp de concentration nazi
`
};
