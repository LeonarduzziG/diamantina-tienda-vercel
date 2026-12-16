// Limpieza: retira el service worker de FIT12 que quedó instalado en algunos navegadores.
// No borra el carrito ni ningún otro dato de la tienda.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('workbox-')) await caches.delete(key)
    await self.registration.unregister()
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url).catch(() => {})
  })())
})
