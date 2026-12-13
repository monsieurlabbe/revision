/* Géographie de 3e pour Mémoire vive : les chapitres, puis les repères spatiaux à TAPER (pas de carte ici).
   REPERE(chapitre, question, "réponse affichée=mot accepté/autre mot accepté")
   - Mêmes règles de réponse que les notions : majuscules, accents et petites fautes de frappe ignorés.
   - Les nombres doivent être exacts.
   shortcut: la clé de suivi contient la question : la modifier remet la progression des élèves à zéro sur ce repère. */
const CHAP_GEO = [
  {id: "3-G1", niv: "3e", titre: "Les aires urbaines dans une France mondialisée"},
  {id: "3-G2", niv: "3e", titre: "Les espaces productifs et leurs évolutions"},
  {id: "3-G3", niv: "3e", titre: "Les espaces de faible densité"},
  {id: "3-G4", niv: "3e", titre: "Pourquoi et comment aménager le territoire ?"},
  {id: "3-G5", niv: "3e", titre: "Aménager les territoires ultramarins"},
  {id: "3-G6", niv: "3e", titre: "L’Union européenne, une union d’États"},
  {id: "3-G7", niv: "3e", titre: "La France et l’Union européenne dans le monde"},
];
const REPERES_GEO = [];
function REPERE(c, q, rep){
  const [r, cles] = rep.split("=");
  REPERES_GEO.push({k: "G|" + c + "|" + q, c, q, r, cles: cles.split("/")});
}

REPERE("3-G1", "La première aire urbaine de France", "Paris=paris");
REPERE("3-G1", "La deuxième aire urbaine de France", "Lyon=lyon");
REPERE("3-G1", "La troisième aire urbaine de France", "Marseille (Aix-Marseille)=marseille/aix");
REPERE("3-G1", "Le quartier d’affaires de Lyon", "La Part-Dieu=part dieu");
REPERE("3-G1", "La commune de banlieue collée à Lyon, étudiée en classe", "Villeurbanne=villeurbanne");

REPERE("3-G2", "La ville nouvelle où se trouve Disneyland Paris", "Marne-la-Vallée=marne la vallee");
REPERE("3-G2", "La grande région céréalière au sud-ouest de Paris", "La Beauce=beauce");
REPERE("3-G2", "La ville de l’aéronautique et d’Airbus", "Toulouse=toulouse");
REPERE("3-G2", "Le premier aéroport de France", "Roissy-Charles-de-Gaulle=roissy/charles de gaulle/cdg");
REPERE("3-G2", "Le plateau scientifique au sud de Paris (universités, recherche)", "Saclay=saclay");

REPERE("3-G3", "Le département de faible densité étudié en classe", "La Lozère=lozere");
REPERE("3-G3", "Le massif montagneux où se trouve la Lozère", "Le Massif central=massif central");
REPERE("3-G3", "La région de la Lozère", "Occitanie=occitanie");
REPERE("3-G3", "Le parc national de Lozère classé à l’UNESCO", "Les Cévennes=cevennes");
REPERE("3-G3", "Les gorges célèbres de Lozère", "Les gorges du Tarn=tarn");

REPERE("3-G4", "La grande ville du Sud-Ouest reliée à Paris par la LGV Sud Europe Atlantique", "Bordeaux=bordeaux");
REPERE("3-G4", "La ville où commence la LGV Sud Europe Atlantique", "Tours=tours");
REPERE("3-G4", "L’année de mise en service de la LGV Sud Europe Atlantique", "2017=2017");
REPERE("3-G4", "Le projet d’aménagement autour de la gare Saint-Jean à Bordeaux", "Euratlantique=euratlantique");

REPERE("3-G5", "Le DROM de l’océan Indien étudié en classe", "La Réunion=reunion");
REPERE("3-G5", "L’autre DROM de l’océan Indien", "Mayotte=mayotte");
REPERE("3-G5", "Le DROM d’Amérique du Sud", "La Guyane=guyane");
REPERE("3-G5", "Le DROM des Antilles dont le chef-lieu est Fort-de-France", "La Martinique=martinique");
REPERE("3-G5", "Le DROM des Antilles dont le chef-lieu est Basse-Terre", "La Guadeloupe=guadeloupe");
REPERE("3-G5", "Le chef-lieu de La Réunion", "Saint-Denis=saint denis");
REPERE("3-G5", "Le volcan actif de La Réunion", "Le Piton de la Fournaise=piton de la fournaise/fournaise");
REPERE("3-G5", "La ville de Guyane d’où partent les fusées européennes", "Kourou=kourou");

REPERE("3-G6", "Le nombre d’États membres de l’UE", "27=27");
REPERE("3-G6", "La ville française où siège le Parlement européen", "Strasbourg=strasbourg");
REPERE("3-G6", "La ville où siège la Commission européenne", "Bruxelles=bruxelles");
REPERE("3-G6", "Le pays de la Grande Région qui attire le plus de travailleurs frontaliers", "Le Luxembourg=luxembourg");
REPERE("3-G6", "La ville lorraine qui coopère avec Luxembourg, Trèves et Sarrebruck", "Metz=metz");

REPERE("3-G7", "La ville mondiale française", "Paris=paris");
REPERE("3-G7", "Le rang de la ZEE française dans le monde", "2e (deuxième)=2/2e/deuxieme/seconde");
REPERE("3-G7", "L’organisation des pays qui ont le français en partage", "L’OIF (Organisation internationale de la francophonie)=oif/francophonie");
REPERE("3-G7", "La ville où siège la Banque centrale européenne", "Francfort=francfort");
REPERE("3-G7", "Le plus grand port d’Europe", "Rotterdam=rotterdam");
REPERE("3-G7", "La ville où siège l’UNESCO", "Paris=paris");
REPERE("3-G7", "Le rang de la France parmi les puissances économiques mondiales (2024)", "7e (septième)=7/7e/septieme");
