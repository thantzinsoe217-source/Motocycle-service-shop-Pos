/* Offline shell: keeps the app's own files so the page opens without internet. */
const VER = 'shop-v2';
const SAME = (u) => u.origin === self.location.origin;
async function cacheAssetsOf(html, c) {
  const urls = Array.from(new Set((html.match(/\/assets\/[^"'\s)]+/g) || [])));
  await Promise.all(urls.map((u) => c.match(u).then((h) => h || c.add(u)).catch(() => {})));
}
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    try {
      const c = await caches.open(VER);
      const res = await fetch('/', { cache: 'reload' });
      const html = await res.clone().text();
      await c.put('/', res); await cacheAssetsOf(html, c);
    } catch (err) { /* installed offline: nothing to precache */ }
    self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== VER) await caches.delete(k); await self.clients.claim(); })());
});
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (r.mode === 'navigate') {                                   // page: newest from network (and keep its files), saved copy when offline
    e.respondWith((async () => {
      const c = await caches.open(VER);
      try {
        const res = await fetch(r);
        if (res.ok) { const cp = res.clone(); e.waitUntil(cp.text().then((h) => c.put('/', new Response(h, { headers: { 'content-type': 'text/html; charset=utf-8' } })).then(() => cacheAssetsOf(h, c)))); }
        return res;
      } catch (err) { return (await c.match('/')) || Response.error(); }
    })());
    return;
  }
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  const img = r.destination === 'image' && /\/storage\/v1\/object\/public\//.test(u.pathname);
  if ((SAME(u) && (u.pathname.startsWith('/assets/') || /\.(png|svg|ico|webmanifest)$/.test(u.pathname))) || font || img) {
    e.respondWith((async () => {
      const c = await caches.open(VER);
      const hit = await c.match(r.url);                           // match by URL only (ignores crossorigin/mode differences)
      const net = fetch(r).then((res) => { if (res && (res.ok || res.type === 'opaque')) c.put(r.url, res.clone()); return res; }).catch(() => null);
      return hit || (await net) || Response.error();
    })());
  }
});
