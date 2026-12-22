self.addEventListener('install', function () {
	self.skipWaiting();
});

self.addEventListener('activate', function (event) {
	event.waitUntil(
		caches
			.keys()
			.then(function (names) {
				return Promise.all(
					names.map(function (name) {
						return caches.delete(name);
					})
				);
			})
			.then(function () {
				return self.registration.unregister();
			})
			.then(function () {
				return self.clients.matchAll({ type: 'window' });
			})
			.then(function (pages) {
				pages.forEach(function (page) {
					page.navigate(page.url);
				});
			})
	);
});
