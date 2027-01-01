// Dessine les icônes avec le moteur du jeu : node outils/icones.mjs (le jeu doit être servi, voir tests/h.mjs)
import { writeFileSync } from 'node:fs'; import { ouvre, AVANCE } from '../tests/h.mjs';
const { b, p } = await ouvre({ w: 1024, h: 1024, d: 1, touch: false, init: AVANCE(0) });
for (const n of [512, 192, 180]) { const u = await p.evaluate(n => { const c = document.createElement('canvas'); c.width = c.height = 1024; jeu.cliche(c, { heros: 'repos', humeur: 'fache', fond: '#ffd400', lignes: '#ffffff', cam: [[.46, 1.56, 1.4], [0, 1.61, 0], 30], vent: -.6 }); const g = c.getContext('2d'); g.strokeStyle = '#150f22'; g.lineWidth = 34; g.strokeRect(0, 0, 1024, 1024); const d = document.createElement('canvas'); d.width = d.height = n; const q = d.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(c, 0, 0, n, n); return d.toDataURL('image/png'); }, n); writeFileSync(`public/icone-${n}.png`, Buffer.from(u.split(',')[1], 'base64')); }
await b.close();
