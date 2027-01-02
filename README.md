# Meyssa, la patronne des Patatras

> Le dépôt contient deux jeux. Celui-ci, pour compter, est à la racine. L'autre, « Meyssa, la reine des bêtises », un jeu d'action sans calcul, est dans [`hotel/`](hotel/README.md) et en ligne sur https://meyssa-hotel.vercel.app.

Un jeu pour apprendre à compter, fait pour Meyssa. Les Patatras sont de petites créatures en fourrure, trop bruyantes, trop têtues, trop maladroites : personne n'en veut. Meyssa leur ouvre un refuge, et c'est elle la patronne. Chaque défaut devient un pouvoir : celui qui tape sur tout casse les rochers.

- **Compter fait avancer le chantier** : réunir des pierres pour casser un rocher, sauter au bon endroit sur un pont, remplir des gamelles, partager des crêpes, payer, rendre la monnaie, régler l'horloge… Quatorze façons de compter.
- **Histoire** : 10 quartiers, 100 chantiers. Chaque chantier réussi ajoute un morceau au bâtiment. Le dixième de chaque quartier est une grosse colère à calmer : on répond juste, puis on souffle ensemble.
- **On ne perd jamais** : à la première erreur, un dessin aide ; à la deuxième, le jeu montre la réponse et on la refait ; la question revient plus tard.
- **Le niveau la suit** : chaque savoir a son propre niveau, qui monte ou descend pour qu'elle réussisse environ huit fois sur dix.
- **24 Patatras** à rencontrer, à caresser au doigt et à déguiser avec 24 chapeaux.
- **À deux** : on ne gagne qu'ensemble, chacun choisit une pierre et les deux appuient en même temps.
- **Dix jeux libres** : à deux, défi du jour, tempête de cailloux, n'importe quoi !, tables, caisse, horloge, nombres en néerlandais, rattrapage, souffler.
- **Page des parents** (bouton à maintenir 3 secondes) : temps de jeu, réussite par savoir, questions à revoir, limite par jour, lecture des consignes à voix haute.
- Français, néerlandais, anglais, arabe. iPhone, iPad, ordinateur, debout ou couché.

L'univers, les personnages, la musique et les bruitages sont originaux. Aucune photo, aucun nom de famille, aucun suivi, aucun achat. La progression reste dans le navigateur de l'appareil.

## Lancer

    python3 -m http.server 8127 -d public     # puis ouvrir http://localhost:8127

## Modifier

Le code est dans `src/`, sans bibliothèque à part three.js (fourni dans `public/`). Après un changement : `node assemble.mjs`, qui vérifie la syntaxe puis recolle tout dans `public/index.html`.

| Fichier | Ce qu'on y trouve |
|---|---|
| `base.js` | formes, carton découpé et peint |
| `poil.js` | la fourrure, les créatures, leurs humeurs et leurs gestes |
| `decor.js` | les dix quartiers et leurs bâtiments, étape par étape |
| `textes.js` | les textes des quatre langues |
| `sauve.js` | la sauvegarde et les rangs |
| `patatras.js` | les 24 Patatras (défaut, pouvoir) et les 24 chapeaux |
| `maths.js` | les questions et le niveau qui la suit |
| `sons.js` | bruitages et musique fabriqués en direct |
| `scene.js` | caméra, lumière, éclats, photos des créatures |
| `jeux.js` | les quatorze façons de compter et le plan des 100 chantiers |
| `jeu.js` | écrans, récit, colères, cartons, modes, page des parents, boucle |

**Régler un chantier** : une entrée du tableau `PLAN` dans `jeux.js`. Exemple : `['caisse', 'sous', 2]` = la caisse, savoir « argent », niveau de départ 2 sur 10.
**Ajouter un chapeau** : une entrée de `CHAPEAUX` dans `patatras.js`, et son nom dans `ch` pour chaque langue.

## Tester

Servir `public/` sur le port 8127, installer Playwright (`npm i -D playwright`), puis `node tests/<nom>.mjs`. Les preuves du dernier passage sont dans `ROADMAP.md`.

| Test | Ce qu'il vérifie |
|---|---|
| `calculs` | des milliers de questions au hasard sont justes ; le niveau suit trois enfants simulés |
| `robot` | un robot joue les 100 chantiers, avec ou sans erreurs |
| `modes` | chaque jeu libre joué jusqu'au bout, la limite de temps |
| `doigt` | la première ouverture et chaque façon de compter, uniquement au doigt |
| `aiguilles` | l'horloge réglée en tirant les deux aiguilles |
| `tailles` | tous les écrans, dix tailles, quatre langues |
| `textes` | les quatre langues sont complètes |
| `sons` | niveau de chaque son (personne n'écoute : ce test ne juge pas la musique) |
| `memoire` | la mémoire graphique ne grossit pas |
| `horsligne` | tout le jeu marche sans Internet après une première ouverture (réseau muet, en panne, coupé) |

## Licences

three.js r160 (MIT). Polices Londrina Solid, Andika, Lalezar et Changa (SIL Open Font License), réduites aux signes utiles par `outils/polices.py`.
