const CACHE = 'tactile-route-v2';
const FILES = [
  './',
  './index.html',
  './manifest.json',
  './beep.mp3',
  './1_bench.jpg', './1_water.jpg',
  './2_stone.jpg', './2_relief.jpg',
  './3_path.jpg', './3_stones.jpg',
  './4_cubes.jpg', './4_grid.jpg',
  './5_fountain.jpg', './5_water.jpg',
  './6_trees.jpg', './6_moss.jpg',
  './7_big_stone.jpg', './7_texture.jpg',
  './1.mp3', './2.mp3', './3.mp3', './4.mp3', './5.mp3', './6.mp3', './7.mp3'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
