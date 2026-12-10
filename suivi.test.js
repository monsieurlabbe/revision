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

// les repères : clés uniques, et chaque carte facile de 3e a une année à taper
const ctx = {console}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname + "/reperes-histoire.js", "utf8") + ";globalThis.EVENTS=EVENTS;", ctx);
const E = ctx.EVENTS, cles = new Set(E.map(e => e.k));
assert.strictEqual(cles.size, E.length, "deux cartes ont la même clé de suivi");
const faciles3 = E.filter(e => e.easy && e.c.startsWith("3-"));
assert.strictEqual(faciles3.length, 42);
faciles3.forEach(e => { const n = (e.label.match(/\d{4}/g) || []).length; assert.ok(e.period ? n === 2 : n >= 1, "pas d'année lisible : " + e.txt); });
console.log("OK : suivi et " + E.length + " repères vérifiés");
