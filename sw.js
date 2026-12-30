const CACHE_NAME = 'zakaty-v1.0.0';
const CORE_ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './assets/css/main.css',
    './assets/js/data.js',
    './assets/js/api.js',
    './assets/icons/icon.svg',
    './assets/icons/icon-192.png',
    './assets/icons/icon-512.png',
    './pages/zakat_fitr.html',
    './pages/zakat_advanced.html',
    './pages/zakat_business.html',
    './pages/zakat_debts.html',
    './pages/zakat_distribution.html',
    './pages/zakat_infographic.html',
    './pages/zakat_faq_debt.html',
    './pages/currency_converter.html',
    './pages/gold_table.html'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(CORE_ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);

    // الطلبات الخارجية (APIs الأسعار): الشبكة أولاً
    if (url.origin !== self.location.origin) {
        event.respondWith(
            fetch(event.request).catch(() => caches.match(event.request))
        );
        return;
    }

    // الملفات المحلية: الكاش مع التحديث في الخلفية (Stale-While-Revalidate)
    event.respondWith(
        caches.match(event.request).then((cached) => {
            const networkFetch = fetch(event.request).then((response) => {
                if (response && response.status === 200) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
                }
                return response;
            }).catch(() => cached);
            return cached || networkFetch;
        })
    );
});
