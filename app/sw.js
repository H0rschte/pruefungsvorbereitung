/* Offline-Betrieb für iPhone und Browser (nur über https oder localhost).
   Erst das Netz, damit Änderungen sofort ankommen; ohne Netz oder nach 3 Sekunden der Zwischenspeicher.
   Neue Dateien in DATEIEN eintragen und VERSION hochzählen. */
const PRAEFIX = 'pruefungsvorbereitung-';
const VERSION = PRAEFIX + '1';
const DATEIEN = [
  './', 'index.html', 'style.css', 'kern.js', 'app.js', 'manifest.webmanifest',
  'inhalte/teil1.js', 'inhalte/teil2.js', 'inhalte/teil3.js', 'inhalte/abkuerzungen.js', 'inhalte/tests.js',
  'vendor/fonts/inter-latin-wght-normal.woff2', 'vendor/fonts/inter-latin-ext-wght-normal.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  /* Nur eigene alte Speicher löschen: Auf derselben Adresse können andere Apps liegen */
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PRAEFIX) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const netz = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    netz.catch(() => {});
    try {
      return await Promise.race([netz, new Promise((_, nein) => setTimeout(nein, 3000))]);
    } catch (err) {
      return (await cache.match(e.request, { ignoreSearch: true })) || netz;
    }
  })());
});
