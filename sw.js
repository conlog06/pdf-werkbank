/* PDF Werkbank – Service Worker
 * Hält App und Bibliotheken im Cache, damit der Editor auch offline startet.
 * Eigene Dateien: erst Netz, dann Cache (Updates kommen sofort an).
 * Bibliotheken und Schriften vom CDN: erst Cache, dann Netz (sie ändern sich nie).
 */
const VERSION = 'pdf-werkbank-v21';
const APP = ['./', 'index.html', 'library.html', 'js/ai.js', 'js/i18n.js', 'js/i18n-en.js', 'js/lazy.js', 'js/report.js', 'js/uni.js', 'js/anki.js', 'js/batch.js', 'js/ledger.js', 'js/libchat.js', 'js/cite.js', 'js/einvoice.js', 'js/pdfa.js', 'js/scan.js', 'js/stats.js', 'js/app.js', 'js/calc.js', 'js/cloud.js', 'js/compare.js', 'js/config.js', 'js/content-engine.js', 'js/convert.js', 'js/decrypt.js', 'js/diag.js', 'js/gdrive.js', 'js/library.js', 'js/palette.js', 'js/photos.js', 'js/search.js', 'js/sign.js', 'js/share.js', 'js/store.js', 'js/sync.js', 'js/tasks.js', 'js/templates.js', 'js/tools.js', 'js/update.js', 'js/wbfile.js', 'js/vendor/fontkit.umd.min.js', 'js/vendor/pdf-lib-crypt.min.js', 'js/vendor/qrcode.js', 'js/vendor/supabase.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'fonts/pdfa/WBSans-Regular.ttf', 'fonts/pdfa/WBSans-Bold.ttf'];
const CDN = [
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(APP);
    await Promise.all(CDN.map(u => c.add(new Request(u, { mode: 'cors' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  // Android „Teilen → PDF Werkbank“: Dateien zwischenlagern, Bibliothek importiert sie
  if (req.method === 'POST' && new URL(req.url).pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const fd = await req.formData(), c = await caches.open('pdfwb-share');
        let n = 0;
        for (const f of fd.getAll('pdf')) if (f && f.size) await c.put(new Request(new URL('shared/' + Date.now() + '-' + (n++) + '?name=' + encodeURIComponent(f.name || 'Geteilt.pdf'), self.registration.scope)), new Response(f));
      } catch (err) { /* egal */ }
      return Response.redirect(new URL('library.html?shared=1', self.registration.scope).href, 303);
    })());
    return;
  }
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const cdn = /cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(url.host);
  if (!sameOrigin && !cdn) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    if (cdn) {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      return (await c.match(req)) || (await c.match('index.html'));
    }
  })());
});

/* Klick auf eine Erinnerung: vorhandenes Fenster nach vorn holen oder die Bibliothek öffnen */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || 'library.html', self.registration.scope).href;
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const w = list.find(c => c.url.includes('library.html')) || list[0];
    if (w) { await w.focus(); if (w.navigate && !w.url.includes('library.html')) return; return; }
    return self.clients.openWindow(url);
  })());
});
