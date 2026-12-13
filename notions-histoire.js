/* Notions d’histoire de 3e pour Mémoire vive : chaque notion est une liste d’IDÉES, chaque idée a ses EXEMPLES.
   NOTION(chapitre, nom, définition,
     ["Une idée", "Exemple affiché=mot accepté/autre mot accepté", "Autre exemple=mot"],
     ["Une autre idée", …])
   - chapitre : le même numéro que dans reperes-histoire.js ("3-2" = 3e, chapitre 2 du programme).
   - Après le « = » : les mots que l’élève peut taper pour cet exemple (sans majuscule ni accent, c’est égal ;
     une petite faute de frappe est tolérée sur les mots de 5 lettres et plus).
   - Au moins 3 idées par notion (elles servent de propositions dans « Qu’est-ce que ça prouve ? »).
   - Un exemple qui prouve plusieurs idées s’écrit dans chacune, à l’identique (même texte, mêmes mots acceptés) :
     toutes ces idées seront alors comptées justes, et l’exemple sera accepté au clavier pour chacune.
   shortcut: la clé de suivi d’une idée contient le nom de la notion et le titre de l’idée : les modifier remet à zéro
   la progression des élèves sur cette idée ; passer à un identifiant écrit à la main si ça gêne. */
const NOTIONS = [];
function NOTION(c, nom, def, ...idees){
  NOTIONS.push({c, nom, def, idees: idees.map(([titre, ...ex]) => ({
    k: "N|" + c + "|" + nom + "|" + titre, titre,
    ex: ex.map(x => { const [n, cles] = x.split("="); return {nom: n, cles: (cles || "").split("/").filter(Boolean)}; })
  }))});
}

NOTION("3-1", "La guerre totale", "Un conflit armé qui mobilise tout un pays afin d’en détruire un autre : les soldats, l’économie et les esprits.",
  ["Des millions de soldats dans une violence de masse", "La guerre des tranchées=tranchee", "La bataille de Verdun (1916)=verdun", "Les conditions de vie au front : froid, boue, rats=boue/froid/rat/condition", "L’artillerie et ses millions d’obus=artillerie/obus/canon"],
  ["Une guerre moderne et industrielle", "L’artillerie et ses millions d’obus=artillerie/obus/canon", "Les gaz de combat=gaz", "Les chars et les avions=char/avion/tank", "La bataille de Verdun (1916)=verdun", "Les usines d’armement=usine/armement", "Les munitionnettes : les femmes dans les usines d’armement=munitionnette/femme"],
  ["L’économie au service de la guerre", "Les usines d’armement=usine/armement", "Les munitionnettes : les femmes dans les usines d’armement=munitionnette/femme", "Les emprunts de guerre=emprunt", "Les pénuries et le rationnement à l’arrière=penurie/rationnement/faim"],
  ["Les esprits mobilisés", "La propagande=propagande", "La censure=censure", "Le « bourrage de crâne »=bourrage de crane/bourrage"],
  ["Les civils victimes", "Le génocide des Arméniens (1915)=armenien/genocide", "Les pénuries et le rationnement à l’arrière=penurie/rationnement/faim", "Les bombardements et les régions occupées=bombardement/occupation/region occupee"]);

NOTION("3-2", "Un régime totalitaire", "Un régime où un chef et un parti unique veulent contrôler toute la société, par la propagande et par la terreur.",
  ["Un seul chef, objet d’un culte", "Staline (URSS)=staline", "Hitler, le Führer (Allemagne)=hitler/fuhrer", "Les affiches et les grands défilés=affiche/defile"],
  ["Un seul parti", "Le PCUS, le parti communiste (URSS)=pcus/parti communiste/communiste", "Le NSDAP, le parti nazi (Allemagne)=nsdap/parti nazi/nazi"],
  ["La propagande et la jeunesse embrigadée", "Le Komsomol (URSS)=komsomol", "Les Jeunesses hitlériennes (Allemagne)=jeunesse hitlerienne/jeunesses hitleriennes", "Les affiches et les grands défilés=affiche/defile"],
  ["La terreur contre les opposants", "Le NKVD, la police politique (URSS)=nkvd/police politique", "Le Goulag (URSS)=goulag", "La Grande Terreur (URSS, 1936-1938)=grande terreur/proces de moscou", "La Gestapo, la police politique (Allemagne)=gestapo", "Les camps de concentration, comme Dachau (Allemagne)=camp/dachau", "La collectivisation des terres (URSS)=collectivisation/kolkhoze"],
  ["Une idéologie imposée à toute la société", "La collectivisation des terres (URSS)=collectivisation/kolkhoze", "Les plans quinquennaux (URSS)=plan quinquennal/plans quinquennaux/quinquennal", "Les lois de Nuremberg contre les Juifs (Allemagne, 1935)=nuremberg", "La Nuit de Cristal (Allemagne, 1938)=nuit de cristal/cristal", "Le Komsomol (URSS)=komsomol", "Les Jeunesses hitlériennes (Allemagne)=jeunesse hitlerienne/jeunesses hitleriennes"]);

NOTION("3-2", "Une démocratie fragilisée : la France des années 1930", "La République française traverse plusieurs crises ; le Front populaire y répond par des réformes sociales.",
  ["Une crise économique et sociale", "Le krach de Wall Street (1929) et la crise mondiale=krach/wall street/1929", "Le chômage=chomage"],
  ["Une crise politique", "L’émeute du 6 février 1934=6 fevrier/emeute/1934", "Les ligues d’extrême droite=ligue/extreme droite"],
  ["L’union de la gauche : le Front populaire", "La SFIO, le Parti radical et le PCF s’allient=sfio/radical/pcf", "Léon Blum, chef du gouvernement (1936)=blum"],
  ["Des lois sociales", "Les congés payés=conge", "La semaine de 40 heures=40/quarante", "Les accords de Matignon : hausse des salaires=matignon/salaire", "Léon Blum, chef du gouvernement (1936)=blum"]);

NOTION("3-3", "Une guerre d’anéantissement", "Une guerre qui a pour but de détruire l’ennemi, les militaires comme les civils.",
  ["Une guerre planétaire et totale", "L’Axe (Allemagne, Italie, Japon) contre les Alliés (Royaume-Uni, URSS, États-Unis)=axe/allie", "Pearl Harbor : la guerre dans le Pacifique (1941)=pearl harbor/pacifique", "La mobilisation des civils et des colonies=colonie/civil/mobilisation"],
  ["Une violence extrême entre militaires", "La bataille de Stalingrad (1942-1943) : 450 000 soldats tués de chaque côté=stalingrad", "L’ordre de Staline : « plus un pas en arrière »=pas en arriere/ordre/staline", "Les prisonniers de guerre laissés sans nourriture=prisonnier"],
  ["Les civils pris pour cibles", "Les bombardements des villes (Londres, Dresde)=bombardement/londres/dresde", "Les bombes atomiques sur Hiroshima et Nagasaki (6 et 9 août 1945)=hiroshima/nagasaki/bombe atomique/atomique", "Les villages incendiés et la « terre brûlée » en URSS=terre brulee/village/incendie", "Les missiles V2=v2/missile"],
  ["Des idéologies opposées qui renforcent la violence", "Les nazis veulent détruire le « judéo-bolchevisme »=judeo bolchevisme/bolchevisme/communiste", "La propagande diabolise l’adversaire=propagande"],
  ["Des armes industrielles encore plus meurtrières", "Les tanks=tank/char", "Les missiles V2=v2/missile", "Les bombes atomiques sur Hiroshima et Nagasaki (6 et 9 août 1945)=hiroshima/nagasaki/bombe atomique/atomique"]);

NOTION("3-3", "Le génocide des Juifs et des Tsiganes", "Un génocide est l’extermination programmée de tout un peuple. La Shoah (« catastrophe » en hébreu) désigne le génocide des Juifs par les nazis : environ 6 millions de morts.",
  ["Enfermer dans des ghettos (1940-1942)", "Les ghettos de Pologne, comme celui de Varsovie=ghetto/varsovie/pologne", "La faim et les maladies tuent dans les ghettos=faim/maladie"],
  ["Fusiller : la « Shoah par balles » (1941-1942)", "Les Einsatzgruppen, des groupes de SS qui suivent l’armée en URSS=einsatzgruppen/ss", "Le massacre de Babi Yar, en Ukraine=babi yar"],
  ["Exterminer dans des centres de mise à mort (1942-1945)", "Les chambres à gaz=chambre a gaz/gaz", "Le Zyklon B=zyklon", "Les fours crématoires=four/crematoire", "Auschwitz-Birkenau=auschwitz/birkenau", "La sélection par les médecins SS à l’arrivée=selection/medecin"],
  ["Une extermination organisée dans toute l’Europe : la « solution finale »", "La déportation en train=deportation/train/convoi", "La sélection par les médecins SS à l’arrivée=selection/medecin", "Auschwitz-Birkenau=auschwitz/birkenau"]);

NOTION("3-4", "Le régime de Vichy", "L’« État français » du maréchal Pétain, qui renverse la République en 1940 et s’engage dans la collaboration : le fait de coopérer avec l’occupant ennemi.",
  ["Un régime antidémocratique", "Les pleins pouvoirs à Pétain (10 juillet 1940)=pleins pouvoirs/petain", "La devise « Travail, Famille, Patrie » et la Révolution nationale=travail famille patrie/devise/revolution nationale", "La fin des élections, les partis interdits=election/parti", "La suppression des libertés (expression, presse, grève)=liberte/presse/greve/censure"],
  ["Un régime autoritaire", "La suppression des libertés (expression, presse, grève)=liberte/presse/greve/censure", "Le culte de la personnalité : la chanson « Maréchal, nous voilà »=culte/marechal", "L’arrestation des opposants : les communistes, Léon Blum=opposant/arrestation/blum/communiste", "Les pleins pouvoirs à Pétain (10 juillet 1940)=pleins pouvoirs/petain", "La fin des élections, les partis interdits=election/parti", "La Milice (1943), qui arrête les Juifs et les résistants=milice"],
  ["Un régime antisémite", "Le statut des Juifs (3 octobre 1940) : des métiers interdits=statut des juifs/statut/metier", "Les Juifs internés par la police française puis livrés aux Allemands=interne/police/livre", "La rafle du Vél d’Hiv (16 juillet 1942) : 13 000 Juifs arrêtés=vel d hiv/rafle/veldhiv", "La Milice (1943), qui arrête les Juifs et les résistants=milice"],
  ["La collaboration avec l’Allemagne nazie", "La rencontre de Montoire entre Pétain et Hitler (24 octobre 1940)=montoire", "La Milice (1943), qui arrête les Juifs et les résistants=milice", "Le STO : des travailleurs envoyés en Allemagne=sto/service du travail obligatoire", "Les usines françaises produisent pour le Reich (Renault)=usine/renault/production", "Les Juifs internés par la police française puis livrés aux Allemands=interne/police/livre", "La rafle du Vél d’Hiv (16 juillet 1942) : 13 000 Juifs arrêtés=vel d hiv/rafle/veldhiv"]);

NOTION("3-4", "La Résistance", "Celles et ceux qui refusent la défaite et combattent les Allemands et le régime de Vichy.",
  ["La Résistance extérieure : la France libre", "L’appel du 18 juin 1940 du général de Gaulle à la BBC=appel/18 juin/de gaulle/bbc", "Les Forces françaises libres (FFL), aux côtés des Alliés=ffl/forces francaises libres"],
  ["La Résistance intérieure", "Les tracts et les journaux clandestins=tract/journal/journaux", "Les sabotages et le renseignement=sabotage/renseignement", "Les réseaux, les mouvements et les maquis=maquis/reseau/mouvement", "Les FFI (Forces françaises de l’intérieur)=ffi/forces francaises de l interieur", "Lucie Aubrac=aubrac"],
  ["L’unification de la Résistance", "Jean Moulin=moulin", "Le Conseil national de la Résistance (CNR, mai 1943)=cnr/conseil national de la resistance"],
  ["La Libération", "Le débarquement en Normandie (6 juin 1944)=debarquement/normandie/6 juin", "La libération de Paris (19-25 août 1944)=paris", "De Gaulle à la tête du Gouvernement provisoire (GPRF)=gprf/gouvernement provisoire", "Les Forces françaises libres (FFL), aux côtés des Alliés=ffl/forces francaises libres", "Les FFI (Forces françaises de l’intérieur)=ffi/forces francaises de l interieur"]);

NOTION("3-5", "La décolonisation", "Après 1945, les colonies d’Asie puis d’Afrique deviennent des États indépendants.",
  ["Un contexte international favorable", "La France et le Royaume-Uni, des puissances coloniales affaiblies par la guerre=affaibli/france/royaume uni", "L’ONU (1945) : le droit des peuples à disposer d’eux-mêmes=onu/droit des peuples", "Les États-Unis et l’URSS favorables à la décolonisation=etats unis/urss", "La conférence de Bandung (1955)=bandung"],
  ["Une indépendance négociée : l’Inde (1947)", "Gandhi=gandhi", "Les négociations entre le Royaume-Uni, le parti du Congrès et la Ligue musulmane=negociation/congres/ligue musulmane", "Deux États en 1947 : l’Union indienne et le Pakistan=pakistan/union indienne/inde"],
  ["Une indépendance arrachée par la guerre : l’Algérie (1954-1962)", "Le massacre de Sétif (8 mai 1945)=setif", "La Toussaint rouge (1er novembre 1954) : les premiers attentats du FLN=toussaint/fln/attentat", "La guérilla de l’ALN contre l’armée française ; la torture=guerilla/aln/torture/bataille d alger", "Les accords d’Évian (18 mars 1962)=evian"],
  ["L’émergence du tiers-monde", "La conférence de Bandung (1955)=bandung", "Le mouvement des non-alignés (Belgrade, 1961)=non aligne/belgrade", "Les nouveaux États, pauvres, réclament à l’ONU une aide au développement=aide au developpement/pauvre/developpement"]);

NOTION("3-6", "Un monde bipolaire : la guerre froide", "De 1947 à 1991, les États-Unis et l’URSS s’affrontent sans guerre directe : le monde est divisé en deux blocs.",
  ["Deux blocs aux visions du monde opposées", "Les États-Unis : libéralisme et capitalisme=etats unis/usa/capitalisme/liberalisme", "L’URSS : communisme=urss/communisme", "La doctrine Truman : endiguement du communisme et plan Marshall=truman/endiguement/marshall", "La doctrine Jdanov=jdanov", "L’OTAN, alliance militaire autour des États-Unis (1949)=otan", "Le pacte de Varsovie, alliance militaire autour de l’URSS (1955)=varsovie", "La construction du mur de Berlin (1961)=mur"],
  ["Des crises, mais pas de guerre directe", "Le blocus de Berlin (1948-1949) et le pont aérien=blocus/pont aerien", "La construction du mur de Berlin (1961)=mur", "La crise des missiles de Cuba (1962)=cuba/missile", "La guerre de Corée (1950-1953)=coree", "L’arme nucléaire : l’« équilibre de la terreur »=nucleaire/atomique/equilibre de la terreur"],
  ["Un affrontement idéologique et culturel", "La course à l’espace : Spoutnik (1957), Gagarine (1961), Armstrong sur la Lune (1969)=espace/spoutnik/gagarine/armstrong/lune", "Le sport : les Jeux olympiques=sport/jeux olympiques/jo", "La radio : Voice of America contre Radio Moscou=radio/voice of america", "Le cinéma et la bande dessinée=cinema/bande dessinee/bd/film", "Les États-Unis : libéralisme et capitalisme=etats unis/usa/capitalisme/liberalisme", "L’URSS : communisme=urss/communisme", "La doctrine Truman : endiguement du communisme et plan Marshall=truman/endiguement/marshall", "La doctrine Jdanov=jdanov"],
  ["La fin : l’effondrement du bloc soviétique", "Gorbatchev : la glasnost et la perestroïka=gorbatchev/glasnost/perestroika", "La chute du mur de Berlin (9 novembre 1989)=chute du mur/chute/1989", "L’éclatement de l’URSS (1991)=1991/fin de l urss/eclatement"]);

NOTION("3-7", "La construction européenne", "Depuis les années 1950, des États d’Europe s’unissent peu à peu pour maintenir la paix et assurer la prospérité.",
  ["Les débuts : un projet de paix porté par six pays", "Robert Schuman (France) et Konrad Adenauer (Allemagne), des Européens convaincus=schuman/adenauer", "La CECA (1951)=ceca", "Le traité de Rome crée la CEE, un marché commun (1957)=traite de rome/rome/cee/marche commun", "6 pays fondateurs en 1957=6/six/fondateur"],
  ["Les élargissements : de plus en plus de membres", "6 pays fondateurs en 1957=6/six/fondateur", "De 6 à 12 pays membres (1973-1986)=12/douze", "De 12 à 28 pays membres (1989-2013)=28"],
  ["L’approfondissement : une union de plus en plus étroite", "Le traité de Maastricht crée l’Union européenne (1992)=maastricht", "L’euro mis en circulation (2002)=euro/monnaie", "La citoyenneté européenne=citoyennete"],
  ["De nouveaux défis", "La montée de l’euroscepticisme=euroscepticisme/eurosceptique", "Le Brexit : le Royaume-Uni quitte l’Union (2020)=brexit/royaume uni", "Les difficultés de la zone euro=zone euro/difficulte/dette", "La crise migratoire=migratoire/migrant/migration"]);

NOTION("3-8", "Le monde après 1989", "Après la guerre froide, les États-Unis dominent le monde, qui devient ensuite multipolaire ; les conflits se multiplient.",
  ["Les États-Unis, une hyperpuissance (1991-2003)", "La fin et le morcellement de l’URSS (1991)=urss/1991", "La guerre du Golfe (1991) : les États-Unis « gendarmes du monde »=golfe/gendarme", "Des bases militaires et des flottes de guerre dans le monde entier=base/flotte"],
  ["Un monde multipolaire depuis 2003", "Les BRICS+ (Brésil, Russie, Inde, Chine, Afrique du Sud…)=brics/chine/russie/inde/bresil", "L’Union européenne=union europeenne/ue/europe"],
  ["La multiplication des conflits", "La guerre d’Afghanistan (2001-2014)=afghanistan", "La guerre au Mali : l’opération Serval (2013)=mali/serval/barkhane", "La guerre en Syrie (2011-2020)=syrie", "L’arc des crises, de l’Afrique au Moyen-Orient=arc des crises/moyen orient", "La guerre du Golfe (1991) : les États-Unis « gendarmes du monde »=golfe/gendarme"],
  ["L’essor du terrorisme islamiste", "Les attentats du 11 septembre 2001 à New York (Al-Qaïda)=11 septembre/al qaida/new york/2001", "Les attentats de 2015 à Paris : Charlie Hebdo, 13 novembre (Daech)=charlie/13 novembre/bataclan/daech/2015/paris", "La guerre d’Afghanistan (2001-2014)=afghanistan", "La guerre au Mali : l’opération Serval (2013)=mali/serval/barkhane"],
  ["Le défi climatique", "La COP21 et l’accord de Paris (2015)=cop21/cop 21/accord de paris/cop", "Greta Thunberg à l’ONU=greta/thunberg", "Les marches pour le climat=marche"]);

NOTION("3-9", "La République refondée (1944-1947)", "À la Libération, le GPRF du général de Gaulle rétablit la démocratie et met en place un État-providence : l’État protège la population face à la maladie, au chômage et à la vieillesse.",
  ["Le retour à la démocratie", "Le Gouvernement provisoire (GPRF) dirigé par de Gaulle=gprf/gouvernement provisoire/de gaulle", "Le retour des libertés, des partis politiques et des syndicats=liberte/parti/syndicat", "La IVe République et sa Constitution (1946)=constitution/ive republique/1946"],
  ["Une démocratie élargie aux femmes", "Le droit de vote des femmes (1944)=vote des femmes/droit de vote/femme"],
  ["Une protection sociale : le programme du CNR", "La Sécurité sociale (1945)=securite sociale/secu", "Le remboursement des dépenses de santé et les retraites=sante/retraite/remboursement"],
  ["Des nationalisations : des entreprises passent au secteur public", "Renault, nationalisée pour punir l’entreprise=renault", "EDF et GDF (l’énergie)=edf/gdf/energie/electricite", "Air France (les transports)=air france"]);

NOTION("3-10", "La Ve République", "Le régime politique de la France depuis 1958, voulu par le général de Gaulle, avec un président aux pouvoirs forts.",
  ["Un président aux pouvoirs forts", "La Constitution de 1958=constitution/1958", "Le président élu au suffrage universel direct (1962)=suffrage universel/1962/election", "Le président peut dissoudre l’Assemblée nationale=dissoudre/dissolution", "Le référendum=referendum"],
  ["Un pouvoir contesté", "La crise de mai 1968=mai 68/mai 1968/1968", "La démission du général de Gaulle (1969)=demission/1969"],
  ["L’alternance et la cohabitation", "François Mitterrand élu en 1981 : la gauche au pouvoir=mitterrand/1981/alternance", "La première cohabitation (1986)=cohabitation/1986/chirac"],
  ["Des institutions qui évoluent", "Les lois de décentralisation (1982)=decentralisation", "Le quinquennat (2000)=quinquennat", "Le président élu au suffrage universel direct (1962)=suffrage universel/1962/election"]);

NOTION("3-11", "Une société transformée (1950-1980)", "Pendant les Trente Glorieuses, les modes de vie changent ; les femmes et les jeunes gagnent de nouveaux droits.",
  ["La société de consommation", "Le premier hypermarché (1963)=hypermarche/supermarche/carrefour", "La voiture, la télévision et le réfrigérateur dans les foyers=voiture/television/refrigerateur/frigo/machine a laver", "La publicité et le crédit=publicite/credit"],
  ["Les femmes gagnent des droits", "Travailler sans l’autorisation de son mari (1965)=1965/autorisation/compte bancaire", "La contraception autorisée : loi Neuwirth (1967)=neuwirth/contraception/pilule", "L’IVG autorisée : loi Veil (1975)=veil/ivg/avortement"],
  ["La jeunesse prend sa place", "L’école obligatoire jusqu’à 16 ans (1959)=16 ans/ecole obligatoire/scolarite", "Mai 1968=mai 68/mai 1968/1968", "La majorité à 18 ans (1974)=majorite/18 ans"],
  ["Une France d’immigration", "Les travailleurs immigrés des Trente Glorieuses=travailleur/immigre/ouvrier", "Le regroupement familial (1976)=regroupement familial/regroupement"],
  ["La crise à partir des années 1970", "Le choc pétrolier de 1973=choc petrolier/petrole/1973", "Le chômage de masse=chomage"]);
