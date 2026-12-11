/* Notions d’histoire de 3e pour Mémoire vive : chaque notion est une liste d’IDÉES, chaque idée a ses EXEMPLES.
   NOTION(chapitre, nom, définition,
     ["Une idée", "Exemple affiché=mot accepté/autre mot accepté", "Autre exemple=mot"],
     ["Une autre idée", …])
   - chapitre : le même numéro que dans reperes-histoire.js ("3-2" = 3e, chapitre 2 du programme).
   - Après le « = » : les mots que l’élève peut taper pour cet exemple (sans majuscule ni accent, c’est égal ;
     une petite faute de frappe est tolérée sur les mots de 5 lettres et plus).
   - Au moins 3 idées par notion (elles servent de propositions dans « Qu’est-ce que ça prouve ? »).
   shortcut: la clé de suivi d’une idée contient le nom de la notion et le titre de l’idée : les modifier remet à zéro
   la progression des élèves sur cette idée ; passer à un identifiant écrit à la main si ça gêne. */
const NOTIONS = [];
function NOTION(c, nom, def, ...idees){
  NOTIONS.push({c, nom, def, idees: idees.map(([titre, ...ex]) => ({
    k: "N|" + c + "|" + nom + "|" + titre, titre,
    ex: ex.map(x => { const [n, cles] = x.split("="); return {nom: n, cles: (cles || "").split("/").filter(Boolean)}; })
  }))});
}

NOTION("3-1", "La guerre totale", "Une guerre qui mobilise toutes les forces des pays en guerre : les soldats, l’économie et les esprits.",
  ["Des millions de soldats dans une violence de masse", "La guerre des tranchées=tranchee", "La bataille de Verdun (1916)=verdun", "La bataille de la Somme (1916)=somme"],
  ["Une guerre moderne et industrielle", "L’artillerie et ses millions d’obus=artillerie/obus/canon", "Les gaz de combat=gaz", "Les chars et les avions=char/avion/tank"],
  ["L’économie au service de la guerre", "Les usines d’armement=usine/armement", "Les munitionnettes : les femmes dans les usines d’armement=munitionnette/femme", "Les emprunts de guerre=emprunt"],
  ["Les esprits mobilisés", "La propagande=propagande", "La censure=censure", "Le « bourrage de crâne »=bourrage de crane/bourrage"],
  ["Les civils victimes", "Le génocide des Arméniens (1915)=armenien/genocide", "Les pénuries et le rationnement à l’arrière=penurie/rationnement/faim", "Les bombardements et les régions occupées=bombardement/occupation/region occupee"]);

NOTION("3-2", "Un régime totalitaire", "Un régime où un chef et un parti unique veulent contrôler toute la société, par la propagande et par la terreur.",
  ["Un seul chef, objet d’un culte", "Staline (URSS)=staline", "Hitler, le Führer (Allemagne)=hitler/fuhrer"],
  ["Un seul parti", "Le PCUS, le parti communiste (URSS)=pcus/parti communiste/communiste", "Le NSDAP, le parti nazi (Allemagne)=nsdap/parti nazi/nazi"],
  ["La propagande et la jeunesse embrigadée", "Le Komsomol (URSS)=komsomol", "Les Jeunesses hitlériennes (Allemagne)=jeunesse hitlerienne/jeunesses hitleriennes", "Les affiches et les grands défilés=affiche/defile"],
  ["La terreur contre les opposants", "Le NKVD, la police politique (URSS)=nkvd/police politique", "Le Goulag (URSS)=goulag", "La Grande Terreur (URSS, 1936-1938)=grande terreur/proces de moscou", "La Gestapo, la police politique (Allemagne)=gestapo", "Les camps de concentration, comme Dachau (Allemagne)=camp/dachau"],
  ["Une idéologie imposée à toute la société", "La collectivisation des terres (URSS)=collectivisation/kolkhoze", "Les plans quinquennaux (URSS)=plan quinquennal/plans quinquennaux/quinquennal", "Les lois de Nuremberg contre les Juifs (Allemagne, 1935)=nuremberg", "La Nuit de Cristal (Allemagne, 1938)=nuit de cristal/cristal"]);

NOTION("3-2", "Une démocratie fragilisée : la France des années 1930", "La République française traverse plusieurs crises ; le Front populaire y répond par des réformes sociales.",
  ["Une crise économique et sociale", "Le krach de Wall Street (1929) et la crise mondiale=krach/wall street/1929", "Le chômage=chomage"],
  ["Une crise politique", "L’émeute du 6 février 1934=6 fevrier/emeute/1934", "Les ligues d’extrême droite=ligue/extreme droite"],
  ["L’union de la gauche : le Front populaire", "La SFIO, le Parti radical et le PCF s’allient=sfio/radical/pcf", "Léon Blum, chef du gouvernement (1936)=blum"],
  ["Des lois sociales", "Les congés payés=conge", "La semaine de 40 heures=40/quarante", "Les accords de Matignon : hausse des salaires=matignon/salaire"]);

NOTION("3-3", "Une guerre d’anéantissement", "Une guerre qui cherche à détruire totalement l’adversaire, ses soldats comme ses civils.",
  ["Une guerre sur plusieurs continents", "L’Allemagne attaque l’URSS (1941)=urss/barbarossa", "Pearl Harbor : la guerre dans le Pacifique (1941)=pearl harbor/pacifique/japon", "Les combats en Afrique du Nord=afrique"],
  ["Des batailles gigantesques", "La bataille de Stalingrad (1942-1943)=stalingrad", "La bataille de Midway (1942)=midway", "Le débarquement de Normandie (1944)=debarquement/normandie"],
  ["Les civils pris pour cibles", "Les bombardements des villes (Londres, Dresde)=bombardement/londres/dresde", "Les bombes atomiques sur Hiroshima et Nagasaki (1945)=hiroshima/nagasaki/bombe atomique/atomique", "Les massacres de civils, comme à Oradour-sur-Glane=oradour/massacre"],
  ["L’économie et la science au service de la guerre", "Les usines d’armement américaines=usine/armement", "Le travail forcé au service de l’Allemagne (STO)=travail force/sto", "De nouvelles armes : fusées V2, radar=v2/fusee/radar"]);

NOTION("3-3", "Le génocide des Juifs et des Tsiganes", "Un génocide est l’extermination programmée d’un peuple. Les nazis assassinent environ 6 millions de Juifs.",
  ["Exclure et enfermer", "Les ghettos, comme celui de Varsovie=ghetto/varsovie", "L’étoile jaune=etoile jaune/etoile"],
  ["Tuer par fusillades", "Les Einsatzgruppen : la « Shoah par balles »=einsatzgruppen/shoah par balles/fusillade", "Le massacre de Babi Yar (1941)=babi yar"],
  ["Tuer dans des centres de mise à mort", "Auschwitz-Birkenau=auschwitz/birkenau", "Les chambres à gaz=chambre a gaz/gaz", "Treblinka=treblinka"],
  ["Un crime organisé par l’État nazi", "La conférence de Wannsee (1942) : la « solution finale »=wannsee/solution finale", "Les déportations en train depuis toute l’Europe=deportation/train/convoi"]);

NOTION("3-4", "Le régime de Vichy", "Le régime autoritaire du maréchal Pétain, qui remplace la République en 1940 et collabore avec l’Allemagne nazie.",
  ["La fin de la République", "Les pleins pouvoirs à Pétain (10 juillet 1940)=pleins pouvoirs/petain", "L’« État français » remplace la République=etat francais"],
  ["Un régime autoritaire : la Révolution nationale", "La devise « Travail, Famille, Patrie »=travail famille patrie/devise", "Le culte du Maréchal=culte/marechal", "La censure, les partis et les syndicats interdits=censure/syndicat/parti"],
  ["Un régime antisémite", "Le statut des Juifs (octobre 1940)=statut des juifs/statut", "La rafle du Vél d’Hiv (juillet 1942)=vel d hiv/rafle/veldhiv"],
  ["La collaboration avec l’Allemagne nazie", "La rencontre de Montoire entre Pétain et Hitler (1940)=montoire", "Le STO : des travailleurs envoyés en Allemagne (1943)=sto/service du travail obligatoire", "La Milice, qui traque les résistants=milice"]);

NOTION("3-4", "La Résistance", "Celles et ceux qui refusent la défaite et l’occupation, et combattent l’Allemagne nazie et le régime de Vichy.",
  ["Continuer le combat depuis Londres : la France libre", "L’appel du 18 juin 1940 du général de Gaulle=appel/18 juin/de gaulle", "Les Forces françaises libres (FFL)=ffl/forces francaises libres"],
  ["Résister en France : la Résistance intérieure", "Les journaux clandestins et les tracts=journal/journaux/tract", "Les maquis=maquis", "Les sabotages et les réseaux de renseignement=sabotage/reseau/renseignement"],
  ["S’unir", "Jean Moulin=moulin", "Le Conseil national de la Résistance (CNR, 1943)=cnr/conseil national de la resistance"],
  ["Participer à la Libération", "Les FFI (Forces françaises de l’intérieur)=ffi", "La libération de Paris (août 1944)=paris", "Le débarquement de Provence (août 1944)=provence"]);

NOTION("3-5", "La décolonisation", "Les colonies d’Asie et d’Afrique deviennent des États indépendants après 1945.",
  ["Des peuples colonisés réclament l’indépendance", "Gandhi en Inde=gandhi", "Le FLN en Algérie=fln", "Hô Chi Minh en Indochine=ho chi minh"],
  ["Des indépendances négociées", "L’Inde (1947)=inde", "Le Maroc et la Tunisie (1956)=maroc/tunisie", "Les colonies françaises d’Afrique subsaharienne (1960)=afrique/1960"],
  ["Des indépendances arrachées par la guerre", "La guerre d’Indochine : Diên Biên Phu (1954)=indochine/dien bien phu", "La guerre d’Algérie (1954-1962)=algerie"],
  ["De nouveaux États qui veulent compter dans le monde", "La conférence de Bandung (1955)=bandung", "Le tiers-monde=tiers monde", "Le mouvement des non-alignés=non aligne"]);

NOTION("3-6", "Un monde bipolaire : la guerre froide", "De 1947 à 1991, les États-Unis et l’URSS s’opposent sans jamais se faire directement la guerre.",
  ["Deux superpuissances, deux modèles opposés", "Les États-Unis : démocratie et capitalisme=etats unis/usa/capitalisme", "L’URSS : parti unique et communisme=urss/communisme"],
  ["Deux blocs d’alliés", "L’OTAN, autour des États-Unis (1949)=otan", "Le pacte de Varsovie, autour de l’URSS (1955)=varsovie", "Le plan Marshall (1947)=marshall", "Le rideau de fer=rideau de fer/rideau"],
  ["Des crises, mais pas de guerre directe", "Le blocus de Berlin (1948-1949)=blocus", "La construction du mur de Berlin (1961)=mur", "La crise des missiles de Cuba (1962)=cuba/missile", "La guerre de Corée (1950-1953)=coree"],
  ["Une course aux armements et à l’espace", "L’arme nucléaire : l’« équilibre de la terreur »=nucleaire/atomique/equilibre de la terreur", "Spoutnik, le premier satellite (URSS, 1957)=spoutnik/satellite", "Les Américains sur la Lune (1969)=lune/apollo"],
  ["La fin : l’effondrement du bloc soviétique", "La chute du mur de Berlin (1989)=chute du mur/chute/1989", "La disparition de l’URSS (1991)=1991/fin de l urss/disparition"]);

NOTION("3-7", "La construction européenne", "Depuis 1950, des États d’Europe s’unissent peu à peu pour garantir la paix et la prospérité.",
  ["Un projet de paix après 1945", "La déclaration Schuman (9 mai 1950)=schuman", "La CECA : le charbon et l’acier mis en commun (1951)=ceca/charbon/acier", "La réconciliation franco-allemande=reconciliation/franco allemande"],
  ["Un marché commun", "Le traité de Rome crée la CEE (1957)=traite de rome/rome/cee", "La libre circulation des marchandises=libre circulation/marchandise", "La politique agricole commune (PAC)=pac/politique agricole"],
  ["Une union de plus en plus étroite", "Le traité de Maastricht crée l’Union européenne (1992)=maastricht", "L’euro, la monnaie unique (2002)=euro/monnaie", "La citoyenneté européenne=citoyennete", "L’espace Schengen=schengen"],
  ["De plus en plus de membres", "6 pays fondateurs en 1957=6/six", "Le grand élargissement à l’Est (2004)=elargissement/2004", "27 États membres aujourd’hui=27", "Le Brexit : le Royaume-Uni quitte l’Union (2020)=brexit/royaume uni"]);

NOTION("3-8", "Le monde après 1989", "Après la guerre froide, les États-Unis dominent un temps, puis d’autres puissances et de nouveaux conflits apparaissent.",
  ["Les États-Unis, seule superpuissance après 1991", "La guerre du Golfe (1991)=golfe/koweit", "L’invasion de l’Irak (2003)=irak"],
  ["De nouveaux conflits, souvent à l’intérieur des États", "Les guerres en ex-Yougoslavie (1991-1995)=yougoslavie/bosnie/srebrenica", "Le génocide des Tutsi au Rwanda (1994)=rwanda/tutsi", "La guerre en Syrie (depuis 2011)=syrie"],
  ["La menace terroriste", "Les attentats du 11 septembre 2001 (Al-Qaïda)=11 septembre/al qaida/2001", "Les attentats de Paris (2015)=paris/2015/bataclan/daech"],
  ["Un monde multipolaire", "La Chine, nouvelle grande puissance=chine", "Les pays émergents (Inde, Brésil…)=emergent/inde/bresil/brics", "La Russie envahit l’Ukraine (2022)=ukraine/russie"]);

NOTION("3-9", "La République refondée (1944-1947)", "À la Libération, la République est rétablie et donne de nouveaux droits aux Françaises et aux Français.",
  ["Rétablir la République", "Le Gouvernement provisoire (GPRF) dirigé par de Gaulle=gprf/gouvernement provisoire/de gaulle", "La Constitution de la IVe République (1946)=constitution/ive republique/1946"],
  ["Une démocratie élargie", "Le droit de vote des femmes (1944)=vote des femmes/droit de vote/femme"],
  ["De nouveaux droits sociaux : le programme du CNR", "La Sécurité sociale (1945)=securite sociale/secu", "Les comités d’entreprise=comite d entreprise/comite"],
  ["L’État prend en main une partie de l’économie", "La nationalisation de Renault (1945)=renault", "La nationalisation des banques, du charbon et de l’électricité (EDF)=nationalisation/edf/banque/charbon"]);

NOTION("3-10", "La Ve République", "Le régime politique de la France depuis 1958, voulu par le général de Gaulle, avec un président aux pouvoirs forts.",
  ["Un président aux pouvoirs forts", "La Constitution de 1958=constitution/1958", "Le président élu au suffrage universel direct (1962)=suffrage universel/1962/election", "Le président peut dissoudre l’Assemblée nationale=dissoudre/dissolution", "Le référendum=referendum"],
  ["Un pouvoir contesté", "La crise de mai 1968=mai 68/mai 1968/1968", "La démission du général de Gaulle (1969)=demission/1969"],
  ["L’alternance et la cohabitation", "François Mitterrand élu en 1981 : la gauche au pouvoir=mitterrand/1981/alternance", "La première cohabitation (1986)=cohabitation/1986/chirac"],
  ["Des institutions qui évoluent", "Les lois de décentralisation (1982)=decentralisation", "Le quinquennat (2000)=quinquennat"]);

NOTION("3-11", "Une société transformée (1950-1980)", "Pendant les Trente Glorieuses, les modes de vie changent ; les femmes et les jeunes gagnent de nouveaux droits.",
  ["La société de consommation", "Le premier hypermarché (1963)=hypermarche/supermarche/carrefour", "La voiture, la télévision et le réfrigérateur dans les foyers=voiture/television/refrigerateur/frigo/machine a laver", "La publicité et le crédit=publicite/credit"],
  ["Les femmes gagnent des droits", "Travailler sans l’autorisation de son mari (1965)=1965/autorisation/compte bancaire", "La contraception autorisée : loi Neuwirth (1967)=neuwirth/contraception/pilule", "L’IVG autorisée : loi Veil (1975)=veil/ivg/avortement"],
  ["La jeunesse prend sa place", "L’école obligatoire jusqu’à 16 ans (1959)=16 ans/ecole obligatoire/scolarite", "Mai 1968=mai 68/mai 1968/1968", "La majorité à 18 ans (1974)=majorite/18 ans"],
  ["Une France d’immigration", "Les travailleurs immigrés des Trente Glorieuses=travailleur/immigre/ouvrier", "Le regroupement familial (1976)=regroupement familial/regroupement"],
  ["La crise à partir des années 1970", "Le choc pétrolier de 1973=choc petrolier/petrole/1973", "Le chômage de masse=chomage"]);
