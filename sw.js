// 離線支援：把 App 的程式檔存在手機裡，沒有網路時也打得開、看得到已記錄的旅程。
// 地圖底圖和地名查詢仍然需要網路。
// 下面的版本碼與檔案清單由 scripts/postexport.mjs 在打包後填入。
const VERSION = '3a9269e03b4a';
const CACHE = 'tabiseki-' + VERSION;
// 場景插畫很多，不一次全部下載：看過哪一張才存哪一張，而且更新版本時保留（檔名帶內容碼，不會過期）
const IMAGES = 'tabiseki-images';
const isImage = (href) => /\/assets\/assets\/(scenes|props|poi|weather)\//.test(href);
const FILES = ["./_expo/static/css/maplibre-gl-8f3221abbffa7718a35923fba0bc1e56.css","./_expo/static/js/web/__common-2296c167ffcf40ad5e730d8375f91353.js","./_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","./_expo/static/js/web/_layout-3178c91d4127dba2b88046b6e895dc0a.js","./_expo/static/js/web/_layout-a9189ab4a23db40f592e3141ade4fcb4.js","./_expo/static/js/web/album-b321c2878d695bb3cca89c42677e75c3.js","./_expo/static/js/web/entry-db57d92171235d1593a7a72997b41703.js","./_expo/static/js/web/index-60cbd70c9138efc9e0a240291765d705.js","./_expo/static/js/web/map-e8fde486c3665a5f27a37099cdd9eae9.js","./_expo/static/js/web/trip-de43b969eb7b973140aa5b80e9c84017.js","./assets/assets/art/camera.5ba14afb0d1ebea319036260274501ed.png","./assets/assets/art/deer.204fb1c2395135da7993ca6c11647cb4.png","./assets/assets/art/hat.cf664ca9d474d345e2dca7ae74ad7bb7.png","./assets/assets/art/hiker.67ed1caf25d9329164886f4ce3ff800a.png","./assets/assets/art/map.358171892e3c08fee599601fa016d2e9.png","./assets/assets/art/mountain.540799d8f5f3fdbe8527dac6f922a642.png","./assets/assets/art/suitcase.ec7589322357e6a458d06fe5d6580022.png","./assets/assets/art/tent.280113f24676fcb9bb562502664fe0a4.png","./assets/assets/art/trees.51aeb45251678f9f1478a4a9bce20b82.png","./assets/assets/modes/air-run.ec4cde6c2cc2d60d447cc589ecc41cff.png","./assets/assets/modes/air.0def63f00a52d3cccd424c39449c4b32.png","./assets/assets/modes/bus-run.6ecd301668709d1bd8aa8704c7d46b8c.png","./assets/assets/modes/bus.dc9a4fb0ebf09b9abd4714c5685f8ac9.png","./assets/assets/modes/car-run.afc482111c632a4a8b60a4124d45c95c.png","./assets/assets/modes/car.8d439a760b57a0d61aa5ac2f0077802f.png","./assets/assets/modes/ferry-run.79ca302d20f74e5cf8e0c7047855b928.png","./assets/assets/modes/ferry.f3c07528b85b37ae04fd644577dfff21.png","./assets/assets/modes/train-run.00792e9dc9b6899eea9f3f73570db5ce.png","./assets/assets/modes/train.0bc2f63701735db56ccde24649ba9719.png","./assets/assets/modes/walk-run.1176621d80adc8e2aa293cd59f1fac76.png","./assets/assets/modes/walk.2f04af3f65e8d98e36c82b2403666b36.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","./icon-180.png","./icon-192.png","./manifest.json"];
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
