// Guarda o jogo no aparelho para funcionar sem internet.
const CACHE = 'palavra-secreta-v5';
const ARQUIVOS = ['./', 'index.html', 'palavras.js', 'jogo.js', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'icone-apple.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('palavra-secreta-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const fonte = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !fonte) return;
  const guardar = r => {
    if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia))); }
    return r;
  };
  // Fontes: do aparelho primeiro. Jogo: da internet primeiro, para receber atualizações.
  e.respondWith(fonte
    ? caches.match(e.request).then(r => r || fetch(e.request).then(guardar))
    : fetch(e.request).then(guardar).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
