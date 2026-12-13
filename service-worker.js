// ============================================================
// JDstore — Service Worker (offline caching + auto-update)
// ============================================================

const CACHE_NAME = "jdstore-v2"; // Bumped version to force update
const CACHE_URLS = [
  "/e-commerce/",
  "/e-commerce/index.html",
  "/e-commerce/pages/products.html",
  "/e-commerce/css/style.css",
];

// Install: cache essential files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CACHE_URLS).catch(err => {
      console.warn("Some cache files failed:", err);
    }))
  );
  self.skipWaiting(); // Force new service worker to activate immediately
});

// Activate: clean old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: serve from cache, fallback to network
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  
  const url = event.request.url;
  if (url.includes("firebase") || url.includes("firestore") || 
      url.includes("googleapis") || url.includes("emailjs") ||
      url.includes("sentry") || url.includes("googletagmanager")) {
    return;
  }
  
  event.respondWith(
    caches.match(event.request).then(cached => {
      // Network first for HTML to ensure fresh content, fallback to cache
      if (url.endsWith(".html") || url.endsWith("/")) {
        return fetch(event.request).then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return response;
        }).catch(() => cached || caches.match("/e-commerce/"));
      }
      
      // Cache first for CSS/JS/images
      return cached || fetch(event.request).then(response => {
        if (response.status === 200 && 
            (url.endsWith(".css") || url.endsWith(".js") || url.endsWith(".png"))) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
    })
  );
});