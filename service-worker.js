self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open('school-cafeteria-cache').then(function(cache) {
            return cache.addAll([
                'index.html',
                'user.html',
                'admin_login.html',
                'admin.html',
                'payment_success.html',
                'styles.css',
                // Добавьте все необходимые ваши ресурсы
                'icon-192x192.png',
                'icon-512x512.png',
            ]);
        })
    );
});

self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request).then(function(response) {
            return response || fetch(event.request);
        })
    );
});
