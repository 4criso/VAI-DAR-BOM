// Permite "colocar na tela inicial" e abrir a página do bolão como app (sem as barras do navegador).
// Não guarda nada: sempre busca a versão mais nova na internet.
self.addEventListener('install', e=>self.skipWaiting());
self.addEventListener('activate', e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', ()=>{});
