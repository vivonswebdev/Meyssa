// Garde le jeu en mémoire pour jouer sans réseau. La version change à chaque assemblage : l'ancienne copie est alors remplacée.
const VERSION = 'meyssa-/*VERSION*/', JEU = ['./', 'three.min.js', 'police.css', 'manifest.webmanifest', 'icone-192.png'];
addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(JEU)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('meyssa-') && n !== VERSION).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // la page : le réseau d'abord, pour avoir toujours la dernière version, sinon la copie ; le reste : la copie d'abord
  e.respondWith(r.mode === 'navigate' ? fetch(r).catch(() => caches.match('./')) : caches.match(r).then(x => x || fetch(r)));
});
