// Louise ist umgezogen: alte Offline-Fassung abschalten. Zwischenspeicher bleiben, die neue Adresse räumt sie auf.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
