// Offline cache for the installed phone app.
// Cache first, refresh in the background: the app opens instantly even with weak or no signal in the car,
// and a newly published version is downloaded quietly and used from the next launch.
// Files are refreshed all together, so a launch never mixes a new page with an old script.
const CACHE = 'tooner-v3', FILES = ['./', './app.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];
const fetchAll = () => Promise.all(FILES.map(f => fetch(f, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(f + ' ' + r.status); return [f, r]; })));
async function refreshAll(){
  try { const got = await fetchAll(), c = await caches.open(CACHE); await Promise.all(got.map(([f, r]) => c.put(f, r))); } catch(e){ /* offline or mid-publish: keep what we have */ }
}
self.addEventListener('install', e => { e.waitUntil(fetchAll().then(async got => { const c = await caches.open(CACHE); await Promise.all(got.map(([f, r]) => c.put(f, r))); }).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const nav = req.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(nav ? './' : req, { ignoreSearch: true });
    if (hit){ if (nav) e.waitUntil(refreshAll()); return hit; }
    try { return await fetch(req); } catch(err){ return new Response('Offline', { status: 503 }); }
  }));
});
