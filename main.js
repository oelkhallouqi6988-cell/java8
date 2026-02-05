// Exemple de fonction fléchée
const direBonjour = (nom) => {
  console.log(`Bonjour ${nom} !`);
};

direBonjour("Monde");
// ==============================
// Partie 1 — Fonctions fléchées
// ==============================

// Exercice 1.1 — Retour implicite

// Version courte (retour implicite)
const double = x => x * 2;

// Version bloc (retour explicite)
const doubleBloc = (x) => {
  return x * 2;
};

console.log(double(5), doubleBloc(5)); // 10 10


// Exercice 1.2 — Zéro ou plusieurs paramètres

const salut = () => "Hello";      // 0 paramètre
const somme = (a, b) => a + b;    // 2 paramètres

console.log(salut(), somme(2, 3)); // Hello 5


// Exercice 1.3 — Retourner un objet littéral

const creerPoint = (x, y) => ({ x, y }); // parenthèses obligatoires

console.log(creerPoint(2, 3)); // { x: 2, y: 3 }
const compteur = {
  valeur: 0,
  start() {
    // Fléchée : this === compteur
    this.timer = setInterval(() => {
      this.valeur++;
      if (this.valeur % 2 === 0) {
        console.log("tick (fléchée):", this.valeur);
      }
      if (this.valeur >= 4) {
        clearInterval(this.timer);
      }
    }, 100);
  }
};

compteur.start();


// Comparaison avec une fonction classique

const compteurBug = {
  valeur: 0,
  start() {
    // Fonction classique : this !== compteurBug
    this.timer = setInterval(function () {
      // this.valeur++; ❌ this vaut window / undefined (strict mode)
      console.log("this perdu :", this);
    }, 100);
  }
};

compteurBug.start();


// Exercice 2.2 — arguments vs rest

function avecFunction() {
  return Array.from(arguments).reduce((a, n) => a + n, 0);
}

const avecFlechee = (...nums) =>
  nums.reduce((a, n) => a + n, 0);

console.log(
  avecFunction(1, 2, 3),
  avecFlechee(1, 2, 3)
); // 6 6
// ==================================
// Partie 3 — Tableaux + fonctions fléchées
// ==================================

// Données de départ
const nums = [1, 2, 3, 4, 5, 6];


// Exercice 3.1 — map / filter / reduce

const carres = nums.map(n => n * n);
const pairs = nums.filter(n => n % 2 === 0);
const somme = nums.reduce((acc, n) => acc + n, 0);

console.log({ carres, pairs, somme });
// { carres: [1,4,9,16,25,36], pairs: [2,4,6], somme: 21 }


// Exercice 3.2 — find / some / every

const premierPair = nums.find(n => n % 2 === 0);
const aGrand = nums.some(n => n > 5);
const tousPositifs = nums.every(n => n > 0);

console.log({ premierPair, aGrand, tousPositifs });
// { premierPair: 2, aGrand: true, tousPositifs: true }


// Exercice 3.3 — Tri avec comparateur

const mots = ["zèbre", "Arbre", "avion", "Banane"];

const triCI = [...mots].sort(
  (a, b) => a.localeCompare(b, "fr", { sensitivity: "base" })
);

console.log(triCI);
// ["Arbre", "avion", "Banane", "zèbre"]
// ==================================
// Partie 4 — Closures & composition
// ==================================


// Exercice 4.1 — Fabrique de fonctions (closures)

const multiplierPar = facteur => x => x * facteur; // curry à 2 niveaux

const fois3 = multiplierPar(3);
console.log(fois3(10)); // 30


// Exercice 4.2 — Composition simple

const inc = x => x + 1;
const double = x => x * 2;

// compose(f, g)(x) === f(g(x))
const compose = (f, g) => x => f(g(x));

const incPuisDouble = compose(double, inc);
console.log(incPuisDouble(5)); // 12


// Exercice 4.3 — Pipeline variadique

const pipe = (...fns) => x =>
  fns.reduce((v, f) => f(v), x);

const trim = s => s.trim();
const upper = s => s.toUpperCase();
const exclam = s => s + "!";

const nettoyer = pipe(trim, upper, exclam);
console.log(nettoyer("  hello  ")); // HELLO!
// ==================================
// Partie 5 — Tableaux d’objets
// ==================================

// Données de départ
const produits = [
  { id: 1, nom: "Stylo", cat: "Bureau", prix: 1.2, stock: 50 },
  { id: 2, nom: "Cahier", cat: "Bureau", prix: 2.5, stock: 0 },
  { id: 3, nom: "Clavier", cat: "Informatique", prix: 29.9, stock: 10 },
  { id: 4, nom: "Souris", cat: "Informatique", prix: 19.9, stock: 5 },
];


// Exercice 5.1 — Disponibles triés

const dispoTries = produits
  .filter(p => p.stock > 0)
  .sort((a, b) => a.cat.localeCompare(b.cat) || a.nom.localeCompare(b.nom));

console.log(dispoTries);
// Les produits en stock, triés par catégorie puis nom


// Exercice 5.2 — Recherche insensible à la casse

const rechercher = (items, q) => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return items.filter(
    p => p.nom.toLowerCase().includes(s) || p.cat.toLowerCase().includes(s)
  );
};

console.log(rechercher(produits, "info"));
// [{ id: 3, ...}, { id: 4, ... }]


// Exercice 5.3 — Valeur du stock + regroupement (bonus)

const valeurStock = produits.reduce(
  (acc, p) => acc + p.prix * p.stock,
  0
);

const parCategorie = produits.reduce((acc, p) => {
  (acc[p.cat] ||= []).push(p);
  return acc;
}, {});

console.log({ valeurStock, parCategorie });
// valeurStock: 424.5
// parCategorie: { Bureau: [...], Informatique: [...] }
// ==================================
// Partie 6 — fetch + fléchées + async/await
// ==================================

// Fonction fléchée async pour récupérer du JSON
const getJSON = async url => {
  const res = await fetch(url);           // fetch renvoie une promesse
  if (!res.ok) throw new Error("HTTP " + res.status); // gestion des erreurs
  return res.json();                       // parse le JSON
};

// Exemple d'utilisation : récupération de données
getJSON("https://jsonplaceholder.typicode.com/users")
  .then(data => {
    console.log("Utilisateurs récupérés :", data);
  })
  .catch(err => {
    console.error("Erreur :", err);
  });


// Variante avec async/await dans une IIFE (auto-exécutée)
(async () => {
  try {
    const users = await getJSON("https://jsonplaceholder.typicode.com/users");
    console.log("IIFE async/await :", users);
  } catch (err) {
    console.error("Erreur IIFE :", err);
  }
})();
const f = x => {
  const y = x * 2;
  return y + 1;
};
// Génère un nouvel id si absent
const genererId = items =>
  items.length ? Math.max(...items.map(i => i.id ?? 0)) + 1 : 1;

// Ajouter un item (immutabilité)
const ajouter = (items, item) => {
  const id = item.id ?? genererId(items);
  return [...items, { ...item, id }];
};

// Mettre à jour un item par id
const maj = (items, id, patch) =>
  items.map(i => (i.id === id ? { ...i, ...patch } : i));

// Supprimer un item par id
const supprimer = (items, id) =>
  items.filter(i => i.id !== id);

// Lister tous les items triés par nom
const lister = items =>
  [...items].sort((a, b) => a.nom.localeCompare(b.nom));


// ========================
// Démo rapide
// ========================

let etat = [...produits]; // copie de l’état initial

// Ajouter un nouvel item
etat = ajouter(etat, { nom: "Tapis", cat: "Bureau", prix: 9.9, stock: 3 });

// Mettre à jour l’item avec id 3
etat = maj(etat, 3, { stock: 12 });

// Supprimer l’item avec id 2
etat = supprimer(etat, 2);

// Afficher la liste triée
console.log(lister(etat));
