// service-worker.js - INTZ v11.3.0 compact dashboard
const CACHE = "intervall-cache-v1130-compact-dashboard-v2";
const APP_ASSETS = [
  "./", "./index.html", "./style.css", "./manifest.json", "./spa-router.js",
  "./session-store.js", "./tcx-io.js", "./supabase-client.js", "./cloud-sync.js",
  "./settings-core.js", "./settings-view.js", "./log-view.js", "./main.js",
  "./dashboard-ui.js", "./builder.js", "./results.js"
];

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_ASSETS)));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function addDashboardUi(response) {
  if (!response) return response;
  const type = response.headers.get("content-type") || "";
  if (!type.includes("text/html")) return response;
  let html = await response.text();
  if (!html.includes("dashboard-ui.js")) {
    html = html.replace("</body>", '<script src="./dashboard-ui.js"></script>\n</body>');
  }
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      let response;
      try {
        response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(request, response.clone());
        }
      } catch (error) {
        response = await caches.match(request);
        if (!response) throw error;
      }
      if (request.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname.endsWith("/INTZ/")) {
        return addDashboardUi(response);
      }
      return response;
    })());
    return;
  }

  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
