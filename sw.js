// 離線支援：把 App 的程式檔存在手機裡，沒有網路時也打得開、看得到已記錄的旅程。
// 地圖底圖和地名查詢仍然需要網路。
// 下面的版本碼與檔案清單由 scripts/postexport.mjs 在打包後填入。
const VERSION = 'cc10632d90d0';
const CACHE = 'tabiseki-' + VERSION;
// 場景插畫很多，不一次全部下載：看過哪一張才存哪一張，而且更新版本時保留（檔名帶內容碼，不會過期）
const IMAGES = 'tabiseki-images';
const isImage = (href) => /\/assets\/assets\/(scenes|props|poi|weather)\//.test(href);
const FILES = ["./_expo/static/css/maplibre-gl-8f3221abbffa7718a35923fba0bc1e56.css","./_expo/static/js/web/__common-4635bcad1cdb6469c4b9719caf9abf8b.js","./_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","./_expo/static/js/web/_layout-827f2a06b2fc8b45ff2d1378dc1cfad5.js","./_expo/static/js/web/_layout-fc65b71fe110b56fe786e3716a92fe14.js","./_expo/static/js/web/album-190f2017f51c3dcf4a10e657d38dea8a.js","./_expo/static/js/web/entry-a57ed0923ba248734fd1b094c37aa398.js","./_expo/static/js/web/index-b0f5909805dad2f54520a3de9f8f1e9b.js","./_expo/static/js/web/map-09120d80eab39b45d3b61f840caf1f10.js","./_expo/static/js/web/trip-70888e654c06cc7a1a2a6891fdc4badb.js","./assets/assets/art/camera.a570d7e2cd625b412706c6882b167e74.png","./assets/assets/art/deer.19bdf5e324c3011cbbc5c1926ce9d684.png","./assets/assets/art/hat.6ff868752a90d4eafe7b44ab5a271b51.png","./assets/assets/art/hiker.bc01d3dfa5c170f259bbd8532bad5385.png","./assets/assets/art/map.63bf90851a7cdcafc8a461407ee584d8.png","./assets/assets/art/mountain.2bacb15c30cc8fe16bab86e56bf4e263.png","./assets/assets/art/suitcase.b1820e7c5dc2c9f8a34f3e572a4bd77a.png","./assets/assets/art/tent.7e55e8825e5527767d435a63eb999826.png","./assets/assets/art/trees.9cfc9e741e12b5e0d07753ffb02644e3.png","./assets/assets/icon.6e3c2b08af4b107ddfd235daa9d94134.png","./assets/assets/modes/air.cdba4f782eabd542b21845195c7087c5.png","./assets/assets/modes/bus.c21809ca970a91a5d16ccdca465896aa.png","./assets/assets/modes/car.51a623980513b17e520a4468d6bbc10a.png","./assets/assets/modes/ferry.903cf45848fa0cb85078584fbb56431f.png","./assets/assets/modes/train.6b2edbe100717269b6c1c9c8e496c182.png","./assets/assets/modes/walk.52b6bd4dfc256ee8a9c548255eed089f.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/AntDesign.3f78af31cca60105799838a1a7a59fbd.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Entypo.31b5ffea3daddc69dd01a1f3d6cf63c5.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/EvilIcons.140c53a7643ea949007aa9a282153849.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome.b06871f281fee6b241d60582ae9369b9.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Brands.3b89dd103490708d19a95adcae52210e.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Regular.1f77739ca9ff2188b539c36f30ffa2be.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome5_Solid.605ed7926cf39a2ad5ec2d1f9d391d3d.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Brands.56c8d80832e37783f12c05db7c8849e2.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Regular.370dd5af19f8364907b6e2c41f45dbbf.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/FontAwesome6_Solid.adec7d6f310bc577f05e8fe06a5daccf.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Fontisto.b49ae8ab2dbccb02c4d11caaacf09eab.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Foundation.e20945d7c929279ef7a6f1db184a4470.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.6e435534bd35da5fef04168860a9b8fa.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialIcons.4e85bc9ebe07e0340c9c4fc2f6c38908.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Octicons.871378c6eab492a3e689a9385dc45a12.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/SimpleLineIcons.d2285965fe34b05465047401b8595dd0.ttf","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Zocial.1681f34aaca71b8dfb70756bca331eb2.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","./icon-180.png","./icon-192.png","./manifest.json"];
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
