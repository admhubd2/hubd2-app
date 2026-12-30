// Guarda só a casca (tela de abertura e ícones) para o app abrir rápido. O sistema em si sempre vem do Google, atualizado.
// v3 (30/12/2026): ao atualizar, apaga só as cópias antigas da HubD2. Antes apagava também as dos outros aplicativos deste mesmo endereço.
const PREFIXO = 'hubd2-casca-', CACHE = PREFIXO + 'v3';
const ARQS = ['./', 'index.html', 'manifest.webmanifest', 'logo.png', 'icone-192.png', 'icone-512.png', 'icone-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return; // o Google (sistema e login) nunca passa por aqui
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; }).catch(() => caches.open(CACHE).then(k => k.match(e.request, { ignoreSearch: true }))));
});
