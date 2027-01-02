// 離線支援：把 App 的程式檔存在手機裡，沒有網路時也打得開、看得到已記錄的旅程。
// 地圖底圖和地名查詢仍然需要網路。
// 下面的版本碼與檔案清單由 scripts/postexport.mjs 在打包後填入。
const VERSION = '740e22ad9e0e';
const CACHE = 'tabiseki-' + VERSION;
// 場景插畫很多，不一次全部下載：看過哪一張才存哪一張，而且更新版本時保留（檔名帶內容碼，不會過期）
const IMAGES = 'tabiseki-images';
const isImage = (href) => /\/assets\/assets\/(scenes|props|poi|weather)\//.test(href);
const FILES = ["./_expo/static/css/maplibre-gl-8f3221abbffa7718a35923fba0bc1e56.css","./_expo/static/js/web/__common-e978770976c129d6dbc720b3a86e8dd4.js","./_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","./_expo/static/js/web/_layout-3178c91d4127dba2b88046b6e895dc0a.js","./_expo/static/js/web/_layout-bf6139a698dc432c9255ae4324d30646.js","./_expo/static/js/web/album-a2c31859c563b5fc84ec2ed6b3f857e4.js","./_expo/static/js/web/entry-6385f3541959527f4b5c3ae555fde986.js","./_expo/static/js/web/index-1e698809b6b71659ad5b9846c0ff769e.js","./_expo/static/js/web/map-ed4a4c7b7747550d41171819b2082642.js","./_expo/static/js/web/trip-f8255243b5cea4f75a1907eb44662877.js","./assets/assets/art/camera.5ba14afb0d1ebea319036260274501ed.png","./assets/assets/art/deer.204fb1c2395135da7993ca6c11647cb4.png","./assets/assets/art/hat.cf664ca9d474d345e2dca7ae74ad7bb7.png","./assets/assets/art/hiker.67ed1caf25d9329164886f4ce3ff800a.png","./assets/assets/art/map.358171892e3c08fee599601fa016d2e9.png","./assets/assets/art/mountain.540799d8f5f3fdbe8527dac6f922a642.png","./assets/assets/art/suitcase.ec7589322357e6a458d06fe5d6580022.png","./assets/assets/art/tent.280113f24676fcb9bb562502664fe0a4.png","./assets/assets/art/trees.51aeb45251678f9f1478a4a9bce20b82.png","./assets/assets/idle/airport.c6643b53f1d513e1883cc197ff26d0b7.png","./assets/assets/idle/beach.f0ce74dae0a10e0d721f5b76d17175fe.png","./assets/assets/idle/bistro.dd9497874182e611d22c3b88b4a60f69.png","./assets/assets/idle/cafe.af9c169b665815ea5025ff77fc065cf7.png","./assets/assets/idle/camera.9ef94331baf0386052dbd1bab0cc6243.png","./assets/assets/idle/canyon.e6ee8a9286f9ac1dd52a8ce4ae13dc61.png","./assets/assets/idle/church.cad0bd2e081e512824952c4255f40380.png","./assets/assets/idle/city.69e9790d50b9bb3fca6c70aa0f224014.png","./assets/assets/idle/cntemple.0969617b6c78383f519652f55da6e049.png","./assets/assets/idle/deer.e4feeaf5830fef7f6bc6a01bf3f18755.png","./assets/assets/idle/desert.6948d8ac1b1c9dd11827176d335e15ba.png","./assets/assets/idle/fjord.80e4bbf5727898421f9b8c5e6b5bf4ba.png","./assets/assets/idle/food.db7a777e242dfb0d856aa812b9342659.png","./assets/assets/idle/goldtemple.125e7a98bb4d0d74becf3be2d372b914.png","./assets/assets/idle/heritage.a432a2efedd2877721e9132cd6ee19d4.png","./assets/assets/idle/hotel.74879b53a9f39dd759c69234e3cdbe14.png","./assets/assets/idle/jpcastle.14c707b00e4678b58f2814681993c243.png","./assets/assets/idle/jptown.0248b8c0c1b44099a4b94b8e1f62a007.png","./assets/assets/idle/lagoon.d7809ba9b974cd561f8bd7ab16d887c8.png","./assets/assets/idle/mosque.5763d66d5951eddf0d024091fb4e970f.png","./assets/assets/idle/nightmarket.d21f8e8194439d25b332b27c7d88bce5.png","./assets/assets/idle/onsen.e205855cd211ff3186a236b5c18e16e6.png","./assets/assets/idle/palace.e4b36ac58d7346a4e145b9732a810380.png","./assets/assets/idle/park.7f456653651a925493ad4ac885cfcde0.png","./assets/assets/idle/savanna.324a4a27becf43e7e84c76c8c7f5f43c.png","./assets/assets/idle/shop.e263075beaa57c586f0d6f5bba7f62c8.png","./assets/assets/idle/shrine.ae604b742b416013be79359c30b53018.png","./assets/assets/idle/skyline.e6b800cc6bb07cb03c3e0a1a8df17a97.png","./assets/assets/idle/snow.ccd1e60752b0d7c60cf50ccb4214a917.png","./assets/assets/idle/station.2be6bc489e308bc1f276e2a3b8b5e759.png","./assets/assets/idle/terrace.7db295e23c9f96ee45af417eeced0963.png","./assets/assets/idle/theme.baf273c5657c046e53a03432a32884eb.png","./assets/assets/idle/zoo.2e541c6647ffa6dbdb3d4157c20ec1d0.png","./assets/assets/modes/air-run.ec4cde6c2cc2d60d447cc589ecc41cff.png","./assets/assets/modes/air.0def63f00a52d3cccd424c39449c4b32.png","./assets/assets/modes/bus-run.b5015c1c486ef637a15422247b05e3c3.png","./assets/assets/modes/bus.2bc2a43456c591aff5ee47e6fdb428e7.png","./assets/assets/modes/car-run.2e3d2c543abb61676cfd11f0156fae8e.png","./assets/assets/modes/car.05203d7c8133a6e31ccab9130c7f1d9f.png","./assets/assets/modes/ferry-run.79ca302d20f74e5cf8e0c7047855b928.png","./assets/assets/modes/ferry.f3c07528b85b37ae04fd644577dfff21.png","./assets/assets/modes/train-run.00792e9dc9b6899eea9f3f73570db5ce.png","./assets/assets/modes/train.0bc2f63701735db56ccde24649ba9719.png","./assets/assets/modes/walk-run.1176621d80adc8e2aa293cd59f1fac76.png","./assets/assets/modes/walk.2f04af3f65e8d98e36c82b2403666b36.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","./icon-180.png","./icon-192.png","./manifest.json"];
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
