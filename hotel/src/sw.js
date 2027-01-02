/* Copie hors ligne : la page d'abord depuis le réseau (pour recevoir les nouveautés), sinon la copie gardée dans l'appareil. */
const NOM = 'meyssa-hotel-/*VERSION*/', FICHIERS = ['./', 'three.min.js', 'police.css', 'manifest.webmanifest', 'icone-180.png', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NOM).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('meyssa-hotel-') && k !== NOM).map(k => caches.delete(k)))).then(() => self.clients.claim())));
addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode !== 'navigate') return e.respondWith(caches.match(r, { ignoreSearch: true }).then(x => x || fetch(r)));
  // la page : la dernière version si Internet répond en moins de 2,5 secondes, sinon tout de suite la copie gardée dans l'appareil
  e.respondWith((async () => { const garde = await caches.match('./'); if (!garde) return fetch(r); try { const n = await Promise.race([fetch(r), new Promise((_, non) => setTimeout(non, 2500, new Error('réseau trop lent')))]); return n.ok || n.type === 'opaqueredirect' ? n : garde; } catch { return garde; } })());
});
