const CACHE = 'de-book-v14-grammar';
const ASSETS = [
    './',
    './index.html',
    './main.js?v=10',
    './videos-data.js?v=6',
    './explain-data.js',
    './letters-data.js?v=3',
    './audio-data.js?v=1',
    './grammar-ar-de.js?v=3',
    './quiz-l1.js',
    './quiz-l2.js',
    './quiz-l3.js',
    './quiz-l4.js',
    './exams-data.js',
    './main.css?v=9',
    './manifest.webmanifest',
    './icon-192.png',
    './icon-512.png',
    './apple-touch-icon.png',
    './GT-America-Standard-Bold.woff2',
    './GT-America-Standard-Medium.woff2',
    './GT-America-Standard-Regular.woff2',
    './SeasonMix-Medium.woff2',
    './SeasonMix-Regular.woff2'
];

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key.startsWith('de-book-') && key !== CACHE).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (request.headers.has('range') || request.destination === 'video' || /\.mp4$/i.test(url.pathname)) return;
    if (request.mode === 'navigate') {
        event.respondWith(fetch(request, { cache: 'no-cache' }).catch(() => caches.match('./index.html')));
        return;
    }
    if (url.pathname.endsWith('/videos-data.js')) {
        event.respondWith(fetch(request, { cache: 'no-cache' }).catch(() => caches.match(request)));
        return;
    }

    event.respondWith(
        caches.match(request).then((cached) => {
            if (cached) return cached;
            return fetch(request)
                .then((response) => {
                    if (response && response.status === 200 && response.type === 'basic') {
                        const copy = response.clone();
                        caches.open(CACHE).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() => (request.mode === 'navigate' ? caches.match('./index.html') : undefined));
        })
    );
});
