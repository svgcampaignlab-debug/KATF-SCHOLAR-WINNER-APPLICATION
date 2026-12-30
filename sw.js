/* KATF SCHOLAR WINNER: ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യാനും നെറ്റ് ഇല്ലാത്തപ്പോൾ തുറക്കാനും */
const CACHE = 'ksw-app-v1';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('ksw-app-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const own = u.origin === location.origin, font = /(^|\.)(fonts\.googleapis|fonts\.gstatic)\.com$/.test(u.hostname);
  if (!own && !font) return;                       /* പരീക്ഷാ വിവരങ്ങൾ ഒരിക്കലും cache ചെയ്യില്ല */
  const keep = res => { if (res.ok) { const c = res.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(r.mode === 'navigate' ? './' : r, c))); } return res; };
  if (font) e.respondWith(caches.match(r).then(m => m || fetch(r).then(keep)));
  else e.respondWith(fetch(r).then(keep).catch(() => caches.match(r.mode === 'navigate' ? './' : r).then(m => m || Response.error())));
});
