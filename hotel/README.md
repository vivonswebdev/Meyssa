# Meyssa, la reine des bêtises

Un jeu d'action pour Meyssa, dans la famille de ceux de ses frères. Il est minuit à l'hôtel Burj : dans son rêve, chaque chambre cache un monstre en pyjama. Elle sonne aux portes, elle court, elle se cache, et elle file par l'ascenseur. Aucun calcul : juste jouer.

- **Six étages, 48 chambres** : le couloir des chambres, la galerie, le restaurant, la laverie, la piscine, et tout en haut. Chaque étage a son décor, ses monstres et son boss.
- **Le grand jeu** : sonner, tout renverser, dessiner des moustaches, chiper les doudous, crier BOUH !, foncer en chariot à bagages, lancer des oreillers, se cacher dans les paniers. Attrapée ? On se débat en tapant vite.
- **Quatre autres façons de jouer** : la course dans les couloirs (et sur l'escalator, et dans le toboggan à linge), l'ascenseur où tout le monde veut monter, la bataille de tartes, et les combats de boss.
- **Huit jeux libres**, dont un à deux sur le même écran avec Kays ou Naël.
- **Garde-robe** payée en bonbons ramassés (aucun achat), **carnet de bêtises**, trois difficultés.
- Français, néerlandais, anglais, arabe. iPhone, iPad, ordinateur, manette de jeu, debout ou couché.

L'univers, les personnages, la musique et les bruitages sont originaux. L'hôtel est inventé : aucun lieu réel n'est montré. Aucune photo, aucun nom de famille, aucun suivi. La progression reste dans le navigateur de l'appareil.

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

Servir le dossier `public` sur le port 8141, puis `node tests/<nom>.mjs` : `textes` (quatre langues complètes), `robot` (un joueur automatique fait les 48 chambres et les jeux libres), `doigt` (vrais appuis de doigt), `vues` (regarder un écran).
