// Uso sin conexión. Primero la red; si falla, la copia guardada. V debe coincidir con el ?v= de index.html.
const V = 4, C = "idiomas-" + V, FIXED = ["./", "index.html", "manifest.json?v=" + V, "icono.svg?v=" + V, "icono-192.png?v=" + V, ...["texto-400", "texto-700", "azulejo", "londres", "rio", "paris"].map(f => "letras/" + f + ".woff2"), ...["estilo.css", "quiz.js", "gramatica.js", "tiempos.js", "material.js", "datos.js", "calle.js", "qrcode.min.js", "app.js"].map(f => f + "?v=" + V)];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(FIXED)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith("idiomas-") && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (u.origin !== location.origin || e.request.method !== "GET") return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then(r => { if (r.ok && e.request.mode !== "navigate") { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.open(C).then(c => c.match(e.request).then(r => r || (e.request.mode === "navigate" ? c.match("index.html") : Response.error())))));
});
