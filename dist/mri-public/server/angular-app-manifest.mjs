
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-S7H3NL3P.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/agence"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JUFFXAP3.js",
      "chunk-AQUH7PH6.js",
      "chunk-IXMVHINZ.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/contactez-nous"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-KHVNSDSS.js",
      "chunk-AQUH7PH6.js",
      "chunk-TS73LLPX.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/devis-gratuit"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BM3HGKBT.js",
      "chunk-FLYFDBTL.js",
      "chunk-IXMVHINZ.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/nos-realisations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-PFXB7B3W.js",
      "chunk-FLYFDBTL.js",
      "chunk-IXMVHINZ.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/nos-realisations/villa-contemporaine-saint-cloud"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-PFXB7B3W.js",
      "chunk-FLYFDBTL.js",
      "chunk-IXMVHINZ.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/nos-realisations/appartement-haussmann-paris"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-PFXB7B3W.js",
      "chunk-FLYFDBTL.js",
      "chunk-IXMVHINZ.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/nos-realisations/renovation-extension-maison-saint-germain-en-laye"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-PFXB7B3W.js",
      "chunk-FLYFDBTL.js",
      "chunk-IXMVHINZ.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/nos-realisations/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TLWN3BE2.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/mentions-legales"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Q35KXZGA.js",
      "chunk-JPXUDXVR.js"
    ],
    "route": "/politique-de-confidentialite"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 6560, hash: 'd9cd5f05754c09832bbe376a8df72a32d84b778da4f1e6c6c73ed24d41c268c5', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 6212, hash: 'f770f5dbf16d1fe87e6645fbe85e4c79973dafe26f6d3abaa5c3446907ec8942', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'agence/index.html': {size: 136174, hash: '0928b6c64070740e0cd880ab6c846c30d6ad76040a3f96d2122b68a4ca2a299c', text: () => import('./assets-chunks/agence_index_html.mjs').then(m => m.default)},
    'index.html': {size: 117087, hash: '42ab1dbe723dca6d203d27cff2425c1917edc295fa5bdbcc3cb46d231ef5fc4f', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'contactez-nous/index.html': {size: 191269, hash: 'f991b2c331f50a7177f0c94b3a3a0c8a4c82d55f17809cfd2e3b50ad78b073f6', text: () => import('./assets-chunks/contactez-nous_index_html.mjs').then(m => m.default)},
    'nos-realisations/index.html': {size: 125130, hash: '9f3df18166c81ebdbbff0650949e375eab5dc97fa9970bee7b419685f7151518', text: () => import('./assets-chunks/nos-realisations_index_html.mjs').then(m => m.default)},
    'nos-realisations/villa-contemporaine-saint-cloud/index.html': {size: 211033, hash: '2e73747c691f7b3ccc5905e0c2c7d00e4bf4c41d87a54c04b84d1fa0279cb6e3', text: () => import('./assets-chunks/nos-realisations_villa-contemporaine-saint-cloud_index_html.mjs').then(m => m.default)},
    'devis-gratuit/index.html': {size: 220012, hash: 'ef7bf5cb58fba3b0cb38be2297c763aaf3b6809e38f1d2a820ac3a083495c3fd', text: () => import('./assets-chunks/devis-gratuit_index_html.mjs').then(m => m.default)},
    'nos-realisations/appartement-haussmann-paris/index.html': {size: 175733, hash: '6b9869dd57183a3a96efa18fdfaf611f682fd01ac9e2d7bd4236d8959e2ed602', text: () => import('./assets-chunks/nos-realisations_appartement-haussmann-paris_index_html.mjs').then(m => m.default)},
    'mentions-legales/index.html': {size: 114813, hash: '667f0da7357835d9f7c578c30a3280a617251ab1884b6a663a5cd5d1f5a200d6', text: () => import('./assets-chunks/mentions-legales_index_html.mjs').then(m => m.default)},
    'nos-realisations/renovation-extension-maison-saint-germain-en-laye/index.html': {size: 191424, hash: '9bf4f4946fa4b2523178b2753c34f17cf64b2489f83cb707a5f6c58f9367026a', text: () => import('./assets-chunks/nos-realisations_renovation-extension-maison-saint-germain-en-laye_index_html.mjs').then(m => m.default)},
    'politique-de-confidentialite/index.html': {size: 121762, hash: '18f4735ac474e2498f148a415c452e7d879267bbae8fa051879de4d28552b0ad', text: () => import('./assets-chunks/politique-de-confidentialite_index_html.mjs').then(m => m.default)},
    'styles-6O3ZCRKE.css': {size: 14984, hash: 'Z8PqwfaxHs0', text: () => import('./assets-chunks/styles-6O3ZCRKE_css.mjs').then(m => m.default)}
  },
};
