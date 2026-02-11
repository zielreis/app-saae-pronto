// ATUALIZADO PARA V8 (Isso força a atualização no celular)
const CACHE_NAME = 'saae-v11'; // Mude para v10 para garantir

// Lista de arquivos para salvar no celular
const ASSETS = [
  './',
  './index.html',
  './manifest.json', // ⚠️ Confira se o arquivo na sua pasta tem esse nome exato!
  './logo-192-v3.png', // Confira se suas imagens têm esse nome mesmo
  './logo-512-v3.png',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.31/jspdf.plugin.autotable.min.js'
];

// Instalação (Baixa os arquivos)
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  // Força o Service Worker a ativar imediatamente, sem esperar fechar a aba
  self.skipWaiting(); 
});

// Ativação (Limpa caches antigos v1, v2, v7...)
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  // Garante que o usuário já comece a usar a versão nova na hora
  return self.clients.claim();
});

// Intercepta buscas (Serve do cache se tiver, senão busca na web)
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});