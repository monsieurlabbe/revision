/* Mémoire vive : le suivi commun à tous les exercices (même adresse = même sauvegarde).
   Un repère a un cran : 0 À découvrir · 1 Fragile · 2 En bonne voie · 3 Solide.
   - Il monte d'un cran s'il est réussi après avoir attendu ATTENTE jours au cran actuel.
   - Seule une réponse tapée au clavier permet d'atteindre « Solide ».
   - Une erreur le fait redescendre d'un cran.
   - Sans réactivation pendant TENUE jours, il pâlit d'un cran (la jauge redescend).
   Rien n'est envoyé : tout reste dans le navigateur de l'élève. */
(function(){
  const CLE = "memoire-vive-v1";
  const ATTENTE = [0, 2, 7];       // jours à attendre aux crans 0, 1, 2 avant de pouvoir monter
  const TENUE = [0, 7, 21, 60];    // jours sans réactivation avant qu'un cran pâlisse
  let D = {};                      // clé du repère -> [cran, jour de la dernière montée ou erreur, à revoir (0/1), jour de la dernière réussite]
  let stock = null;
  try { stock = localStorage; } catch(e) {}   // stockage bloqué (navigation privée, cadre) : la progression dure le temps de la visite
  const valide = s => Array.isArray(s) && s.length === 4 && s.every(Number.isInteger) && s[0] >= 0 && s[0] <= 3;
  function lire(txt){
    const d = JSON.parse(txt);
    if (!d || typeof d !== "object" || Array.isArray(d)) throw new Error("format");
    const r = {};
    for (const k of Object.keys(d)) if (valide(d[k])) r[k] = d[k];
    return r;
  }
  function recharger(){ try { if (stock) D = lire(stock.getItem(CLE) || "{}"); } catch(e) {} }
  function sauver(){ try { if (stock) stock.setItem(CLE, JSON.stringify(D)); } catch(e) {} }
  const pali = (s, j) => s[0] > 0 && j - s[3] > TENUE[s[0]];

  const MV = {
    NOMS: ["À découvrir", "Fragile", "En bonne voie", "Solide"],
    jour: () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5),
    recharger,
    /* ok : réponse juste ? clavier : réponse tapée (et non choisie ou posée sur la frise) ? Renvoie le cran avant et après. */
    noter(id, ok, clavier){
      recharger();                                   // un autre onglet a pu écrire entre-temps
      const j = MV.jour(), avant = MV.cran(id), s = D[id] || [0, j, 0, j];
      if (ok) {
        if (s[0] < 3 && j - s[1] >= ATTENTE[s[0]] && (clavier || s[0] < 2)) { s[0]++; s[1] = j; }
        s[2] = 0; s[3] = j;
      } else { s[0] = Math.max(1, s[0] - 1); s[1] = j; s[2] = 1; }
      D[id] = s; sauver();
      return {avant, apres: MV.cran(id)};
    },
    /* Cran affiché aujourd'hui (pâli d'un cran si le repère n'a pas été réactivé à temps). */
    cran(id){ const s = D[id]; return !s ? 0 : pali(s, MV.jour()) ? Math.max(1, s[0] - 1) : s[0]; },
    /* À réactiver aujourd'hui : raté la dernière fois, pâli, ou prêt à monter d'un cran. */
    du(id){ const s = D[id], j = MV.jour(); return !!s && (!!s[2] || pali(s, j) || (s[0] < 3 && j - s[1] >= ATTENTE[s[0]])); },
    rate(id){ return !!(D[id] && D[id][2]); },
    exporter(){ recharger(); return JSON.stringify(D); },
    /* Remplace la progression par celle d'un fichier de sauvegarde ; renvoie le nombre de repères lus (erreur si illisible). */
    importer(txt){ const d = lire(txt); D = d; sauver(); return Object.keys(d).length; }
  };
  recharger();
  globalThis.MV = MV;
})();
