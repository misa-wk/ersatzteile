// Nur damit Chrome die Seite als App installieren kann. Es wird nichts zwischengespeichert:
// Seiten werden immer frisch aus dem Netz geladen, die Daten liegen ohnehin im Gerätespeicher.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request));
});
