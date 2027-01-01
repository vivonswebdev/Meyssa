# Meyssa, patronne des Patatras — notes de conception

Les Patatras : petites créatures en fourrure, bruyantes, têtues, maladroites. On les a virées de partout. Meyssa ouvre leur refuge : c'est elle la patronne.
Idée forte : chaque défaut est un pouvoir (celui qui tape casse les rochers). Jamais le mot « école », jamais « faux », jamais perdu.
Les maths SONT l'action : atteindre un total pour casser un rocher, sauter sur un pont gradué, servir des gamelles, partager, payer, régler l'horloge.

Style : monde en carton découpé et peint (tranches ondulées, scotch, feutre) + créatures en vraie fourrure 3D qu'on caresse au doigt. Interface = panneaux de carton peints.
Couleurs : kraft #D9A869, encre #2A1B3D, blanc peint #FFF9EE, scotch menthe #2EC4B6, corail #FF5D5D, tournesol #FFC233, violet #7C5CFF.
Polices : Londrina Solid (titres, nombres), Andika (textes, faite pour les lecteurs débutants), Lalezar + Changa (arabe).

10 quartiers × 10 chantiers ; le 10e = une grosse colère à calmer (questions mélangées, puis respiration), le Patatras rejoint la bande.
12 mécaniques : roche, reste, pont, gamelles, partage, caisse, horloge, nimporte, suite, range, dizaines, mots (nombres en néerlandais), probleme.
Moteur : niveau par compétence qui suit ses réussites ; 1re erreur = aide visuelle, 2e = on montre et elle refait ; l'erreur revient plus tard.
Modes : histoire, à deux (on ne gagne qu'en s'aidant), tempête de cailloux, n'importe quoi !, tables, caisse, nombres en néerlandais, respire, défi du jour, révision.
Refuge : les Patatras s'y promènent, on les caresse ; les bâtiments apparaissent ; cartons surprises ; chapeaux et objets contre des boulons.
Parents : maintien 3 s ; temps, réussite par compétence, à revoir, limite par jour, voix, langue, effacer.
Interdits : photo, nom de famille, personnage connu, cornes de diable, symbole religieux, remarque blessante sur elle.
Construction : src/*.js → node assemble.mjs → public/index.html. Serveur de test : port 8127.
