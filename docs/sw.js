const CACHE_NAME = 'verbissinventur-v2';
const ASSETS = [
  './',
  './index.html',
  './app.js',
  './manifest.json',
  './styles/main.css',
  './data/species.json',
  './data/cantons.json',
  './data/codes.json',
  './i18n/de.json',
  './i18n/fr.json',
  './images/beschattung/beschattung_46pct.jpeg',
  './images/beschattung/beschattung_55pct.jpeg',
  './images/beschattung/beschattung_67pct.jpeg',
  './images/beschattung/beschattung_76pct.jpeg',
  './images/beschattung/beschattung_87pct.jpeg',
  './images/beschattung/beschattung_91pct.jpeg',
  './images/winterverbiss/code_l_gaemse.jpeg',
  './images/winterverbiss/code_l_schema.png',
  './images/winterverbiss/code_l_zeichnungen.jpeg',
  './images/winterverbiss/code_s_tanne.jpeg',
  './images/winterverbiss/code_s_buche.png',
  './images/winterverbiss/code_s_fichte.jpeg',
  './images/winterverbiss/code_a_1.jpeg',
  './images/winterverbiss/code_a_2.jpeg',
  './images/winterverbiss/code_d.jpeg',
  './images/winterverbiss/code_o.jpeg',
  './images/winterverbiss/messung_endtrieb.jpeg',
  './images/sommerverbiss/code_1_foto1.jpeg',
  './images/sommerverbiss/code_1_foto2.jpeg',
  './images/sommerverbiss/code_1_schema.jpeg',
  './images/messung/distanz_abc.png',
  './images/messung/endtrieb_detail.jpeg',
  './images/messung/endtrieb_branch.jpeg',
  './images/messung/endtrieb_null_1.jpeg',
  './images/messung/endtrieb_null_2.jpeg',
  './images/messung/endtrieb_ruler.jpeg',
  './images/messung/johannistrieb_1.jpeg',
  './images/messung/johannistrieb_2.jpeg',
  './images/messung/johannistrieb_3.jpeg',
  './images/messung/ersatztrieb_foto.jpeg',
  './images/messung/ersatztrieb_schema.jpeg',
  './images/messung/verzoegert_schema.png',
  './images/andere_schaeden/stammbruch_1.jpeg',
  './images/andere_schaeden/stammbruch_2.jpeg',
  './images/andere_schaeden/stammbruch_3.jpeg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS).catch(err => {
        console.warn('Some assets failed to cache:', err);
        return Promise.resolve();
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => new Response('Offline', { status: 503 }));
    })
  );
});
