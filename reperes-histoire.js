/* Repères d’histoire du collège : la seule liste, lue par Chrono-Frise et par Mémoire vive.
   shortcut: la clé de suivi d’une carte (k) contient son texte : corriger le texte d’une carte remet sa progression à zéro ; passer à un identifiant écrit à la main si ça gêne. */
/* =====================================================================
   1. CHAPITRES  (programmes en vigueur – BO 30 juillet 2020)
   ===================================================================== */
const LEVELS = {
  "6e": {color:"var(--n6)", themes:{
    1:"La longue histoire de l’humanité et des migrations",
    2:"Récits fondateurs, croyances et citoyenneté (Méditerranée antique)",
    3:"L’Empire romain dans le monde antique"}},
  "5e": {color:"var(--n5)", themes:{
    1:"Chrétientés et islam (VIe-XIIIe s.), des mondes en contact",
    2:"Société, Église et pouvoir politique dans l’Occident féodal",
    3:"Transformations de l’Europe et ouverture sur le monde (XVIe-XVIIe s.)"}},
  "4e": {color:"var(--n4)", themes:{
    1:"Le XVIIIe siècle. Expansions, Lumières et révolutions",
    2:"L’Europe et le monde au XIXe siècle",
    3:"Société, culture et politique dans la France du XIXe siècle"}},
  "3e": {color:"var(--n3)", themes:{
    1:"L’Europe, un théâtre majeur des guerres totales (1914-1945)",
    2:"Le monde depuis 1945",
    3:"Françaises et Français dans une République repensée"}}
};

const CHAPTERS = [
  ["6-1","6e",1,"Les débuts de l’humanité"],
  ["6-2","6e",1,"La « révolution » néolithique"],
  ["6-3","6e",1,"Premiers États, premières écritures"],
  ["6-4","6e",2,"Le monde des cités grecques"],
  ["6-5","6e",2,"Rome du mythe à l’histoire"],
  ["6-6","6e",2,"La naissance du monothéisme juif"],
  ["6-7","6e",3,"Conquêtes, paix romaine et romanisation"],
  ["6-8","6e",3,"Des chrétiens dans l’Empire"],
  ["6-9","6e",3,"Rome et la Chine des Han"],

  ["5-1","5e",1,"Byzance et l’Europe carolingienne"],
  ["5-2","5e",1,"De la naissance de l’islam à la prise de Bagdad"],
  ["5-3","5e",2,"L’ordre seigneurial"],
  ["5-4","5e",2,"L’émergence d’une nouvelle société urbaine"],
  ["5-5","5e",2,"L’affirmation de l’État monarchique"],
  ["5-6","5e",3,"Le monde au temps de Charles Quint et Soliman"],
  ["5-7","5e",3,"Humanisme, réformes et conflits religieux"],
  ["5-8","5e",3,"Du Prince de la Renaissance au roi absolu"],

  ["4-1","4e",1,"Bourgeoisies marchandes, négoces et traites négrières"],
  ["4-2","4e",1,"L’Europe des Lumières"],
  ["4-3","4e",1,"La Révolution française et l’Empire"],
  ["4-4","4e",2,"L’Europe de la « révolution industrielle »"],
  ["4-5","4e",2,"Conquêtes et sociétés coloniales"],
  ["4-6","4e",3,"Voter de 1815 à 1870"],
  ["4-7","4e",3,"La IIIe République"],
  ["4-8","4e",3,"Conditions féminines au XIXe siècle"],

  ["3-1","3e",1,"Civils et militaires dans la Première Guerre mondiale"],
  ["3-2","3e",1,"Démocraties fragilisées et expériences totalitaires"],
  ["3-3","3e",1,"La Deuxième Guerre mondiale, une guerre d’anéantissement"],
  ["3-4","3e",1,"La France défaite et occupée"],
  ["3-5","3e",2,"Indépendances et construction de nouveaux États"],
  ["3-6","3e",2,"Un monde bipolaire : la guerre froide"],
  ["3-7","3e",2,"Le projet européen"],
  ["3-8","3e",2,"Enjeux et conflits après 1989"],
  ["3-9","3e",3,"1944-1947, refonder la République"],
  ["3-10","3e",3,"La Ve République"],
  ["3-11","3e",3,"Femmes et hommes dans la société (1950-1980)"]
].map(([id,niv,theme,titre])=>({id,niv,theme,titre}));
const CHAP = Object.fromEntries(CHAPTERS.map(c=>[c.id,c]));

/* =====================================================================
   2. ÉVÉNEMENTS
   E(chapitre, facile?, date (nombre ou [début, fin]), date affichée, texte, explication, pictogramme)
   Années négatives = av. J.-C. Les décimales servent à départager
   des événements de la même année (0.5 = juillet environ).
   ===================================================================== */
const EVENTS = [];
/* Année en cours (avec la fraction de l’année) : les périodes « depuis… » vont toujours jusqu’à aujourd’hui. */
const NOW = (d=>d.getFullYear()+d.getMonth()/12)(new Date());
function E(c,easy,d,label,txt,ex,icon){
  const [f,t] = Array.isArray(d)?d:[d,d];
  EVENTS.push({id:EVENTS.length,k:c+"|"+txt,c,easy:!!easy,f,t,label,txt,ex:ex||"",icon:icon||"📌"});
}

/* ---------- 6e ---------- */
E("6-1",1,-7000000,"il y a ~7 millions d’années","Premiers ancêtres de l’être humain en Afrique","Toumaï, découvert au Tchad, est l’un des plus anciens ancêtres connus : la lignée humaine est née en Afrique.","🦴");
E("6-1",0,-1800000,"il y a ~2 millions d’années","Homo erectus quitte l’Afrique : premières migrations","Homo erectus est le premier humain à sortir d’Afrique : il peuple peu à peu l’Asie puis l’Europe.","🚶");
E("6-1",1,-400000,"il y a ~400 000 ans","Maîtrise du feu par les humains","Le feu permet de se chauffer, de cuire les aliments, de s’éclairer et de se protéger des animaux.","🔥");
E("6-1",1,-300000,"il y a ~300 000 ans","Apparition d’Homo sapiens en Afrique","Notre espèce apparaît en Afrique (fossiles de Jebel Irhoud, au Maroc), puis se répand sur toute la planète.","🧍");
E("6-1",0,-43000,"il y a ~45 000 ans","Homo sapiens arrive en Europe","Venu d’Afrique par le Proche-Orient, Homo sapiens arrive en Europe, où vivent encore les Néandertaliens.","🧭");
E("6-1",0,-34000,"il y a ~36 000 ans","Peintures de la grotte Chauvet","La grotte Chauvet (Ardèche) abrite parmi les plus anciennes peintures connues : lions, rhinocéros, chevaux…","🎨");
E("6-1",1,-18000,"il y a ~20 000 ans","Peintures de la grotte de Lascaux","Les peintures de Lascaux (Dordogne) datent du Paléolithique : leurs auteurs sont des chasseurs-cueilleurs.","🎨");

E("6-2",1,[-10500,-9500],"vers 10 000 av. J.-C.","Débuts de l’agriculture et de l’élevage au Proche-Orient","Dans le Croissant fertile, les humains cultivent, élèvent des animaux et se sédentarisent : c’est la « révolution » néolithique.","🌾");
E("6-2",0,[-6000,-5000],"vers 5500 av. J.-C.","Les premiers agriculteurs s’installent sur le territoire de la France actuelle","L’agriculture née au Proche-Orient se diffuse lentement et n’atteint le territoire de la France actuelle que plusieurs millénaires plus tard.","🌾");
E("6-2",0,[-4700,-4300],"vers 4500 av. J.-C.","Érection des alignements de Carnac","Des milliers de menhirs alignés en Bretagne : seule une société sédentaire et organisée pouvait les dresser.","🗿");

E("6-3",1,[-3400,-3200],"vers 3300 av. J.-C.","Invention de l’écriture en Mésopotamie","À Uruk, en Mésopotamie, l’écriture naît pour compter les récoltes et gérer les biens : c’est la fin de la Préhistoire.","✍️");
E("6-3",1,[-3150,-3000],"vers 3100 av. J.-C.","Unification de l’Égypte : premiers pharaons","Le roi Narmer unifie la Haute et la Basse-Égypte : c’est l’un des premiers États, dirigé par un pharaon.","👑");
E("6-3",0,-2560,"vers 2560 av. J.-C.","Construction de la pyramide de Khéops","La plus grande pyramide de Gizeh est le tombeau du pharaon Khéops : elle montre la puissance de l’État égyptien.","🔺");
E("6-3",0,-1750,"vers 1750 av. J.-C.","Code de Hammurabi à Babylone","Le roi de Babylone fait graver des lois sur une stèle : c’est l’un des plus anciens recueils de lois connus.","📜");
E("6-3",0,[-1279,-1213],"1279–1213 av. J.-C.","Règne de Ramsès II en Égypte","Pharaon célèbre pour ses constructions (Abou Simbel) et pour la bataille de Qadesh contre les Hittites.","👑");

E("6-4",1,-776,"776 av. J.-C.","Premiers Jeux olympiques","Les Grecs datent leur histoire à partir des premiers Jeux d’Olympie, organisés en l’honneur de Zeus.","🏅");
E("6-4",0,-600,"600 av. J.-C.","Des Grecs fondent Massalia (Marseille)","Des colons grecs venus de Phocée fondent Massalia : les Grecs fondent des cités tout autour de la Méditerranée.","⛵");
E("6-4",1,-508,"508 av. J.-C.","Réformes de Clisthène : naissance de la démocratie à Athènes","Clisthène donne le pouvoir à l’ensemble des citoyens athéniens : c’est la naissance de la démocratie.","🗳️");
E("6-4",0,-490,"490 av. J.-C.","Bataille de Marathon contre les Perses","Pendant les guerres médiques, les Athéniens battent l’armée perse à Marathon.","⚔️");
E("6-4",0,-447,"447 av. J.-C.","Début de la construction du Parthénon","Sous Périclès, Athènes construit sur l’Acropole le Parthénon, temple dédié à la déesse Athéna.","🏛️");
E("6-4",0,-323,"323 av. J.-C.","Mort d’Alexandre le Grand","Alexandre avait conquis un immense empire jusqu’à l’Indus ; à sa mort, ses généraux se le partagent.","👑");

E("6-5",1,-753,"753 av. J.-C.","Fondation légendaire de Rome par Romulus","Selon la légende, Romulus fonde Rome après avoir tué son frère Rémus : c’est un récit fondateur, pas un fait prouvé.","🐺");
E("6-5",1,-509,"509 av. J.-C.","Naissance de la République romaine","Les Romains chassent leur dernier roi, Tarquin le Superbe, et fondent la République.","🏛️");
E("6-5",0,-146,"146 av. J.-C.","Destruction de Carthage par Rome","Après les trois guerres puniques, Rome détruit sa rivale Carthage et domine la Méditerranée occidentale.","🔥");
E("6-5",0,-44,"44 av. J.-C.","Assassinat de Jules César","Devenu dictateur, César est assassiné par des sénateurs qui l’accusent de vouloir devenir roi.","🗡️");
E("6-5",1,-27,"27 av. J.-C.","Auguste devient le premier empereur romain","Octave reçoit le titre d’Auguste : il devient le premier empereur et la République prend fin.","👑");

E("6-6",0,-1000,"vers 1000 av. J.-C.","Royaume de David et Salomon (selon la Bible)","Selon la Bible, David puis Salomon règnent sur un royaume d’Israël ; les historiens discutent de son étendue.","👑");
E("6-6",1,[-800,-501],"VIIIe–VIe s. av. J.-C.","Début de l’écriture de la Bible hébraïque","Les Hébreux mettent par écrit leurs récits et leurs lois : c’est la naissance du premier monothéisme (un Dieu unique).","📜");
E("6-6",0,-587,"587 av. J.-C.","Prise de Jérusalem par Babylone : exil des Hébreux","Nabuchodonosor détruit Jérusalem et le premier Temple ; une partie des Hébreux est déportée à Babylone.","⛓️");
E("6-6",0,70,"70 ap. J.-C.","Destruction du Temple de Jérusalem par les Romains","Les Romains écrasent une révolte juive et détruisent le second Temple de Jérusalem.","🔥");

E("6-7",1,-52,"52 av. J.-C.","Bataille d’Alésia : César bat Vercingétorix","César assiège Vercingétorix à Alésia ; sa victoire achève la conquête de la Gaule.","⚔️");
E("6-7",0,79,"79 ap. J.-C.","Éruption du Vésuve : Pompéi ensevelie","L’éruption du Vésuve ensevelit Pompéi sous les cendres, ce qui a conservé la ville romaine jusqu’à nous.","🌋");
E("6-7",0,122,"122 ap. J.-C.","Construction du mur d’Hadrien","L’empereur Hadrien fait bâtir un mur dans le nord de la Bretagne (Grande-Bretagne) pour protéger la frontière de l’Empire.","🧱");
E("6-7",1,212,"212 ap. J.-C.","Édit de Caracalla : citoyenneté pour tous les hommes libres","L’empereur Caracalla accorde la citoyenneté romaine à tous les hommes libres de l’Empire.","🏛️");
E("6-7",1,476,"476 ap. J.-C.","Fin de l’Empire romain d’Occident","Le dernier empereur d’Occident, Romulus Augustule, est déposé par un chef germain : on date de là la fin de l’Antiquité.","🏚️");

E("6-8",1,[28,33],"vers 30 ap. J.-C.","Mort de Jésus à Jérusalem","Jésus de Nazareth est crucifié à Jérusalem sur ordre du gouverneur romain ; ses disciples diffusent ensuite son message.","✝️");
E("6-8",0,177,"177 ap. J.-C.","Persécution des chrétiens de Lyon","Blandine et d’autres chrétiens sont martyrisés à Lyon parce qu’ils refusent de rendre un culte à l’empereur.","🦁");
E("6-8",1,313,"313 ap. J.-C.","Édit de Milan : liberté de culte pour les chrétiens","Les empereurs Constantin et Licinius accordent la liberté de culte, notamment aux chrétiens : c’est la fin des persécutions.","🕊️");
E("6-8",0,380,"380 ap. J.-C.","Le christianisme devient religion officielle de l’Empire","Par l’édit de Thessalonique, l’empereur Théodose fait du christianisme la religion officielle de l’Empire.","✝️");

E("6-9",0,-221,"221 av. J.-C.","Qin Shi Huang unifie la Chine","Le roi de Qin conquiert les autres royaumes et devient le premier empereur de Chine.","👑");
E("6-9",1,-206,"206 av. J.-C.","Début de la dynastie des Han en Chine","La dynastie Han dirige un vaste empire chinois, à la même époque que l’Empire romain.","🐉");
E("6-9",0,[-138,-126],"vers 130 av. J.-C.","Voyage de Zhang Qian : naissance des routes de la soie","Envoyé par l’empereur Han en Asie centrale, Zhang Qian ouvre les échanges qui formeront les routes de la soie.","🐫");
E("6-9",0,105,"105 ap. J.-C.","Invention du papier en Chine (Cai Lun)","Cai Lun améliore la fabrication du papier, une invention chinoise qui n’arrivera en Europe qu’au Moyen Âge.","📄");
E("6-9",0,220,"220 ap. J.-C.","Fin de la dynastie des Han","Affaibli par les révoltes, l’empire Han se divise en trois royaumes rivaux.","🐉");

/* ---------- 5e ---------- */
E("5-1",0,527,"527","Justinien devient empereur byzantin","Justinien veut reconstituer l’Empire romain : il reconquiert l’Italie et fait rédiger un grand code de lois.","👑");
E("5-1",0,537,"537","Inauguration de Sainte-Sophie à Constantinople","Justinien fait construire à Constantinople la basilique Sainte-Sophie, symbole de la puissance byzantine.","⛪");
E("5-1",1,800.98,"800","Charlemagne couronné empereur à Rome","Le jour de Noël, le pape couronne Charlemagne empereur d’Occident.","👑");
E("5-1",0,843,"843","Traité de Verdun : partage de l’Empire carolingien","Les trois petits-fils de Charlemagne se partagent son empire.","🗺️");
E("5-1",1,1054,"1054","Schisme entre catholiques et orthodoxes","Le pape de Rome et le patriarche de Constantinople s’excommunient : catholiques et orthodoxes se séparent.","✝️");
E("5-1",0,1204,"1204","Les croisés pillent Constantinople","Détournés de leur but, les croisés de la 4e croisade pillent Constantinople, pourtant ville chrétienne.","⚔️");
E("5-1",1,1453.41,"1453","Prise de Constantinople par les Ottomans","Le sultan Mehmet II prend Constantinople : c’est la fin de l’Empire byzantin, la ville devient Istanbul.","🏰");

E("5-2",1,622,"622","Hégire : départ de Mahomet pour Médine","Mahomet quitte La Mecque pour Médine : cette date marque le début du calendrier musulman.","🐪");
E("5-2",0,632,"632","Mort de Mahomet","Après la mort de Mahomet, ses successeurs, les califes, étendent rapidement l’empire musulman.","☪️");
E("5-2",0,711,"711","Conquête de l’Espagne par les musulmans","Les armées musulmanes franchissent le détroit de Gibraltar et conquièrent l’Espagne, qui devient al-Andalus.","⚔️");
E("5-2",0,732,"732","Bataille de Poitiers","Charles Martel arrête près de Poitiers une expédition musulmane venue d’al-Andalus.","⚔️");
E("5-2",0,762,"762","Fondation de Bagdad par les Abbassides","Le calife abbasside al-Mansur fonde Bagdad, qui devient une grande capitale de savoir et de commerce.","🕌");
E("5-2",1,1095.9,"1095","Le pape Urbain II appelle à la croisade","Au concile de Clermont, Urbain II appelle les chrétiens à partir délivrer Jérusalem : début des croisades.","✝️");
E("5-2",0,1099.54,"1099","Les croisés prennent Jérusalem","Les croisés prennent Jérusalem après un siège et massacrent une grande partie des habitants.","⚔️");
E("5-2",0,1187.75,"1187","Saladin reprend Jérusalem","Le sultan Saladin reprend Jérusalem aux croisés.","⚔️");
E("5-2",1,1258.1,"1258","Prise de Bagdad par les Mongols","Les Mongols détruisent Bagdad et tuent le calife : c’est la fin du califat abbasside.","🔥");

E("5-3",0,910,"910","Fondation de l’abbaye de Cluny","Le duc d’Aquitaine fonde Cluny ; l’abbaye devient la tête d’un immense réseau de monastères.","⛪");
E("5-3",0,989,"989","Paix de Dieu : l’Église veut limiter la violence des seigneurs","Réunie en concile, l’Église protège les paysans, les clercs et leurs biens contre les violences des chevaliers.","🕊️");
E("5-3",0,[1000,1099],"XIe siècle","Multiplication des châteaux forts en pierre","Les seigneurs remplacent leurs tours en bois par des châteaux en pierre, symboles de leur pouvoir sur les paysans.","🏰");
E("5-3",0,1098,"1098","Fondation de l’abbaye de Cîteaux","Des moines fondent Cîteaux pour revenir à une vie simple et pauvre : c’est la naissance de l’ordre cistercien.","⛪");

E("5-4",1,1163,"1163","Début de la construction de Notre-Dame de Paris","Notre-Dame de Paris est construite dans le style gothique ; le chantier dure près de deux siècles.","⛪");
E("5-4",0,[1200,1215],"vers 1200","Naissance de l’université de Paris","Maîtres et étudiants de Paris s’organisent en université, reconnue par le roi et le pape.","🎓");
E("5-4",1,[1347.8,1352],"1347–1352","La Peste noire frappe l’Europe","Arrivée par les navires de commerce, la peste tue environ un tiers des Européens.","🦠");
E("5-4",0,1358,"1358","Révolte d’Étienne Marcel à Paris","Le prévôt des marchands Étienne Marcel se révolte contre le pouvoir royal ; il est tué la même année.","✊");

E("5-5",1,987,"987","Hugues Capet devient roi : début des Capétiens","Les grands du royaume élisent Hugues Capet roi : c’est le début de la dynastie des Capétiens.","👑");
E("5-5",1,1214.57,"1214","Victoire de Philippe Auguste à Bouvines","Philippe Auguste bat l’empereur germanique et ses alliés : le prestige du roi de France grandit.","⚔️");
E("5-5",0,1226,"1226","Louis IX (Saint Louis) devient roi","Louis IX devient roi à 12 ans ; il est resté célèbre pour sa piété et sa justice.","👑");
E("5-5",0,1302,"1302","Philippe le Bel réunit les premiers états généraux","En conflit avec le pape, Philippe le Bel réunit des représentants du clergé, de la noblesse et des villes.","🏛️");
E("5-5",0,1337,"1337","Début de la guerre de Cent Ans","Le roi d’Angleterre réclame la couronne de France : début d’une longue guerre entre les deux royaumes.","⚔️");
E("5-5",1,1429,"1429","Jeanne d’Arc délivre Orléans","Jeanne d’Arc délivre Orléans, assiégée par les Anglais, puis fait sacrer Charles VII à Reims.","🛡️");
E("5-5",0,1453.54,"1453","Fin de la guerre de Cent Ans","Après la victoire française de Castillon, les Anglais ne gardent plus que Calais.","⚔️");

E("5-6",1,1492.78,"1492","Christophe Colomb atteint l’Amérique","Cherchant une route vers l’Asie par l’ouest, Colomb atteint les Antilles pour le compte de l’Espagne.","⛵");
E("5-6",0,1498,"1498","Vasco de Gama atteint l’Inde par la mer","Le Portugais Vasco de Gama contourne l’Afrique et atteint l’Inde : une route maritime des épices s’ouvre.","⛵");
E("5-6",1,1519.49,"1519","Charles Quint élu empereur","Déjà roi d’Espagne, Charles Quint est élu empereur : il règne sur un immense empire en Europe et en Amérique.","👑");
E("5-6",0,[1519.7,1522.7],"1519–1522","Premier tour du monde (expédition de Magellan et Elcano)","Magellan est tué aux Philippines en 1521 ; Elcano ramène le dernier navire en Espagne et achève le premier tour du monde.","🌍");
E("5-6",0,1520.73,"1520","Soliman le Magnifique devient sultan","Soliman le Magnifique devient sultan : sous son règne, l’Empire ottoman atteint son apogée.","👑");
E("5-6",0,1521.62,"1521","Cortés détruit l’Empire aztèque","Cortés et ses alliés amérindiens prennent Tenochtitlan, la capitale des Aztèques.","⚔️");
E("5-6",0,1529.75,"1529","Soliman assiège Vienne","Soliman assiège Vienne sans réussir à la prendre : Ottomans et Habsbourg sont rivaux.","⚔️");
E("5-6",0,1550,"1550","Controverse de Valladolid","Débat en Espagne sur les Amérindiens : Las Casas défend qu’ils sont des êtres humains à part entière.","⚖️");

E("5-7",1,[1452,1455],"vers 1455","Gutenberg imprime la Bible","Gutenberg met au point l’imprimerie à caractères mobiles : les livres et les idées se diffusent plus vite.","📖");
E("5-7",1,1517.83,"1517","Luther publie ses 95 thèses : début de la Réforme","Luther critique la vente des indulgences par l’Église : c’est le début de la Réforme protestante.","📜");
E("5-7",0,1536,"1536","Calvin publie L’Institution de la religion chrétienne","Calvin expose sa doctrine protestante ; Genève devient un grand foyer de la Réforme.","📖");
E("5-7",0,1543,"1543","Copernic : la Terre tourne autour du Soleil","Copernic affirme que la Terre tourne autour du Soleil, contre l’idée héritée de l’Antiquité.","🔭");
E("5-7",0,[1545.95,1563.92],"1545–1563","Concile de Trente : la Réforme catholique","L’Église catholique réaffirme ses dogmes et réforme son clergé pour répondre aux protestants.","⛪");
E("5-7",1,1572.65,"1572","Massacre de la Saint-Barthélemy","Le 24 août, des milliers de protestants sont massacrés à Paris, puis en province.","🗡️");
E("5-7",1,1598.3,"1598","Édit de Nantes signé par Henri IV","Henri IV accorde la liberté de culte aux protestants : c’est la fin des guerres de Religion.","🕊️");

E("5-8",1,1515.7,"1515","François Ier vainqueur à Marignan","Jeune roi, François Ier remporte la bataille de Marignan en Italie.","⚔️");
E("5-8",0,1539.6,"1539","Ordonnance de Villers-Cotterêts : le français dans les actes officiels","François Ier impose le français, au lieu du latin, dans les actes de justice et d’administration.","📜");
E("5-8",0,1610.37,"1610","Assassinat d’Henri IV","Henri IV est assassiné par Ravaillac, un catholique fanatique.","🗡️");
E("5-8",0,1661.2,"1661","Début du règne personnel de Louis XIV","À la mort de Mazarin, Louis XIV décide de gouverner seul, sans Premier ministre : c’est la monarchie absolue.","☀️");
E("5-8",1,1682.35,"1682","Louis XIV s’installe à Versailles","Louis XIV installe la cour et le gouvernement à Versailles, vitrine de la monarchie absolue.","🏰");
E("5-8",0,1685.8,"1685","Louis XIV révoque l’édit de Nantes","Par l’édit de Fontainebleau, Louis XIV interdit le protestantisme ; beaucoup de protestants s’exilent.","📜");
E("5-8",0,1715.67,"1715","Mort de Louis XIV","Louis XIV meurt après 72 ans de règne ; son arrière-petit-fils Louis XV lui succède.","👑");

/* ---------- 4e ---------- */
E("4-1",0,1664,"1664","Création de la Compagnie des Indes orientales","Colbert crée la Compagnie des Indes orientales pour développer le commerce maritime français.","⛵");
E("4-1",1,1685.2,"1685","Le Code noir réglemente l’esclavage","Cet édit de Louis XIV fixe le statut des esclaves des colonies, considérés comme des biens meubles.","⛓️");
E("4-1",0,1763,"1763","Traité de Paris : la France perd le Canada","Après la guerre de Sept Ans, la France cède le Canada à la Grande-Bretagne.","🗺️");
E("4-1",0,1791.64,"1791","Révolte des esclaves à Saint-Domingue","Les esclaves de Saint-Domingue se soulèvent ; leur révolte mène à l’indépendance d’Haïti en 1804.","✊");
E("4-1",1,1794.09,"1794","Première abolition de l’esclavage","La Convention abolit l’esclavage dans les colonies ; Napoléon le rétablira en 1802.","🔓");
E("4-1",0,1807,"1807","Le Royaume-Uni abolit la traite","Sous la pression des abolitionnistes, le Parlement britannique interdit la traite des esclaves.","🔓");

E("4-2",0,1748,"1748","Montesquieu publie De l’esprit des lois","Montesquieu défend la séparation des pouvoirs : législatif, exécutif et judiciaire.","📖");
E("4-2",1,1751,"1751","Début de la publication de l’Encyclopédie","Diderot et d’Alembert lancent l’Encyclopédie pour diffuser les savoirs et les idées des Lumières.","📚");
E("4-2",0,1759,"1759","Voltaire publie Candide","Dans ce conte philosophique, Voltaire critique l’intolérance, la guerre et l’esclavage.","📖");
E("4-2",0,1762,"1762","Rousseau publie Du contrat social","Rousseau affirme que le pouvoir vient du peuple : c’est la souveraineté populaire.","📖");
E("4-2",1,1776.5,"1776","Déclaration d’indépendance des États-Unis","Le 4 juillet, les treize colonies proclament leur indépendance de la Grande-Bretagne.","📜");

E("4-3",0,1789.34,"5 mai 1789","Ouverture des états généraux","Louis XVI réunit les états généraux à Versailles pour résoudre la crise financière du royaume.","🏛️");
E("4-3",1,1789.53,"14 juillet 1789","Prise de la Bastille","Les Parisiens prennent la Bastille, prison royale symbole de l’arbitraire ; le 14 juillet deviendra la fête nationale.","🏰");
E("4-3",0,1789.59,"4 août 1789","Abolition des privilèges","Dans la nuit du 4 août, les députés abolissent les privilèges de la noblesse et du clergé.","⚖️");
E("4-3",1,1789.65,"26 août 1789","Déclaration des droits de l’homme et du citoyen","La Déclaration proclame : « Les hommes naissent et demeurent libres et égaux en droits. »","📜");
E("4-3",1,[1792.67,1792.75],"septembre 1792","Proclamation de la République","Après la chute du roi le 10 août, la Convention abolit la monarchie et proclame la République.","🗳️");
E("4-3",0,1793.05,"21 janvier 1793","Exécution de Louis XVI","Jugé pour trahison par la Convention, Louis XVI est guillotiné.","⚖️");
E("4-3",0,[1793.7,1794.57],"1793–1794","La Terreur","Pour défendre la République, le gouvernement révolutionnaire fait exécuter des milliers de suspects.","⚖️");
E("4-3",0,1799.85,"1799","Coup d’État de Bonaparte (18 Brumaire)","Le général Bonaparte prend le pouvoir par un coup d’État : c’est la fin de la Révolution.","🗡️");
E("4-3",0,1804.22,"mars 1804","Le Code civil","Le Code civil fixe les règles de la vie quotidienne (famille, propriété) ; modifié, il est toujours en vigueur.","📜");
E("4-3",1,1804.92,"décembre 1804","Sacre de Napoléon Ier","Bonaparte se sacre empereur à Notre-Dame de Paris sous le nom de Napoléon Ier.","👑");
E("4-3",1,1815.46,"1815","Défaite de Napoléon à Waterloo","Battu en Belgique par les Britanniques et les Prussiens, Napoléon abdique définitivement.","⚔️");

E("4-4",1,1769,"1769","Machine à vapeur perfectionnée par James Watt","Watt améliore la machine à vapeur, qui va faire tourner les usines : c’est le début de l’industrialisation.","🚂");
E("4-4",0,1825,"1825","Première ligne de chemin de fer (Angleterre)","La première ligne de chemin de fer ouvre en Angleterre, berceau de la révolution industrielle.","🚂");
E("4-4",0,1841,"1841","Loi limitant le travail des enfants en France","La loi interdit le travail en usine des enfants de moins de 8 ans.","🧒");
E("4-4",0,[1848.1,1848.2],"1848","Marx et Engels publient le Manifeste du parti communiste","Marx et Engels appellent les ouvriers de tous les pays à s’unir contre la bourgeoisie.","📕");
E("4-4",0,1864,"1864","Droit de grève en France","Sous Napoléon III, la grève n’est plus un délit : les ouvriers peuvent cesser le travail pour se défendre.","✊");
E("4-4",0,1884.22,"1884","Les syndicats sont autorisés en France","La loi Waldeck-Rousseau autorise les syndicats ouvriers.","✊");
E("4-4",1,1889,"1889","Exposition universelle de Paris : la tour Eiffel","La tour Eiffel est construite pour l’Exposition universelle : elle célèbre l’industrie et le progrès technique.","🗼");
E("4-4",0,1895,"1895","Création de la CGT","Les syndicats ouvriers se regroupent dans la CGT, la Confédération générale du travail.","✊");

E("4-5",1,1830.43,"juillet 1830","Prise d’Alger : début de la conquête de l’Algérie","Débarquée en juin, l’armée française obtient la capitulation d’Alger le 5 juillet ; la conquête de l’Algérie dure ensuite plusieurs décennies.","⚔️");
E("4-5",1,1848.32,"avril 1848","Abolition définitive de l’esclavage (Schœlcher)","Grâce à Victor Schœlcher, la IIe République abolit définitivement l’esclavage dans les colonies.","🔓");
E("4-5",0,[1884.87,1885.15],"1884–1885","Conférence de Berlin : partage de l’Afrique","Réunies à Berlin, les puissances européennes fixent les règles du partage de l’Afrique.","🗺️");
E("4-5",0,1887,"1887","Création de l’Indochine française","La France regroupe ses possessions d’Asie du Sud-Est dans l’Union indochinoise.","🗺️");
E("4-5",0,1896,"1896","Madagascar devient une colonie française","Après une expédition militaire, Madagascar devient une colonie française.","🗺️");
E("4-5",0,1931,"1931","Exposition coloniale à Paris","L’Exposition coloniale de Vincennes vante l’empire français, alors à son apogée.","🌍");

E("4-6",0,1815.52,"juillet 1815","Seconde Restauration : retour de Louis XVIII","Après Waterloo, Louis XVIII revient ; selon la Charte de 1814, seuls les hommes les plus riches peuvent voter (suffrage censitaire).","👑");
E("4-6",0,1830.57,"fin juillet 1830","Les Trois Glorieuses chassent Charles X","Du 27 au 29 juillet, Paris se révolte et chasse Charles X ; le 9 août, Louis-Philippe devient « roi des Français ».","🔥");
E("4-6",1,1848.17,"mars 1848","Suffrage universel masculin","La révolution de février 1848 proclame la IIe République, qui instaure le suffrage universel masculin.","🗳️");
E("4-6",0,1848.94,"décembre 1848","Louis-Napoléon Bonaparte élu président","Neveu de Napoléon Ier, Louis-Napoléon Bonaparte devient le premier président élu au suffrage universel.","🗳️");
E("4-6",0,1851.92,"1851","Coup d’État de Louis-Napoléon Bonaparte","Ne pouvant pas se représenter, le président prend tous les pouvoirs par un coup d’État, le 2 décembre.","🗡️");
E("4-6",1,1852.92,"1852","Napoléon III proclamé empereur : le Second Empire","Un plébiscite rétablit l’Empire : Louis-Napoléon Bonaparte devient l’empereur Napoléon III.","👑");

E("4-7",1,1870.68,"4 septembre 1870","Proclamation de la IIIe République","Après la défaite de Sedan contre la Prusse, les républicains proclament la République à Paris.","🗳️");
E("4-7",0,[1871.21,1871.4],"1871","La Commune de Paris","Les Parisiens se soulèvent et forment la Commune, écrasée lors de la « Semaine sanglante ».","🔥");
E("4-7",0,1879.12,"1879","La Marseillaise devient l’hymne national","La République adopte La Marseillaise, chant de la Révolution, comme hymne national.","🎵");
E("4-7",0,1880.5,"1880","Le 14 juillet devient fête nationale","Le 14 juillet devient fête nationale, en souvenir de 1789.","🎆");
E("4-7",1,[1881.45,1882.25],"1881–1882","Lois Ferry : école gratuite, laïque et obligatoire","Jules Ferry rend l’école primaire gratuite (1881), puis obligatoire et laïque (1882), pour les filles comme pour les garçons.","🏫");
E("4-7",0,1881.57,"juillet 1881","Loi sur la liberté de la presse","Cette loi garantit la liberté de la presse, une liberté fondamentale de la République.","📰");
E("4-7",0,1898.04,"1898","Zola publie « J’accuse… ! » (affaire Dreyfus)","Zola défend le capitaine Dreyfus, condamné à tort parce que juif ; l’affaire divise la France.","📰");
E("4-7",1,1905.94,"1905","Loi de séparation des Églises et de l’État","L’État ne reconnaît et ne finance plus aucune religion : c’est la laïcité.","⚖️");

E("4-8",0,1880.96,"décembre 1880","Loi Camille Sée : lycées publics de jeunes filles","La loi Camille Sée crée des lycées publics pour les jeunes filles.","🎓");
E("4-8",0,1884.56,"juillet 1884","Rétablissement du divorce","La loi Naquet rétablit le divorce, qui avait été supprimé en 1816.","⚖️");
E("4-8",1,1903.9,"1903","Marie Curie, première femme prix Nobel","Marie Curie reçoit le prix Nobel de physique pour ses recherches sur la radioactivité.","🔬");
E("4-8",0,1907.5,"1907","Les femmes mariées peuvent disposer de leur salaire","Les femmes mariées obtiennent le droit de disposer librement de leur salaire.","💶");

/* ---------- 3e ---------- */
E("3-1",1,1914.57,"28 juillet 1914","Début de la Première Guerre mondiale","Après l’assassinat de l’archiduc François-Ferdinand à Sarajevo, l’Autriche-Hongrie déclare la guerre à la Serbie le 28 juillet : le jeu des alliances entraîne l’Europe dans la guerre début août.","💥");
E("3-1",0,1914.7,"septembre 1914","Bataille de la Marne","Les Français arrêtent l’avancée allemande sur la Marne : la guerre de mouvement s’achève.","⚔️");
E("3-1",1,1915.31,"1915","Génocide des Arméniens","Le gouvernement ottoman organise l’extermination des Arméniens : environ 1,2 million de morts.","🕯️");
E("3-1",1,[1916.14,1916.96],"1916","Bataille de Verdun","Bataille de près de dix mois : environ 300 000 soldats français et allemands y meurent.","💥");
E("3-1",0,[1916.5,1916.88],"juillet–nov. 1916","Bataille de la Somme","Offensive franco-britannique sur la Somme : plus d’un million de soldats tués ou blessés.","💥");
E("3-1",0,1917.26,"avril 1917","Les États-Unis entrent en guerre","Les États-Unis entrent en guerre aux côtés de la France et du Royaume-Uni.","🚢");
E("3-1",1,1918.86,"11 novembre 1918","Armistice de Rethondes","L’Allemagne signe l’armistice à Rethondes : les combats s’arrêtent.","🕊️");
E("3-1",0,1919.49,"juin 1919","Traité de Versailles","Le traité impose de lourdes conditions à l’Allemagne, jugée responsable de la guerre.","📜");

E("3-2",1,1917.82,"octobre 1917","Révolution bolchevique en Russie","Lénine et les bolcheviks prennent le pouvoir en Russie et installent un régime communiste.","🚩");
E("3-2",0,1922.82,"octobre 1922","Mussolini prend le pouvoir en Italie","Après la « marche sur Rome », Mussolini devient chef du gouvernement et installe le fascisme.","⚫");
E("3-2",0,1922.99,"décembre 1922","Création de l’URSS","La Russie et d’autres républiques soviétiques forment l’Union des républiques socialistes soviétiques.","🚩");
E("3-2",1,1924.06,"1924","Mort de Lénine : Staline s’impose peu à peu","Après la mort de Lénine, Staline élimine ses rivaux ; à la fin des années 1920, il est le seul maître de l’URSS.","🚩");
E("3-2",0,1929.81,"octobre 1929","Krach boursier de Wall Street","Le krach de la Bourse de New York déclenche une grave crise économique mondiale.","📉");
E("3-2",0,[1932.5,1933.5],"1932–1933","Famine organisée en Ukraine (Holodomor)","La collectivisation forcée imposée par Staline provoque une famine qui tue des millions d’Ukrainiens.","🕯️");
E("3-2",1,1933.08,"janvier 1933","Hitler devient chancelier","Hitler est nommé chancelier ; en quelques mois, il installe une dictature nazie.","⚫");
E("3-2",0,1934.1,"6 février 1934","Émeute antiparlementaire à Paris","Des ligues d’extrême droite manifestent violemment contre le régime parlementaire.","✊");
E("3-2",0,1935.7,"1935","Lois antisémites de Nuremberg","Les lois de Nuremberg privent les Juifs allemands de la citoyenneté.","🕯️");
E("3-2",1,1936.4,"1936","Le Front populaire au pouvoir en France","Le Front populaire de Léon Blum accorde les congés payés et la semaine de 40 heures.","🏖️");
E("3-2",0,[1936.6,1938.9],"1936–1938","La Grande Terreur en URSS","Staline fait arrêter et exécuter des centaines de milliers de personnes accusées d’être des « ennemis ».","🕯️");

E("3-3",1,1939.67,"1er septembre 1939","L’Allemagne envahit la Pologne","L’Allemagne envahit la Pologne ; le Royaume-Uni et la France lui déclarent la guerre.","💥");
E("3-3",0,1941.47,"juin 1941","L’Allemagne attaque l’URSS","Hitler lance l’opération Barbarossa contre l’URSS : à l’Est commence une guerre d’anéantissement.","⚔️");
E("3-3",0,1941.93,"décembre 1941","Pearl Harbor : les États-Unis entrent en guerre","Le Japon attaque la flotte américaine à Pearl Harbor : les États-Unis entrent en guerre.","✈️");
E("3-3",0,1942.05,"janvier 1942","Conférence de Wannsee","Des dirigeants nazis organisent la « solution finale », l’extermination des Juifs d’Europe.","🕯️");
E("3-3",1,[1942.6,1943.09],"1942–1943","Bataille de Stalingrad","La défaite allemande à Stalingrad est un tournant : l’Armée rouge commence à avancer vers l’ouest.","❄️");
E("3-3",1,1944.43,"6 juin 1944","Débarquement en Normandie","Les Alliés débarquent en Normandie : c’est le début de la libération de l’Europe de l’Ouest.","🚢");
E("3-3",0,1945.07,"janvier 1945","Libération du camp d’Auschwitz","L’Armée rouge découvre Auschwitz-Birkenau, le plus grand centre de mise à mort nazi.","🕯️");
E("3-3",1,1945.35,"8 mai 1945","Capitulation de l’Allemagne","L’Allemagne nazie capitule sans conditions : la guerre est finie en Europe.","🕊️");
E("3-3",0,1945.6,"août 1945","Bombes atomiques sur Hiroshima et Nagasaki","Les États-Unis lancent deux bombes atomiques sur le Japon, qui capitule le 2 septembre.","☢️");

E("3-4",1,1940.46,"18 juin 1940","Appel du général de Gaulle","Depuis Londres, à la radio, de Gaulle appelle à refuser la défaite et à continuer le combat.","📻");
E("3-4",0,1940.47,"22 juin 1940","Signature de l’armistice","Pétain signe l’armistice avec l’Allemagne : une partie de la France est occupée.","📜");
E("3-4",0,1940.52,"10 juillet 1940","Pétain reçoit les pleins pouvoirs","Les parlementaires votent les pleins pouvoirs à Pétain : fin de la IIIe République, début du régime de Vichy.","🏛️");
E("3-4",0,1940.76,"octobre 1940","Premier statut des Juifs","Sans que l’Allemagne le demande, Vichy exclut les Juifs de nombreuses professions.","🕯️");
E("3-4",1,1942.54,"juillet 1942","Rafle du Vél d’Hiv","La police française arrête plus de 13 000 Juifs à Paris ; ils sont ensuite déportés vers Auschwitz.","🕯️");
E("3-4",0,1943.4,"mai 1943","Création du Conseil national de la Résistance","Jean Moulin unifie les mouvements de la Résistance intérieure au sein du CNR.","🤝");
E("3-4",1,1944.65,"août 1944","Libération de Paris","Paris est libéré par la 2e DB du général Leclerc et par les résistants.","🕊️");

E("3-5",1,1947.62,"1947","Indépendance de l’Inde","L’Inde obtient son indépendance du Royaume-Uni ; le Pakistan est créé au même moment.","🌍");
E("3-5",0,1954.35,"mai 1954","Défaite française à Diên Biên Phu","La défaite de Diên Biên Phu met fin à la guerre d’Indochine.","⚔️");
E("3-5",1,1954.83,"novembre 1954","Début de la guerre d’Algérie","Le FLN lance une série d’attentats le 1er novembre : c’est le début de la guerre d’Algérie.","💥");
E("3-5",0,1955.3,"1955","Conférence de Bandung","Des pays d’Asie et d’Afrique se réunissent à Bandung et condamnent le colonialisme.","🤝");
E("3-5",0,1960.5,"1960","Indépendance de la plupart des colonies françaises d’Afrique","La plupart des colonies françaises d’Afrique subsaharienne et Madagascar deviennent indépendantes.","🌍");
E("3-5",1,1962.5,"juillet 1962","Indépendance de l’Algérie","Après les accords d’Évian, l’Algérie devient indépendante.","🌍");

E("3-6",0,1947.2,"mars 1947","Doctrine Truman : début de la guerre froide","Truman annonce que les États-Unis aideront les pays menacés par le communisme : la guerre froide commence.","🛡️");
E("3-6",0,1947.43,"juin 1947","Plan Marshall","Les États-Unis proposent une aide économique massive pour reconstruire l’Europe.","💵");
E("3-6",0,[1948.48,1949.36],"1948–1949","Blocus de Berlin","Staline bloque Berlin-Ouest ; les Américains ravitaillent la ville par un pont aérien.","✈️");
E("3-6",0,1949.26,"avril 1949","Création de l’OTAN","Les États-Unis et leurs alliés d’Europe de l’Ouest créent une alliance militaire : l’OTAN.","🤝");
E("3-6",0,[1950.48,1953.57],"1950–1953","Guerre de Corée","La Corée du Nord communiste envahit le Sud : c’est la première guerre « chaude » de la guerre froide.","⚔️");
E("3-6",1,1961.62,"1961","Construction du mur de Berlin","La RDA construit un mur pour empêcher ses habitants de fuir vers Berlin-Ouest.","🧱");
E("3-6",1,[1962.79,1962.83],"octobre 1962","Crise des missiles de Cuba","L’URSS installe des missiles nucléaires à Cuba : le monde frôle la guerre nucléaire.","🚀");
E("3-6",1,1989.86,"9 novembre 1989","Chute du mur de Berlin","Sous la pression des Allemands de l’Est, le mur tombe : c’est la fin du rideau de fer.","🧱");
E("3-6",1,1991.98,"décembre 1991","Fin de l’URSS","Gorbatchev démissionne et l’URSS disparaît : c’est la fin de la guerre froide.","🚩");

E("3-7",0,1951.3,"1951","Création de la CECA","Six pays mettent en commun leur charbon et leur acier pour rendre une nouvelle guerre impossible.","🤝");
E("3-7",1,1957.23,"1957","Traité de Rome : naissance de la CEE","Les six pays de la CECA créent la Communauté économique européenne et un marché commun.","🤝");
E("3-7",0,1979.45,"1979","Première élection du Parlement européen au suffrage universel","Les citoyens européens élisent pour la première fois leurs députés européens.","🗳️");
E("3-7",1,1992.1,"1992","Traité de Maastricht : naissance de l’Union européenne","Le traité de Maastricht crée l’Union européenne et prévoit une monnaie unique.","🤝");
E("3-7",1,2002,"2002","L’euro devient la monnaie de 12 pays","Les pièces et les billets en euros entrent en circulation dans 12 pays.","💶");
E("3-7",0,2004.33,"2004","Grand élargissement de l’UE à l’Est","Dix nouveaux pays, surtout d’Europe de l’Est, entrent dans l’Union européenne.","🤝");
E("3-7",0,2020.08,"2020","Le Royaume-Uni quitte l’UE (Brexit)","Après le référendum de 2016, le Royaume-Uni quitte l’Union européenne le 31 janvier 2020.","🚪");

E("3-8",0,[1990.6,1991.16],"1990–1991","Guerre du Golfe","L’Irak envahit le Koweït ; une coalition menée par les États-Unis le libère.","⚔️");
E("3-8",0,[1991.5,1995.9],"1991–1995","Guerres de Croatie et de Bosnie (ex-Yougoslavie)","L’éclatement de la Yougoslavie entraîne des guerres et des massacres, comme à Srebrenica en 1995.","⚔️");
E("3-8",1,1994.3,"1994","Génocide des Tutsi au Rwanda","Environ 800 000 Tutsi et Hutu opposés au génocide sont massacrés en trois mois.","🕯️");
E("3-8",1,2001.7,"11 septembre 2001","Attentats contre les États-Unis","Al-Qaïda lance des avions contre les tours de New York et le Pentagone : près de 3 000 morts.","💥");
E("3-8",0,2003.22,"2003","Les États-Unis envahissent l’Irak","Les États-Unis renversent Saddam Hussein, sans l’accord de l’ONU.","⚔️");
E("3-8",0,[2010.96,2011.9],"2011","Printemps arabes","Des révoltes populaires renversent plusieurs dictateurs (Tunisie, Égypte, Libye) ; la Syrie bascule dans la guerre.","✊");
E("3-8",0,2014.2,"2014","La Russie annexe la Crimée","La Russie annexe la Crimée, territoire ukrainien, en violation du droit international.","🗺️");
E("3-8",0,2022.15,"février 2022","La Russie envahit l’Ukraine","L’armée russe envahit l’Ukraine : une guerre de grande ampleur revient en Europe.","⚔️");

E("3-9",1,1944.3,"avril 1944","Droit de vote des femmes en France","Le Gouvernement provisoire accorde aux femmes le droit de voter et d’être élues.","🗳️");
E("3-9",0,1945.04,"janvier 1945","Nationalisation de Renault","Accusé de collaboration, Louis Renault voit son entreprise nationalisée.","🏭");
E("3-9",0,1945.32,"avril 1945","Les Françaises votent pour la première fois","Les Françaises votent pour la première fois, aux élections municipales.","🗳️");
E("3-9",1,1945.76,"octobre 1945","Création de la Sécurité sociale","La Sécurité sociale protège les salariés contre la maladie, la vieillesse et les accidents du travail.","🏥");
E("3-9",0,1946.82,"octobre 1946","Constitution de la IVe République","Les Français adoptent par référendum la Constitution de la IVe République.","📜");

E("3-10",1,1958.76,"octobre 1958","Constitution de la Ve République","Rédigée pour le général de Gaulle, la Constitution renforce le pouvoir du président.","📜");
E("3-10",0,1962.82,"octobre 1962","Référendum : élection du président au suffrage universel direct","Par référendum, les Français approuvent l’élection du président au suffrage universel direct.","🗳️");
E("3-10",0,1965.96,"décembre 1965","De Gaulle réélu au suffrage universel direct","Pour la première fois depuis 1848, le président est élu au suffrage universel direct : de Gaulle est réélu.","🗳️");
E("3-10",1,[1968.34,1968.45],"mai 1968","Crise de mai 1968","Révolte étudiante puis grève générale : une partie de la société réclame plus de libertés.","📢");
E("3-10",0,1969.32,"avril 1969","Démission du général de Gaulle","Désavoué lors d’un référendum, le général de Gaulle démissionne.","🚪");
E("3-10",0,1974.38,"mai 1974","Valéry Giscard d’Estaing élu président","Valéry Giscard d’Estaing est élu ; il modernise la société (majorité à 18 ans, loi Veil).","🗳️");
E("3-10",1,1981.36,"mai 1981","Alternance : François Mitterrand élu président","Pour la première fois sous la Ve République, la gauche arrive au pouvoir : c’est l’alternance.","🗳️");
E("3-10",0,1981.77,"octobre 1981","Abolition de la peine de mort","À l’initiative du ministre Robert Badinter, la peine de mort est abolie.","⚖️");
E("3-10",0,1986.21,"1986","Première cohabitation","Le président Mitterrand (gauche) gouverne avec un Premier ministre de droite, Jacques Chirac.","🤝");
E("3-10",0,2000.73,"2000","Référendum sur le quinquennat","Les Français réduisent la durée du mandat présidentiel de 7 à 5 ans.","🗳️");

E("3-11",0,1963.46,"1963","Premier hypermarché en France","Carrefour ouvre le premier hypermarché : c’est un symbole de la société de consommation.","🛒");
E("3-11",0,1965.53,"1965","Les femmes mariées peuvent travailler sans l’autorisation de leur mari","Les femmes mariées peuvent travailler et ouvrir un compte bancaire sans l’autorisation de leur mari.","💼");
E("3-11",0,1967.97,"1967","Loi Neuwirth : contraception autorisée","La loi Neuwirth autorise la contraception, notamment la pilule.","💊");
E("3-11",1,1973.8,"1973","Premier choc pétrolier : fin des Trente Glorieuses","La hausse brutale du prix du pétrole provoque une crise : le chômage et l’inflation augmentent.","🛢️");
E("3-11",0,1974.51,"juillet 1974","Majorité abaissée à 18 ans","Les jeunes deviennent majeurs à 18 ans, au lieu de 21 ans.","🎂");
E("3-11",1,1975.04,"janvier 1975","Loi Veil : l’IVG autorisée sous conditions","Défendue par la ministre Simone Veil, la loi autorise l’interruption volontaire de grossesse.","⚖️");
E("3-11",0,1975.54,"juillet 1975","Divorce par consentement mutuel","Le divorce devient possible par simple accord entre les époux.","⚖️");

/* =====================================================================
   2 bis. CARTES « PÉRIODE »
   P(chapitre, facile?, [début, fin], dates affichées, nom de la période, explication, pictogramme)
   Début flou (« XVe siècle », « vers 1896 ») : mettre le début de la fourchette (1400, 1890),
   pour que la bande englobe tous les événements que l’étiquette laisse attendre.
   ===================================================================== */
function P(c,easy,d,label,txt,ex,icon){ E(c,easy,d,label,txt,ex,icon); EVENTS[EVENTS.length-1].period=true; }

P("6-1",1,[-3300000,-10000],"de ~3 millions d’années à ~10 000 av. J.-C.","Le Paléolithique","La plus longue période de l’histoire humaine : elle commence avec les premiers outils de pierre ; les humains sont chasseurs-cueilleurs et nomades.","🦴");
P("6-2",1,[-10000,-3000],"vers 10 000 – vers 3000 av. J.-C.","Le Néolithique","Les humains pratiquent l’agriculture et l’élevage et vivent dans des villages : ils deviennent sédentaires.","🌾");
P("6-3",1,[-3300,476],"3300 av. J.-C. – 476 ap. J.-C.","L’Antiquité","De l’invention de l’écriture à la fin de l’Empire romain d’Occident.","🏛️");
P("6-4",0,[-500,-404],"Ve siècle av. J.-C.","L’âge d’or d’Athènes (Périclès)","Sous Périclès, Athènes domine le monde grec : démocratie, Parthénon, théâtre et philosophie.","🏛️");
P("6-5",0,[-509,-27],"509 – 27 av. J.-C.","La République romaine","Rome est dirigée par des magistrats élus et par le Sénat ; elle conquiert toute la Méditerranée.","🏛️");
P("6-7",1,[-27,476],"27 av. J.-C. – 476 ap. J.-C.","L’Empire romain","D’Auguste à 476, Rome est dirigée par des empereurs ; en 476 l’Empire disparaît en Occident, mais il dure encore mille ans en Orient (Byzance).","🏛️");
P("6-7",0,[-27,180],"27 av. J.-C. – IIe siècle","La paix romaine (Pax Romana)","Deux siècles de paix relative à l’intérieur de l’Empire, qui favorisent le commerce et la romanisation.","🕊️");
P("6-9",0,[-206,220],"206 av. J.-C. – 220 ap. J.-C.","La Chine des Han","L’empire Han unifie la Chine pendant quatre siècles, à la même époque que l’Empire romain.","🐉");

P("5-1",1,[476,1492],"476 – 1492","Le Moyen Âge","De la fin de l’Empire romain d’Occident à l’arrivée de Colomb en Amérique : environ mille ans.","🏰");
P("5-1",0,[800,888],"800 – 888","L’Empire carolingien","Charlemagne et ses successeurs dirigent un grand empire, partagé en 843 puis divisé.","👑");
P("5-2",0,[750,1258],"750 – 1258","Le califat abbasside de Bagdad","Les califes abbassides règnent depuis Bagdad, grand centre de savoir, jusqu’à la conquête mongole.","🕌");
P("5-2",1,[1095.9,1291],"1095 – 1291","Les croisades","Les chrétiens d’Occident lancent plusieurs expéditions vers la Terre sainte ; Acre, la dernière ville croisée, tombe en 1291.","⚔️");
P("5-3",1,[1000,1300],"XIe – XIIIe siècle","Les grands défrichements","La population augmente : les paysans défrichent forêts et marais pour cultiver de nouvelles terres.","🌳");
P("5-3",1,[1000,1199],"XIe – XIIe siècle","L’art roman","Murs épais, petites fenêtres, voûtes en berceau : les églises romanes se multiplient, portées par les monastères comme Cluny.","⛪");
P("5-3",1,[1100,1599],"XIIe – XVIe siècle","L’art gothique","Croisées d’ogives et arcs-boutants permettent des cathédrales très hautes, éclairées par de grands vitraux.","🪟");
P("5-4",0,[1100,1300],"XIIe – XIIIe siècle","L’essor des villes et du commerce","Le commerce se développe, les villes grandissent et obtiennent des libertés de leurs seigneurs (chartes de franchises).","⛪");
P("5-5",1,[1337,1453.54],"1337 – 1453","La guerre de Cent Ans","Plus d’un siècle de conflit, entrecoupé de trêves, entre les rois de France et d’Angleterre.","🛡️");
P("5-6",1,[1492.78,1789.5],"1492 – 1789","Les Temps modernes","Des grandes découvertes à la Révolution française.","⛵");
P("5-6",0,[1400,1600],"XVe – XVIe siècle","Les Grandes découvertes","Les navigateurs portugais puis espagnols explorent les océans et découvrent de nouvelles routes et de nouvelles terres.","⛵");
P("5-7",1,[1400,1600],"XVe – XVIe siècle","La Renaissance","Renouveau des arts et des sciences inspiré de l’Antiquité, parti d’Italie puis diffusé dans toute l’Europe.","🎨");
P("5-7",0,[1562,1598.3],"1562 – 1598","Les guerres de Religion en France","Huit guerres opposent catholiques et protestants en France, jusqu’à l’édit de Nantes.","⚔️");
P("5-8",0,[1643.37,1715.67],"1643 – 1715","Le règne de Louis XIV","Le plus long règne de l’histoire de France : 72 ans, dont 54 de règne personnel.","☀️");

P("4-1",0,[1700,1799],"XVIIIe siècle","L’apogée de la traite atlantique","Les Européens déportent des millions d’Africains vers les Amériques, surtout au XVIIIe siècle.","⛓️");
P("4-2",1,[1700,1789.34],"XVIIIe siècle","Le siècle des Lumières","Les philosophes défendent la raison, la tolérance et la liberté, et critiquent l’absolutisme.","💡");
P("4-3",1,[1789.34,1799.85],"1789 – 1799","La Révolution française","De la réunion des états généraux à la prise du pouvoir par Bonaparte.","🔥");
P("4-3",0,[1804.38,1815.47],"1804 – 1815","Le Premier Empire","Napoléon Ier gouverne en empereur et domine une grande partie de l’Europe, jusqu’à Waterloo.","👑");
P("4-4",1,[1760,1914],"fin XVIIIe – début XXe siècle","La révolution industrielle","Charbon, machine à vapeur et usines transforment l’économie et la société, d’abord en Angleterre.","🏭");
P("4-5",0,[1880,1914],"1880 – 1914","La course aux colonies","Les puissances européennes se partagent l’Afrique et une partie de l’Asie.","🗺️");
P("4-6",0,[1815.52,1848.15],"1815 – 1848","Les monarchies constitutionnelles","La Restauration (1815-1830) puis la monarchie de Juillet (1830-1848) : un roi et une Chambre élue au suffrage censitaire.","👑");
P("4-6",1,[1852.92,1870.68],"1852 – 1870","Le Second Empire","Napoléon III gouverne en empereur jusqu’à la défaite de Sedan contre la Prusse.","👑");
P("4-7",1,[1870.68,1940.52],"1870 – 1940","La IIIe République","La République s’enracine durablement en France, jusqu’à la défaite de 1940.","🗳️");
P("4-7",0,[1890,1914.57],"vers 1896 – 1914","La Belle Époque","Période d’optimisme et de progrès techniques (électricité, automobile, cinéma) avant la Grande Guerre.","🎡");

P("3-1",1,[1914.57,1918.86],"1914 – 1918","La Première Guerre mondiale","Une guerre totale qui fait environ 10 millions de morts parmi les soldats.","💥");
P("3-2",1,[1918.86,1939.67],"1918 – 1939","L’entre-deux-guerres","Entre les deux guerres mondiales : crise économique et montée des régimes totalitaires.","📉");
P("3-3",1,[1939.67,1945.67],"1939 – 1945","La Seconde Guerre mondiale","La guerre la plus meurtrière de l’histoire : plus de 60 millions de morts, dont environ 6 millions de Juifs exterminés.","💥");
P("3-4",1,[1940.52,1944.65],"1940 – 1944","Le régime de Vichy","Le régime autoritaire du maréchal Pétain collabore avec l’Allemagne nazie.","⚫");
P("3-5",1,[1945,1975],"1945 – années 1970","La décolonisation","Les peuples colonisés d’Asie puis d’Afrique obtiennent leur indépendance, parfois par la guerre.","🌍");
P("3-6",1,[1947.2,1991.98],"1947 – 1991","La guerre froide","Affrontement indirect entre les États-Unis et l’URSS, sans guerre directe entre eux.","🧱");
P("3-7",0,[1958,1993.83],"1958 – 1993","La CEE (Communauté économique européenne)","Les pays membres construisent un marché commun, jusqu’à la naissance de l’Union européenne.","🤝");
P("3-8",0,[1991.98,NOW],"depuis 1991","Le monde après la guerre froide","Après la fin de l’URSS, les États-Unis dominent, mais de nouvelles puissances et de nouveaux conflits apparaissent.","🌐");
P("3-9",0,[1946.82,1958.76],"1946 – 1958","La IVe République","Une République instable, marquée par la reconstruction et les guerres coloniales.","🗳️");
P("3-10",0,[1958.76,NOW],"depuis 1958","La Ve République","Le régime politique actuel de la France, fondé en 1958 autour du général de Gaulle.","🗳️");
P("3-11",1,[1945,1973],"1945 – 1973","Les Trente Glorieuses","Près de trente années de forte croissance économique, de plein emploi et d’essor de la consommation.","🏗️");

/* ---------- Cartes ajoutées après la comparaison avec le programme (déc. 2026) ---------- */
P("6-1",1,[-7000000,-3300],"des origines à ~3300 av. J.-C.","La Préhistoire","Des premiers humains jusqu’à l’invention de l’écriture : c’est la plus longue période de l’histoire humaine.","🏕️");
E("6-1",0,-48000,"il y a ~50 000 ans","Homo sapiens arrive en Australie","Partis d’Asie sur des radeaux ou des bateaux, des Homo sapiens atteignent l’Australie.","🛶");
E("6-1",0,-13000,"il y a ~15 000 ans","Premiers humains en Amérique","Venus d’Asie par la région du détroit de Béring, des humains peuplent l’Amérique : tous les continents sont habités.","🧊");
E("6-4",1,[-800,-701],"VIIIe s. av. J.-C.","Homère : l’Iliade et l’Odyssée","Les poèmes attribués à Homère racontent la guerre de Troie et le retour d’Ulysse : tous les Grecs les connaissent.","📜");
E("6-4",0,[-431,-404],"431–404 av. J.-C.","Guerre du Péloponnèse : Athènes contre Sparte","Athènes et Sparte, deux cités rivales, s’affrontent pendant près de 30 ans ; Athènes est vaincue.","⚔️");
E("6-9",0,166,"166 ap. J.-C.","Une ambassade romaine arrive en Chine (selon les annales des Han)","Selon les annales chinoises, des envoyés de l’empereur romain arrivent par la mer à la cour des Han.","⛵");
E("5-1",0,962,"962","Otton Ier restaure l’empire en Occident","Le roi de Germanie Otton Ier est couronné empereur à Rome : c’est la naissance du Saint-Empire romain germanique.","👑");
P("5-2",0,[661,750],"661 – 750","Le califat omeyyade de Damas","La première dynastie de califes gouverne depuis Damas un empire qui s’étend de l’Espagne à l’Indus.","🕌");
E("5-5",0,1328,"1328","Philippe VI : les Valois succèdent aux Capétiens","Le dernier Capétien direct meurt sans fils : son cousin Philippe VI de Valois devient roi, ce que conteste le roi d’Angleterre.","👑");
E("5-8",0,1589.6,"1589","Henri IV devient roi de France","Protestant, Henri de Navarre devient roi ; il se convertit au catholicisme en 1593 pour être accepté par tout le royaume.","👑");
E("4-2",0,1740.4,"1740","Frédéric II devient roi de Prusse (despote éclairé)","Ami de Voltaire, le roi de Prusse se veut « despote éclairé » : il modernise l’État sans partager le pouvoir.","👑");
E("4-3",0,1792.72,"20 septembre 1792","Victoire de Valmy","Première victoire de l’armée de la Révolution contre les Prussiens ; le lendemain, la monarchie est abolie.","⚔️");
E("4-3",0,1805.92,"2 décembre 1805","Victoire d’Austerlitz","Napoléon bat les armées autrichienne et russe : c’est sa victoire la plus célèbre.","⚔️");
E("4-4",0,[1845,1852],"1845–1852","Grande Famine en Irlande : émigration massive","La maladie de la pomme de terre provoque une famine : environ un million de morts et plus d’un million d’émigrants, surtout vers les États-Unis.","🥔");
E("4-4",0,[1848.1,1848.5],"1848","Le « printemps des peuples » en Europe","Des révolutions éclatent dans une grande partie de l’Europe pour réclamer des libertés et les droits des peuples.","🔥");
E("4-7",0,1875,"1875","Lois constitutionnelles : la République s’installe durablement","Votées de justesse, ces lois organisent le régime : la République devient durable.","📜");
E("3-2",0,1920,"1920","Création de la Société des Nations (SDN)","Créée après la Grande Guerre pour préserver la paix, la SDN siège à Genève, sans les États-Unis.","🕊️");
E("3-2",0,[1936.54,1939.25],"1936–1939","Guerre d’Espagne","Les républicains affrontent les nationalistes de Franco, aidés par Hitler et Mussolini : Franco l’emporte.","⚔️");
E("3-3",0,1939.64,"23 août 1939","Pacte germano-soviétique","Hitler et Staline s’engagent à ne pas se faire la guerre et se partagent secrètement la Pologne.","🤝");
P("3-3",1,[1941.5,1945.35],"1941 – 1945","Génocides des Juifs (Shoah) et des Tsiganes","Les nazis assassinent environ 6 millions de Juifs ; des centaines de milliers de Tsiganes sont aussi exterminés.","🕯️");
// Ajouts « totalitarismes » (déc. 2026, Challenge)
P("3-2",0,[1917.85,1924.06],"1917 – 1924","La Russie de Lénine","Lénine dirige la Russie soviétique de la révolution d’octobre 1917 à sa mort : parti unique, police politique (Tchéka), guerre civile.","☭");
E("3-2",0,[1917.9,1922.8],"1917–1922","Guerre civile en Russie","Les Rouges (bolcheviks) affrontent les Blancs, hostiles à la révolution et soutenus par des pays étrangers : les bolcheviks l’emportent.","⚔️");
P("3-2",0,[1919,1933.08],"1919 – 1933","La république de Weimar","Après la défaite de 1918, l’Allemagne devient une république démocratique, fragilisée par le traité de Versailles et les crises économiques.","🏛️");
E("3-2",0,[1925.32,1934.59],"1925–1934","Hindenburg président de la République allemande","Le maréchal Hindenburg, héros de la Grande Guerre, est élu président ; c’est lui qui nomme Hitler chancelier en janvier 1933.","🎖️");
E("3-2",0,1929.9,"1929","Début de la collectivisation des terres en URSS","Staline oblige les paysans à entrer dans des fermes collectives (kolkhozes) ; ceux qui résistent, accusés d’être des « koulaks », sont déportés.","🌾");
P("3-2",0,[1933.08,1945.35],"1933 – 1945","Le IIIe Reich","Nom donné par les nazis à l’Allemagne de Hitler, de son arrivée au pouvoir à la capitulation de mai 1945.","🦅");
E("3-2",0,1934.49,"30 juin 1934","Nuit des Longs Couteaux","Hitler fait assassiner les chefs des SA, devenus gênants, et des opposants : plus personne ne lui résiste dans le parti nazi.","🗡️");
E("3-2",0,[1936.64,1938.21],"1936–1938","Les procès de Moscou","Lors de procès truqués, d’anciens dirigeants bolcheviks avouent sous la contrainte des crimes imaginaires, puis sont exécutés.","⚖️");
E("3-2",0,1938.2,"mars 1938","Anschluss : l’Allemagne annexe l’Autriche","Les troupes allemandes entrent en Autriche, rattachée au Reich : Hitler veut réunir tous les germanophones dans un même État.","🗺️");
E("3-2",0,1938.74,"septembre 1938","Accords de Munich : annexion des Sudètes","La France et le Royaume-Uni laissent Hitler annexer les Sudètes, une région de la Tchécoslovaquie, en espérant sauver la paix.","✍️");
E("3-2",0,1938.86,"novembre 1938","Nuit de Cristal","Les nazis organisent un pogrom dans toute l’Allemagne : synagogues incendiées, magasins juifs pillés, des dizaines de morts et 30 000 Juifs envoyés en camp.","🔥");
E("3-2",0,1925.54,"1925","Hitler publie Mein Kampf","Écrit en prison après son putsch raté, ce livre expose les idées de Hitler : racisme, antisémitisme, conquête d’un « espace vital » à l’Est.","📕");
E("3-2",0,1928.75,"1928","Premier plan quinquennal en URSS","Staline lance un plan de cinq ans pour industrialiser l’URSS à marche forcée : mines, barrages, usines géantes.","🏭");
E("3-2",0,1933.16,"février 1933","Incendie du Reichstag","Le Parlement allemand brûle ; Hitler accuse les communistes et fait suspendre les libertés : c’est le début de la dictature.","🏛️");
E("3-2",0,1933.22,"mars 1933","Ouverture du camp de Dachau","Premier camp de concentration nazi : on y enferme d’abord les opposants politiques, communistes et socialistes.","⛓️");
E("3-2",0,1934.59,"août 1934","Hitler devient Führer","À la mort de Hindenburg, Hitler réunit les fonctions de président et de chancelier : il devient le Führer (le guide) et a tous les pouvoirs.","👤");
E("3-2",0,1937.32,"avril 1937","Bombardement de Guernica","Pendant la guerre d’Espagne, des avions allemands rasent la ville basque de Guernica ; Picasso en fait un tableau célèbre.","💣");
E("3-4",0,1940.36,"mai 1940","Défaite française : percée allemande à Sedan","Les blindés allemands percent le front à Sedan ; en six semaines, l’armée française est battue.","🪖");
E("3-3",0,[1940.52,1940.83],"été 1940","Bataille d’Angleterre","L’aviation allemande bombarde le Royaume-Uni mais ne parvient pas à vaincre la Royal Air Force : Hitler renonce à envahir l’île.","✈️");
E("3-3",0,1942.43,"juin 1942","Bataille de Midway","Dans le Pacifique, la flotte américaine bat la marine japonaise : c’est un tournant de la guerre contre le Japon.","🚢");
E("3-4",0,1942.86,"novembre 1942","Invasion de la zone libre","Après le débarquement allié en Afrique du Nord, l’armée allemande occupe toute la France.","🚧");
E("3-4",0,1943.13,"février 1943","Création du STO","Le Service du travail obligatoire envoie des jeunes Français travailler en Allemagne ; beaucoup fuient et rejoignent les maquis.","🚂");
E("3-4",0,1944.44,"10 juin 1944","Massacre d’Oradour-sur-Glane","Une division SS massacre 643 habitants de ce village du Limousin, dont des femmes et des enfants.","🕯️");
E("3-4",0,1944.62,"15 août 1944","Débarquement de Provence","Les Alliés, dont l’armée française de la Libération, débarquent en Provence et remontent la vallée du Rhône.","⚓");
E("3-3",0,1945.1,"février 1945","Conférence de Yalta","Roosevelt, Churchill et Staline préparent la fin de la guerre et l’organisation de l’Europe après la victoire.","🤝");
E("3-3",0,1945.48,"juin 1945","Création de l’ONU","Cinquante pays signent à San Francisco la Charte des Nations unies, pour maintenir la paix dans le monde.","🌐");
E("3-3",0,[1945.88,1946.75],"1945–1946","Procès de Nuremberg","Un tribunal international juge les principaux dirigeants nazis ; on y définit le crime contre l’humanité.","⚖️");
E("3-6",0,1953.18,"mars 1953","Mort de Staline","Staline meurt après près de trente ans de pouvoir ; ses successeurs dénoncent ensuite certains de ses crimes.","⚰️");
E("3-9",0,1944.2,"15 mars 1944","Programme du Conseil national de la Résistance","La Résistance adopte un programme pour la France libérée : Sécurité sociale, nationalisations, droits sociaux.","📜");
E("3-10",0,1969.46,"juin 1969","Georges Pompidou élu président","Après le départ du général de Gaulle, son ancien Premier ministre Georges Pompidou est élu président.","🗳️");
E("3-10",0,1982,"1982","Lois de décentralisation","Les lois Defferre donnent plus de pouvoirs aux régions, aux départements et aux communes.","🗺️");
E("3-11",0,1959,"1959","Scolarité obligatoire jusqu’à 16 ans","La réforme Berthoin rend l’école obligatoire jusqu’à 16 ans.","🏫");
E("3-11",0,1970,"1970","L’« autorité parentale » remplace l’autorité paternelle","Le père et la mère exercent désormais ensemble l’autorité sur leurs enfants.","⚖️");
E("3-11",0,1976.32,"avril 1976","Décret sur le regroupement familial","Un décret permet aux travailleurs immigrés de faire venir leur famille en France.","🧳");
E("3-11",0,1988,"1988","Création du RMI","Le revenu minimum d’insertion aide les personnes sans ressources.","💶");

/* =====================================================================
   ILLUSTRATIONS : chaque carte a son pictogramme (dernier champ de sa ligne).
   Il n’apparaît qu’une fois la carte posée, pour ne pas donner d’indice.
   Pour mettre une vraie image à la place, ajoute une ligne dans IMAGES :
   "Texte exact de la carte": "https://adresse-de-l-image.jpg"
   ===================================================================== */
const IMAGES = {
  // "Prise de la Bastille": "https://…/bastille.jpg",
};
EVENTS.forEach(e=>{ if(IMAGES[e.txt]) e.img=IMAGES[e.txt]; });


/* Quand une carte n’affiche que l’ANNÉE (« 1945 », « 1947 – 1991 », « depuis 1958 »),
   l’élève ne peut pas savoir à quel moment de l’année elle se situe :
   on accepte alors tous les ordres avec les autres cartes de la même année.
   (Ex. « 8 mai 1945 » peut se placer avant ou après « La décolonisation (1945 – …) ».) */
EVENTS.forEach(e=>{
  if(e.period){
    if(/^(depuis\s+)?\d{3,4}(\s*[–—-]|\s+ap\.|$)/.test(e.label) && e.f>0) e.f=Math.floor(e.f);
  }else if(/^\d{3,4}(\s*[–—-]\s*\d{3,4})?(\s+ap\. J\.-C\.)?$/.test(e.label) && e.f>0){
    e.f=Math.floor(e.f); e.t=Math.floor(e.t)+0.999;
  }
});

/* =====================================================================
   REPÈRES DU BREVET (3e) : cartes marquées « repère DNB ».
   Aucune liste officielle depuis les programmes de 2016 : liste tirée de ce que le programme de 3e
   (cycle 4) nomme explicitement, complétée par les listes académiques. Pour en ajouter une, copier son texte exact ici.
   ===================================================================== */
const REPERES_DNB = [
  "La Première Guerre mondiale", "Révolution bolchevique en Russie", "Le IIIe Reich",
  "Le Front populaire au pouvoir en France", "La Seconde Guerre mondiale", "Création de l’ONU",
  "La guerre froide", "Traité de Rome : naissance de la CEE", "Indépendance de l’Algérie",
  "Chute du mur de Berlin", "Libération de Paris", "Droit de vote des femmes en France",
  "Création de la Sécurité sociale", "Constitution de la Ve République",
  "Référendum : élection du président au suffrage universel direct",
  "Loi Veil : l’IVG autorisée sous conditions", "Alternance : François Mitterrand élu président",
  // Nommés explicitement par le programme de 3e
  "Génocide des Arméniens", "Traité de Versailles", "Krach boursier de Wall Street",
  "Génocides des Juifs (Shoah) et des Tsiganes", "Signature de l’armistice", "Appel du général de Gaulle",
  "Le régime de Vichy", "Programme du Conseil national de la Résistance", "Conférence de Bandung",
  "Première cohabitation"
];
EVENTS.forEach(e => { e.dnb = REPERES_DNB.includes(e.txt); });
console.assert(EVENTS.filter(e => e.dnb).length === REPERES_DNB.length, "REPERES_DNB : un texte ne correspond à aucune carte");
