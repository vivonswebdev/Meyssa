# Meyssa, la reine des bêtises

Un jeu d'action pour Meyssa, dans la famille de ceux de ses frères. Il est minuit à l'hôtel Burj : dans son rêve, chaque chambre cache un monstre en pyjama. Elle sonne aux portes, elle court, elle se cache, et elle descend toute la tour jusqu'à la grande porte. Aucun calcul : juste jouer.

- **Six étages, 48 chambres**, de haut en bas : les chambres (25), la piscine (P13), la laverie (P8), les restaurants (P4), la galerie et ses escalators (P2), la grande porte (GF), avec une course au parking (-2). Chaque étage a son décor, ses monstres et son boss ; son nom est écrit au-dessus de l'ascenseur.
- **Le grand jeu** : sonner, tout renverser, dessiner des moustaches, chiper les doudous (parfois sur la pointe des pieds), crier BOUH !, foncer en chariot à bagages, lancer des oreillers, se cacher dans les paniers. Attrapée ? On se débat en tapant vite.
- **Quatre autres façons de jouer** : la course dans les couloirs (et sur l'escalator, dans le toboggan, au parking), l'ascenseur farceur qui s'arrête où il veut, la bataille de tartes, et les combats de boss.
- **Huit jeux libres**, dont un à deux sur le même écran avec Kays ou Naël.
- **Garde-robe** payée en bonbons ramassés (aucun achat), **carnet de bêtises**, trois difficultés.
- Français, néerlandais, anglais, arabe. iPhone, iPad, ordinateur, manette de jeu, debout ou couché.

L'univers, les personnages, la musique et les bruitages sont originaux. L'hôtel est inventé : pas de nom ni de logo d'hôtel réel, aucun lieu de culte, et les bêtises restent dans l'hôtel. Aucune photo, aucun nom de famille, aucun suivi. La progression reste dans le navigateur de l'appareil.

## Lancer

    python3 -m http.server 8141 -d public     # puis ouvrir http://localhost:8141

## Modifier

Le code est dans `src/`, sans bibliothèque à part three.js (fourni dans `public/`). Après un changement : `node assemble.mjs`, qui vérifie la syntaxe puis recolle tout dans `public/index.html`.

| Fichier | Ce qu'on y trouve |
|---|---|
| `base.js` | formes, matières, hasard rejouable |
| `heros.js` | Meyssa : visage, coiffures, pyjamas, façons de bouger |
| `monstres.js`, `boss.js` | les douze monstres, les six boss et leurs attaques |
| `plans.js` | les plans d'étage, les chemins, qui voit qui |
| `hotel.js`, `themes.js` | la construction d'un étage, les six décors et leurs objets |
| `niveaux.js` | les 48 chambres |
| `chasse.js` | le grand jeu |
| `fuite.js`, `ascenseur.js`, `tartes.js` | la course, l'ascenseur, la grande salle |
| `scene.js` | lumière, caméra, éclats, gros mots de bande dessinée |
| `sons.js` | musique et bruitages fabriqués en direct |
| `textes.js`, `sauve.js`, `jeu.js`, `page.html` | textes, sauvegarde, écrans |

## Essais

Servir le dossier `public` sur le port 8141, puis `node tests/<nom>.mjs` :

| Essai | Ce qu'il vérifie |
|---|---|
| `textes` | les quatre langues sont complètes |
| `faisable` | chaque mission a assez d'objets, tous atteignables |
| `robot [force] [de] [à] [langue] [difficulté]` | un joueur automatique fait les 48 chambres et les jeux libres ; `NUL=1` : il ne se débat jamais, pour vérifier les défaites |
| `boss [essais]` | combien de combats gagnés dans chaque difficulté |
| `doigt [largeur] [hauteur]` | de vrais appuis de doigt |
| `joystick [largeur] [hauteur]` | le joystick avec de vrais appuis à plusieurs doigts : il suit le pouce, change de sens aussitôt, sert dans les courses et à deux |
| `tailles [tailles] [langues] [écrans]` | rien ne dépasse, rien ne se chevauche |
| `memoire`, `sons`, `horsligne` | mémoire stable, aucun son muet ou trop fort, relance sans réseau |
| `vues` | regarder un écran |
