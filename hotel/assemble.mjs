// Assemble le jeu : colle les fichiers de src/ dans public/index.html (lisible, aucune compression) et numérote la copie hors ligne.
import { readFileSync as lit, writeFileSync as ecrit, existsSync } from 'node:fs';
import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process';
const code = ['base', 'textes', 'heros', 'monstres', 'sauve', 'sons', 'plans', 'hotel', 'icones', 'themes', 'scene', 'chasse', 'fuite', 'ascenseur', 'tartes', 'boss', 'niveaux', 'horsligne', 'jeu'].map(f => lit(`src/${f}.js`, 'utf8').trim()).join('\n\n');
ecrit('/tmp/hotel-verif.mjs', code); execFileSync(process.execPath, ['--check', '/tmp/hotel-verif.mjs'], { stdio: 'inherit' });
ecrit('public/index.html', lit('src/page.html', 'utf8').replace('/*CODE*/', () => code));
const somme = createHash('sha256'); for (const f of ['index.html', 'three.min.js', 'police.css', 'manifest.webmanifest']) if (existsSync(`public/${f}`)) somme.update(lit(`public/${f}`));
const version = somme.digest('hex').slice(0, 10); if (existsSync('src/sw.js')) ecrit('public/sw.js', lit('src/sw.js', 'utf8').replace('/*VERSION*/', version));
console.log('public/index.html', (lit('public/index.html').length / 1024).toFixed(0) + ' Ko, version', version);
