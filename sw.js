// Minimaler Service Worker: macht das Buchungssystem installierbar. Es wird bewusst nichts zwischengespeichert,
// damit nach Updates immer der aktuelle Stand geladen wird (Tickets und Zahlen müssen immer live sein).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
