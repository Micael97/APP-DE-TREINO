// Service Worker do App de Treino — suporte offline na academia + cache de fotos + notificações
const APP_CACHE = "treino-app-v5";
const PHOTO_CACHE = "treino-photos-v1";

const APP_SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./assets/logo.jpg",
  "./js/app.js",
  "./js/config.js",
  "./js/state.js",
  "./js/data/treinos.js",
  "./js/data/equipamentos.js",
  "./js/data/aquecimento.js",
  "./js/data/anatomia-dados.js",
  "./js/modules/treino.js",
  "./js/modules/fotos.js",
  "./js/modules/cardio.js",
  "./js/modules/avaliacao.js",
  "./js/modules/fadiga.js",
  "./js/modules/corpo.js",
  "./js/modules/desempenho.js",
  "./js/modules/aquecimento.js",
  "./js/modules/anatomia.js",
  "./js/modules/anatomia3d.js",
  "./js/modules/calendario.js",
  "./js/modules/gerenciar.js",
  "./js/modules/sync.js",
  "./js/modules/notificacoes.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(APP_CACHE)
      .then(cache => Promise.allSettled(APP_SHELL_ASSETS.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k !== APP_CACHE && k !== PHOTO_CACHE)
          .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Nunca intercepta chamadas ao Google Apps Script (sincronização da planilha)
  if (url.hostname.includes("script.google.com") || url.hostname.includes("googleusercontent.com")) {
    return;
  }

  // Cache-first para banco de fotos de exercícios (free-exercise-db)
  if (
    (url.hostname === "cdn.jsdelivr.net" || url.hostname === "raw.githubusercontent.com") &&
    url.pathname.includes("free-exercise-db")
  ) {
    event.respondWith(
      caches.open(PHOTO_CACHE).then(async cache => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) cache.put(req, fresh.clone());
          return fresh;
        } catch (_) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Network-first com fallback para cache nos arquivos locais do app
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then(fresh => {
          if (fresh && fresh.ok) {
            const copy = fresh.clone();
            caches.open(APP_CACHE).then(cache => cache.put(req, copy)).catch(() => {});
          }
          return fresh;
        })
        .catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(cached => {
          if (cached) return cached;
          if (req.mode === "navigate") return caches.match("./index.html");
          return Response.error();
        }))
    );
  }
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow("./index.html");
    })
  );
});
