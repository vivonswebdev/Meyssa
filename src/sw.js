// Garde le jeu en mémoire pour jouer sans réseau. La version change à chaque assemblage : l'ancienne copie est alors remplacée.
const VERSION = 'meyssa-/*VERSION*/', JEU = ['./', 'three.min.js', 'police.css', 'manifest.webmanifest', 'icone-192.png'];
addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(JEU)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('meyssa-') && n !== VERSION).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode !== 'navigate') return e.respondWith(caches.match(r, { ignoreSearch: true }).then(x => x || fetch(r)));
  // la page : la dernière version si Internet répond en moins de 2,5 secondes, sinon tout de suite la copie gardée dans l'appareil
  e.respondWith((async () => { const garde = await caches.match('./'); if (!garde) return fetch(r); try { const n = await Promise.race([fetch(r), new Promise((_, non) => setTimeout(non, 2500, new Error('réseau trop lent')))]); return n.ok || n.type === 'opaqueredirect' ? n : garde; } catch { return garde; } })());
});
