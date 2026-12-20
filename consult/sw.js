/*
  글라스패밀리 고객 상담실 PWA Service Worker
  전략: stale-while-revalidate (캐시를 먼저 돌려주고, 백그라운드에서 최신판으로 갱신)
  캐시 버전: consult-v1 (파일을 바꿀 때 CACHE_NAME을 올리면 옛 캐시가 정리됩니다)
*/
const CACHE_NAME = 'consult-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // 같은 출처(상담실 경로)만 캐시 대상. 블로그·공식 안내 등 외부 링크는 그대로 네트워크로 보냄.
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(handleFetch(req));
});

async function handleFetch(req) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(req, { ignoreSearch: true });

  const networkPromise = fetch(req)
    .then(async (res) => {
      if (res && res.status === 200 && res.type === 'basic') {
        await cache.put(req, res.clone());
      }
      return res;
    })
    .catch(() => null);

  if (cached) {
    // 캐시를 즉시 응답하고, 최신 응답은 뒤에서 받아 캐시에 반영
    networkPromise.catch(() => {});
    return cached;
  }

  const fresh = await networkPromise;
  if (fresh) return fresh;

  // 오프라인: 페이지 이동이면 캐시된 index.html로 폴백
  if (req.mode === 'navigate') {
    const fallback = await cache.match('./index.html');
    if (fallback) return fallback;
  }

  return new Response('오프라인 상태입니다. 인터넷에 연결한 뒤 다시 열어 주세요.', {
    status: 504,
    statusText: 'Offline',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
