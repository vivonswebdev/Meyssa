# Meyssa, la patronne des Patatras — ROADMAP

Jeu pour apprendre à compter (page web, téléphone d'abord). Univers original, aucune photo, aucun nom de famille.
Point de retour : première version complète, commit `cd23ee7`.

| Élément | Statut | Preuve ou prochaine action |
|---|---|---|
| Quatorze façons de compter (pierres, rocher, pont, gamelles, crêpes, caisse, horloge, n'importe quoi !, suite, rangement, dizaines, nombres en néerlandais, petites histoires, calcul) | TERMINÉ ET TESTÉ | `tests/doigt.mjs` : chacune jouée uniquement au doigt, à quatre niveaux, téléphone debout et couché. `tests/aiguilles.mjs` : horloge réglée en tirant les deux aiguilles |
| Questions justes, réponses proposées toutes différentes | TERMINÉ ET TESTÉ | `tests/calculs.mjs` : 41 600 questions au hasard, 0 problème |
| Niveau qui suit l'enfant, savoir par savoir | TERMINÉ ET TESTÉ | Trois enfants simulés : en retard 78 % de réussite du premier coup, un peu en retard 78 %, à l'aise 99 %. Simulation seulement : à vérifier en la regardant jouer |
| Histoire : 10 quartiers, 100 chantiers, 10 grosses colères, fin | TERMINÉ ET TESTÉ | `tests/robot.mjs` : les 100 chantiers joués par un robot qui se trompe 0, 20, 35 et 60 fois sur cent, et dans les quatre langues : aucun blocage, 24 Patatras sur 24 rencontrés |
| On ne perd jamais, aide puis réponse montrée, la question revient | TERMINÉ ET TESTÉ | Même robot à 60 % d'erreurs ; `tests/modes.mjs` : le rattrapage rejoue chaque question ratée puis vide la liste |
| Dix jeux libres, dont le jeu à deux où il faut appuyer ensemble | TERMINÉ ET TESTÉ | `tests/modes.mjs` : chacun joué jusqu'à son écran de fin dans les quatre langues ; appuyer seul ne suffit pas |
| Cartons surprises, 24 Patatras, 24 chapeaux, boulons | TERMINÉ ET TESTÉ | Captures des 24 chapeaux portés, ouverture filmée image par image |
| Page des parents : temps, réussite, à revoir, limite par jour, voix, tout effacer | TERMINÉ ET TESTÉ | `tests/modes.mjs` pour la limite, captures pour l'affichage |
| Dix tailles d'écran, debout et couché | TERMINÉ ET TESTÉ | `tests/tailles.mjs` : de 320×568 à 1440×900, 33 écrans par taille, rien ne dépasse, aucun visage caché |
| Français, néerlandais, anglais, arabe (de droite à gauche) | IMPLÉMENTÉ NON VÉRIFIÉ | `tests/textes.mjs` : 333 textes par langue, aucun manquant. À relire par quelqu'un dont c'est la langue |
| Mémoire graphique | TERMINÉ ET TESTÉ | `tests/memoire.mjs` : stable après 168 chantiers et deux tours des menus |
| Sons et musique fabriqués par le jeu | IMPLÉMENTÉ NON VÉRIFIÉ | `tests/sons.mjs` : aucun son muet ni trop fort. Personne ne les a écoutés : à écouter sur un vrai appareil |
| Consignes lues à voix haute (voix de l'appareil) | IMPLÉMENTÉ NON VÉRIFIÉ | La voix dépend du téléphone : à essayer en vrai, surtout le néerlandais |
| Jeu sans Internet | IMPLÉMENTÉ NON VÉRIFIÉ sur un vrai iPhone | Tout le jeu est gardé dans l'appareil dès la première ouverture, un petit mot le dit sur l'accueil. `tests/horsligne.mjs` (Chrome, 2 janvier 2027) : réseau muet (page en 2,6 s), réseau en panne, réseau coupé puis partie lancée, aucun fichier manquant. Prochaine action : mode avion sur un iPhone |
| Toucher et fluidité sur un vrai iPhone ou iPad | IMPLÉMENTÉ NON VÉRIFIÉ | Le jeu baisse seul sa qualité d'image s'il rame. À essayer en vrai |
| Site Vercel, mis à jour à chaque envoi sur `main` | TERMINÉ ET TESTÉ | https://meyssa-patatras.vercel.app (dépôt `vivonswebdev/Meyssa`) : page en ligne identique à celle testée, ouverte dans un vrai navigateur (Mac M4), premier chantier lancé, 6 à 7 ms de calcul par image en 2048×1536 |
