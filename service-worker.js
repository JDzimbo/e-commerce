// ============================================================
// JDstore — Service Worker (offline caching)
// ============================================================

const CACHE_NAME = "jdstore-v1";
const CACHE_URLS = [
  "/e-commerce/",
  "/e-commerce/index.html",
  "/e-commerce/pages/products.html",
  "/e-commerce/css/style.css",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CACHE_URLS).catch(err => {
      console.warn("Some cache files failed:", err);
    }))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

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
      return cached || fetch(event.request).then(response => {
        if (response.status === 200 && 
            (url.endsWith(".html") || url.endsWith(".css") || url.endsWith(".js"))) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached || caches.match("/e-commerce/"));
    })
  );
});