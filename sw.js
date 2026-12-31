// 離線支援：把 App 的程式檔存在手機裡，沒有網路時也打得開、看得到已記錄的旅程。
// 地圖底圖和地名查詢仍然需要網路。
// 下面的版本碼與檔案清單由 scripts/postexport.mjs 在打包後填入。
const VERSION = 'f01bf51ebf44';
const CACHE = 'tabiseki-' + VERSION;
// 場景插畫很多，不一次全部下載：看過哪一張才存哪一張，而且更新版本時保留（檔名帶內容碼，不會過期）
const IMAGES = 'tabiseki-images';
const isImage = (href) => /\/assets\/assets\/(scenes|props|poi|weather)\//.test(href);
const FILES = ["./_expo/static/css/maplibre-gl-8f3221abbffa7718a35923fba0bc1e56.css","./_expo/static/js/web/__common-93c86ca23cc7947d20125c5dcefd8152.js","./_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","./_expo/static/js/web/_layout-1992c3d0074ee7995566d480651b3f09.js","./_expo/static/js/web/_layout-efc6c1aacd6153d70b41191c41bf4071.js","./_expo/static/js/web/album-b321c2878d695bb3cca89c42677e75c3.js","./_expo/static/js/web/entry-e7c7a2699ca31072804036aec8b0efb0.js","./_expo/static/js/web/index-f0992b2abba6d1a96fd47f5f5efc3396.js","./_expo/static/js/web/map-9bbbbe5164f447027295208466c0f473.js","./_expo/static/js/web/trip-a881e3bf400cce535538d75f6ee9632b.js","./assets/assets/art/camera.5ba14afb0d1ebea319036260274501ed.png","./assets/assets/art/deer.204fb1c2395135da7993ca6c11647cb4.png","./assets/assets/art/hat.cf664ca9d474d345e2dca7ae74ad7bb7.png","./assets/assets/art/hiker.67ed1caf25d9329164886f4ce3ff800a.png","./assets/assets/art/map.358171892e3c08fee599601fa016d2e9.png","./assets/assets/art/mountain.540799d8f5f3fdbe8527dac6f922a642.png","./assets/assets/art/suitcase.ec7589322357e6a458d06fe5d6580022.png","./assets/assets/art/tent.280113f24676fcb9bb562502664fe0a4.png","./assets/assets/art/trees.51aeb45251678f9f1478a4a9bce20b82.png","./assets/assets/modes/air.84a1223047295b892085c9b5f2beeccc.png","./assets/assets/modes/bus.298fbe1b40657d0851d8eeaaff247112.png","./assets/assets/modes/car.0172c479da72c55a6c6de89a91137c97.png","./assets/assets/modes/ferry.cf5727ec9ce3197c32add136d63ac426.png","./assets/assets/modes/train.d37385c45ea56987bc62bcb154b432d6.png","./assets/assets/modes/walk.beac9e0f3622ca029f985754c0046c60.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","./icon-180.png","./icon-192.png","./manifest.json"];
const INDEX = new URL('./index.html', self.registration.scope).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(
        [INDEX, ...FILES.map((f) => new URL(f, self.registration.scope).href)].map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tabiseki-') && k !== CACHE && k !== IMAGES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;

  // 開啟頁面：有網路就拿最新版，沒網路才用存好的版本
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.status >= 500) throw new Error('server');
          return res;
        })
        .catch(() => caches.match(INDEX).then((hit) => hit || Response.error()))
    );
    return;
  }
  // 程式檔的檔名帶有版本碼，內容不會變，存過就直接用
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(isImage(url.href) ? IMAGES : CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
    )
  );
});
