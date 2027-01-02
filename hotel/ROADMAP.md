# ROADMAP — Meyssa, la reine des bêtises

En ligne : https://meyssa-hotel.vercel.app (chaque envoi sur `main` met le site à jour).

| Élément | Statut | Preuve |
|---|---|---|
| 48 chambres, six étages de haut en bas (25, P13, P8, P4, P2, GF) | TERMINÉ ET TESTÉ | `robot` en normal : 48 sur 48 avec un joueur adroit et avec un joueur moyen ; 48 sur 48 en « Tranquille » ; 45 sur 48 en « Tornade » (voulu) |
| Aucune mission impossible | TERMINÉ ET TESTÉ | `faisable` : 119 étages regardés, 0 problème |
| Défaites, dernier cœur perdu | TERMINÉ ET TESTÉ | `robot` avec `NUL=1` : aucun blocage (la première version se figeait à ce moment-là) |
| Six boss | TERMINÉ ET TESTÉ | `boss 6` : « Tranquille » 36 sur 36 ; « Chipie » 29 sur 36 ; « Tornade » 12 sur 36 |
| Course, escalator, toboggan, parking -2, ascenseur, tartes | TERMINÉ ET TESTÉ | `robot`, captures regardées |
| Huit jeux libres | TERMINÉ ET TESTÉ | `robot` sans `SANS=1`, sauf « À deux » |
| « À deux » avec Kays ou Naël | IMPLÉMENTÉ NON VÉRIFIÉ | écran vérifié dans toutes les tailles ; jamais joué à deux personnes |
| Toutes les tailles d'écran | TERMINÉ ET TESTÉ | `tailles` : du petit téléphone (320 × 568) à l'ordinateur, debout et couché, 26 écrans |
| Quatre langues | IMPLÉMENTÉ NON VÉRIFIÉ | complètes et sans dépassement ; pas relues par quelqu'un dont c'est la langue (écriture arabe de Kays et Naël à confirmer) |
| Musique et bruitages | IMPLÉMENTÉ NON VÉRIFIÉ | `sons` : aucun son muet ni trop fort ; personne ne les a encore écoutés |
| Joystick visible partout (étages, tartes, combats, courses, à deux), qui suit le pouce ; manette de jeu branchée aussi dans les courses | TERMINÉ ET TESTÉ en simulation, IMPLÉMENTÉ NON VÉRIFIÉ sur un vrai iPhone et avec une vraie manette | `tests/joystick.mjs` en 390 × 844, 844 × 390, 1024 × 768 et 320 × 568 (2 janvier 2027) ; `tailles`, `doigt`, `textes`, `horsligne` repassés. Retour arrière : commit `fa15e58` |
| Mémoire | TERMINÉ ET TESTÉ | `memoire` : stable après six tours |
| Jeu sans Internet | IMPLÉMENTÉ NON VÉRIFIÉ sur un vrai iPhone | Tout le jeu est gardé dans l'appareil dès la première ouverture, un petit mot le dit sur l'accueil. `tests/horsligne.mjs` (Chrome, 2 janvier 2027) : réseau muet (page en 2,6 s), réseau en panne, réseau coupé puis partie lancée, aucun fichier manquant. Prochaine action : mode avion sur un iPhone |
| Vrai iPhone, vrai iPad | À FAIRE | testé en simulation et dans un navigateur sur Mac |

## Prochaine action

Regarder Meyssa jouer dix minutes : où elle bloque, ce qui la fait rire, ce qu'elle refait. Régler ensuite la difficulté et les bêtises d'après ça.
