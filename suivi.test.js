// Vérification de suivi.js et de reperes-histoire.js :  node suivi.test.js
const assert = require("assert"), fs = require("fs"), vm = require("vm");
require("./suivi.js");
let j = 100; MV.jour = () => j;

// montée datée : il faut attendre entre deux crans
assert.strictEqual(MV.cran("a"), 0);
assert.deepStrictEqual(MV.noter("a", true, true), {avant: 0, apres: 1});
assert.strictEqual(MV.noter("a", true, true).apres, 1, "le même jour, pas de deuxième montée");
j = 101; assert.strictEqual(MV.noter("a", true, true).apres, 1, "un jour après : trop tôt");
assert.strictEqual(MV.du("a"), false);
j = 102; assert.strictEqual(MV.du("a"), true);
assert.strictEqual(MV.noter("a", true, false).apres, 2, "Chrono-Frise suffit jusqu'à « en bonne voie »");
j = 109; assert.strictEqual(MV.noter("a", true, false).apres, 2, "sans clavier, pas de « solide »");
assert.strictEqual(MV.noter("a", true, true).apres, 3, "au clavier, après 7 jours : solide");
// la jauge redescend
j = 169; assert.strictEqual(MV.cran("a"), 3);
j = 170; assert.strictEqual(MV.cran("a"), 2, "60 jours sans réactivation : pâli"); assert.strictEqual(MV.du("a"), true);
assert.strictEqual(MV.noter("a", true, true).apres, 3, "une réussite au clavier le rend solide");
// erreur : un cran de moins, à revoir tout de suite, jamais sous « fragile »
assert.strictEqual(MV.noter("a", false).apres, 2); assert.strictEqual(MV.rate("a"), true); assert.strictEqual(MV.du("a"), true);
assert.strictEqual(MV.noter("b", false).apres, 1, "raté dès la première fois : fragile, pas « à découvrir »");
assert.strictEqual(MV.noter("b", false).apres, 1);
// sauvegarde : aller-retour, et fichier illisible refusé sans rien casser
const copie = MV.exporter();
assert.strictEqual(MV.importer(copie), 2);
assert.throws(() => MV.importer("pas du json")); assert.throws(() => MV.importer("[1,2]"));
assert.strictEqual(MV.importer('{"x":[9,1,0,1],"y":"z","a":[2,1,0,1]}'), 1, "les lignes invalides sont ignorées");

// la programmation du professeur : dates lues, lignes sans date ignorées, dates impossibles signalées
const pr = MV.programmation("3-1 | Titre | 03/10/2026\n3-2 | Titre |\n3-3 | Titre | 31/02/2027\n3-4 | Titre | bientôt\n\n3-5|5/1/2027");
assert.deepStrictEqual(pr.ouv, {"3-1": Date.UTC(2026, 9, 3) / 864e5, "3-5": Date.UTC(2027, 0, 5) / 864e5});
assert.strictEqual(pr.rejets.length, 2);
assert.deepStrictEqual(MV.programmation(undefined), {ouv: {}, rejets: []});
// sauvegarde commune : Mémoire vive + jeu Repères dans un seul fichier
const tout = JSON.parse(MV.exporter()); assert.ok("mv" in tout && "reperes" in tout, "format commun {mv, reperes}");
assert.strictEqual(MV.importer(JSON.stringify({mv:{c:[1,1,0,1]}, reperes:null})), 1);
assert.throws(() => MV.importer('{"errs":{},"streak":{}}'), "un fichier sans rien de reconnaissable est refusé");
assert.strictEqual(MV.cran("c"), 1, "le refus n'a rien effacé");

// les repères : clés uniques, et chaque carte facile de 3e a une année à taper
const ctx = {console}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname + "/reperes-histoire.js", "utf8") + ";globalThis.EVENTS=EVENTS;", ctx);
const E = ctx.EVENTS, cles = new Set(E.map(e => e.k));
assert.strictEqual(cles.size, E.length, "deux cartes ont la même clé de suivi");
const faciles3 = E.filter(e => e.easy && e.c.startsWith("3-"));
assert.strictEqual(faciles3.length, 42);
faciles3.forEach(e => { const n = (e.label.match(/\d{4}/g) || []).length; assert.ok(e.period ? n === 2 : n >= 1, "pas d'année lisible : " + e.txt); });
// chapitres/liens-memoire-vive.js : chaque lien pointe vers un repère qui existe
const lw = {}; vm.runInNewContext(fs.readFileSync(__dirname + "/chapitres/liens-memoire-vive.js", "utf8"), {window: lw});
const liens = lw.LIENS_MV.split("\n").filter(l => l.includes("=>"));
liens.forEach(l => assert.ok(cles.has(l.split("=>")[1].trim()), "lien vers un repère inconnu : " + l));

// réponses tapées : accents, pluriels, petites fautes ; mots entiers seulement
assert.ok(MV.reconnait("Les tranchées", ["tranchee"]));
assert.ok(MV.reconnait("le vél d'hiv", ["vel d hiv"]));
assert.ok(MV.reconnait("aushwitz", ["auschwitz"]), "une faute de frappe");
assert.ok(MV.reconnait("le général De Gaulle", ["de gaulle"]));
assert.ok(MV.reconnait("les camps", ["camp"]));
assert.ok(!MV.reconnait("l'Union européenne", ["euro"]), "« européenne » ne vaut pas « euro »");
assert.ok(!MV.reconnait("en 1930", ["1929"]), "pas de tolérance sur les nombres");
assert.ok(!MV.reconnait("", ["verdun"])); assert.ok(!MV.reconnait("je ne sais pas", ["gaz", "char"]));

// les notions : chapitres connus, au moins 3 idées, clés uniques, chaque exemple reconnu par son propre nom
vm.runInContext(fs.readFileSync(__dirname + "/notions-histoire.js", "utf8") + ";" + fs.readFileSync(__dirname + "/reperes-geographie.js", "utf8") + ";"
  + fs.readFileSync(__dirname + "/notions-geographie.js", "utf8") + ";globalThis.NOTIONS=NOTIONS;globalThis.CHAP=CHAP;globalThis.CHAP_GEO=CHAP_GEO;globalThis.REPERES_GEO=REPERES_GEO;", ctx);
// la géographie : ses chapitres rejoignent ceux de l'histoire pour les contrôles qui suivent
ctx.CHAP_GEO.forEach(c => { assert.ok(!(c.id in ctx.CHAP), "chapitre en double : " + c.id); ctx.CHAP[c.id] = c; });
const RG = ctx.REPERES_GEO;
assert.strictEqual(new Set(RG.map(r => r.k)).size, RG.length, "deux repères de géographie ont la même question");
RG.forEach(r => { assert.ok(r.c in ctx.CHAP, "chapitre inconnu : " + r.q); assert.ok(MV.reconnait(r.r, r.cles), "réponse non reconnue par elle-même : " + r.q); });
ctx.CHAP_GEO.forEach(c => assert.ok(RG.some(r => r.c === c.id), "chapitre de géographie sans repère : " + c.id));
assert.ok(MV.reconnait("marne-la-vallée", ["marne la vallee"]) && MV.reconnait("la part dieu", ["part dieu"]) && MV.reconnait("Saint-Denis", ["saint denis"]));
assert.ok(!MV.reconnait("28", ["27"]), "le nombre d'États doit être exact");
const N = ctx.NOTIONS, idees = N.flatMap(n => n.idees);
// un exemple écrit dans plusieurs idées d'une notion doit l'être à l'identique (mêmes mots acceptés)
N.forEach(n => { const vu = {}; n.idees.forEach(i => i.ex.forEach(y => {
  if (y.nom in vu) assert.deepStrictEqual(y.cles, vu[y.nom], "même exemple, mots différents : " + y.nom); else vu[y.nom] = y.cles; })); });
// Verdun et les usines d'armement prouvent aussi la guerre industrielle (erreur signalée en décembre 2026)
const gt = N.find(n => n.nom === "La guerre totale"), indus = gt.idees.find(i => /industrielle/.test(i.titre));
["La bataille de Verdun", "Les usines d’armement"].forEach(e => assert.ok(indus.ex.some(y => y.nom.startsWith(e)), e));
assert.strictEqual(new Set([...idees.map(i => i.k), ...E.map(e => e.k)]).size, idees.length + E.length, "deux idées ont la même clé de suivi");
assert.deepStrictEqual(Object.keys(ctx.CHAP).filter(c => c.startsWith("3-") && !N.some(n => n.c === c)), [], "chapitre de 3e sans notion");
const NG = N.filter(n => n.c.startsWith("3-G")); console.log("OK : géographie, " + NG.length + " notions, " + NG.flatMap(n => n.idees).length + " idées, " + RG.length + " repères");
N.forEach(n => { assert.ok(n.c in ctx.CHAP, "chapitre inconnu : " + n.nom); assert.ok(n.idees.length >= 3, "moins de 3 idées : " + n.nom);
  n.idees.forEach(i => { assert.ok(i.ex.length >= 1, "idée sans exemple : " + i.titre);
    i.ex.forEach(x => assert.ok(x.cles.length && MV.reconnait(x.nom, x.cles), "exemple non reconnu par son propre nom : " + x.nom)); }); });
// le vrai fichier de programmation : aucune date illisible, que des chapitres connus
const w = {}; vm.runInNewContext(fs.readFileSync(__dirname + "/programmation.js", "utf8"), {window: w});
const prog = MV.programmation(w.PROGRAMMATION_TXT);
assert.deepStrictEqual(prog.rejets, [], "date illisible dans programmation.js");
Object.keys(prog.ouv).forEach(id => assert.ok(id in ctx.CHAP, "chapitre inconnu dans programmation.js : " + id));
console.log("OK : " + N.length + " notions, " + idees.length + " idées");
console.log("OK : suivi et " + E.length + " repères vérifiés");
