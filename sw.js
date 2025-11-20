const CACHE_NAME = 'traday-v1'
const urlsToCache = [
    '/',
    '/index.html',
    '/manifest.json',
    '/favicon.svg'
]

// Installation du Service Worker
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(urlsToCache)
            })
    )
})

// Activation du Service Worker
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName)
                    }
                })
            )
        })
    )
})

// Stratégie de cache : Network First, puis Cache
self.addEventListener('fetch', (event) => {
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                // Cloner la réponse
                const responseToCache = response.clone()

                caches.open(CACHE_NAME)
                    .then((cache) => {
                        cache.put(event.request, responseToCache)
                    })

                return response
            })
            .catch(() => {
                return caches.match(event.request)
            })
    )
})

