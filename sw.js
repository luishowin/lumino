const CACHE = "lumino-v106";
const RUNTIME = "lumino-runtime";
const ASSETS = [
  "./", "./index.html", "./lumino-app/", "./lumino-app/index.html", "./learn.html", "./about.html",
  "./styles.css", "./landing.css", "./app.js?v=106", "./manifest.webmanifest", "./assets/lumino-icon-192.png?v=46", "./assets/lumino-icon-512.png", "./assets/lumino-maskable.png",
  "./assets/lumino-icon-192-white.png?v=67", "./assets/lumino-icon-512-white.png?v=67", "./assets/lumino-maskable-white.png?v=67", "./assets/lumino-apple-touch-white.png?v=67",
  "./assets/lumino-preview.png?v=47", "./assets/lumino-favicon.png?v=46", "./assets/lumino-fire-hydrant.webp", "./assets/lumino-grass-soil.webp",
  "./assets/lumino-linda.webp?v=19", "./assets/lumino-charles.webp?v=19",
  "./adventure/adventure.css?v=81", "./adventure/game.mjs?v=106", "./adventure/levels.mjs", "./adventure/art.mjs",
  "./assets/landscapes/wheat.webp", "./assets/landscapes/rice.webp", "./assets/landscapes/mountains.webp",
  "./assets/landscapes/city.webp", "./assets/landscapes/rainforest.webp", "./assets/landscapes/desert.webp",
  "./assets/parks/spring-summer.webp", "./assets/parks/summer-autumn.webp", "./assets/parks/autumn-winter.webp",
  "./assets/parks/spring.webp", "./assets/parks/summer.webp", "./assets/parks/autumn.webp", "./assets/parks/winter.webp",
  "./assets/parks/winter-spring.webp", "./assets/parks/winter-winter-spring.webp", "./assets/parks/winter-spring-spring.webp",
  "./assets/onboarding/tip-the-pan.webp", "./assets/onboarding/lift-a-weight.webp",
  "./assets/onboarding/match-the-move.webp", "./assets/onboarding/mystery-weight.webp",
  "./assets/onboarding/sandpit.webp", "./assets/onboarding/wooden-bridge.webp",
  "./assets/onboarding/brick-arch.webp", "./assets/onboarding/playground.webp", "./assets/onboarding/grass.webp",
  "./assets/ui-icons/learn.webp", "./assets/ui-icons/streak.webp", "./assets/ui-icons/you.webp",
  "./assets/ui-icons/flame.webp", "./assets/ui-icons/bolt.webp", "./assets/ui-icons/star.webp", "./assets/ui-icons/trophy.webp",
  "./assets/ui-icons/math.webp", "./assets/ui-icons/physics.webp", "./assets/ui-icons/chemistry.webp",
  "./assets/ui-icons/biology.webp", "./assets/ui-icons/english.webp",
  "./assets/ui-icons/avatar-mint.webp", "./assets/ui-icons/avatar-banana.webp",
  "./assets/ui-icons/avatar-coral.webp", "./assets/ui-icons/avatar-sky.webp",
  "./lumino-app/onboarding.mjs?v=86", "./lumino-app/onboarding.css?v=86",
  "./tutor/assets/linda.webp", "./tutor/assets/charles.webp", "./tutor/assets/charles-avatar.webp",
  "./lumino-app/app.css?v=105", "./lumino-app/practise.css?v=105", "./lumino-app/practise.mjs?v=106", "./lumino-app/tutor-client.mjs?v=106", "./lumino-app/content.mjs?v=106", "./lumino-app/curriculum.mjs?v=85",
  "./lumino-app/pixel-art.mjs?v=81", "./lumino-app/progress.mjs?v=106", "./lumino-app/shortcut.mjs?v=68", "./lumino-app/install-guide.mjs?v=1",
  "./lumino-app/profile.mjs?v=106", "./lumino-app/guardian-preview.mjs?v=85",
  "./lumino-app/roadmap.mjs?v=106", "./lumino-app/physics-motion.mjs?v=106", "./lumino-app/cart-workshop.mjs?v=34",
  "./lumino-app/balance-workshop.mjs?v=106", "./lumino-app/workshop/", "./lumino-app/workshop/index.html",
  "./lumino-app/story-lesson.css?v=105",
  "./lumino-app/story-lesson.mjs?v=106",
  "./lumino-app/speech.mjs?v=1", "./lumino-app/tutor-poses.mjs?v=69",
  "./assets/lumino-maskable-192-white.png?v=68", "./assets/shortcuts/learn-96.png", "./assets/shortcuts/bolt-96.png",
  "./lumino-app/lessons/index.mjs",
  "./lumino-app/lessons/physics/physics-speed-and-velocity-intro.mjs",
  "./lumino-app/lessons/physics/physics-simple-circuits-intro.mjs",
  "./lumino-app/lessons/physics/physics-conservation-of-energy-intro.mjs",
  "./lumino-app/lessons/physics/physics-momentum-intro.mjs",
  "./lumino-app/lessons/math/math-place-value-hundreds.mjs",
  "./lumino-app/lessons/math/math-place-value-compare.mjs",
  "./lumino-app/lessons/math/math-add-tens.mjs",
  "./lumino-app/lessons/math/math-subtract-count-back.mjs",
  "./lumino-app/lessons/math/math-equal-groups.mjs",
  "./lumino-app/lessons/math/math-balance-equals.mjs",
  "./lumino-app/lessons/math/math-halves.mjs",
  "./lumino-app/lessons/math/math-quarters.mjs",
  "./lumino-app/lessons/math/math-mystery-crate.mjs",
  // art:start
  // art:end
  "./lumino-app/art-manifest.mjs?v=106",
  "./lumino-app/visuals.mjs?v=106", "./lumino-app/visuals.css?v=105", "./lumino-app/scenes.mjs?v=105", "./lumino-app/scenes.css?v=105", "./lumino-app/socratic.mjs?v=105",
  "./lumino-app/playground/core.mjs?v=106", "./lumino-app/objects.mjs?v=106", "./lumino-app/sound.mjs?v=89", "./lumino-app/option-art.mjs?v=106", "./lumino-app/play/rules.mjs?v=106", "./lumino-app/play/play.mjs?v=106", "./lumino-app/play/play.css?v=106", "./lumino-app/playground/number-balance.mjs?v=106", "./lumino-app/playground/playground.css?v=105",
  "./lumino-app/book/book.mjs?v=106", "./lumino-app/book/book.css?v=106", "./lumino-app/play/games.css?v=106", "./lumino-app/play/kit.mjs?v=106", "./lumino-app/play/game.mjs?v=106", "./lumino-app/play/generate.mjs?v=106",
  "./lumino-app/play/games/registry.mjs?v=106", "./lumino-app/play/games/trail.mjs?v=106", "./lumino-app/play/games/dots.mjs?v=106", "./lumino-app/play/games/paint.mjs?v=106", "./lumino-app/play/games/match.mjs?v=106", "./lumino-app/play/games/grid.mjs?v=106", "./lumino-app/play/games/machine.mjs?v=106", "./lumino-app/play/games/suspects.mjs?v=106", "./lumino-app/play/games/cut.mjs?v=106", "./lumino-app/play/games/pack.mjs?v=106", "./lumino-app/play/games/forge.mjs?v=106", "./lumino-app/play/games/weigh.mjs?v=106", "./lumino-app/play/games/spot.mjs?v=106", "./lumino-app/play/games/chain.mjs?v=106", "./lumino-app/play/games/dials.mjs?v=106",
  "./lumino-app/lessons/chemistry/chemistry-physical-and-chemical-change-intro.mjs",
  "./lumino-app/lessons/chemistry/chemistry-the-periodic-table-intro.mjs",
  "./lumino-app/lessons/chemistry/chemistry-acids-and-bases-intro.mjs",
  "./lumino-app/lessons/chemistry/chemistry-rates-of-reaction-intro.mjs",
  "./lumino-app/lessons/biology/biology-photosynthesis-intro.mjs",
  "./lumino-app/lessons/biology/biology-cell-structure-intro.mjs",
  "./lumino-app/lessons/biology/biology-digestion-intro.mjs",
  "./lumino-app/lessons/biology/biology-dna-and-inheritance-intro.mjs",
  "./lumino-app/lessons/english/english-paragraph-structure-intro.mjs",
  "./lumino-app/lessons/english/english-making-inferences-intro.mjs",
  "./lumino-app/lessons/english/english-persuasive-writing-intro.mjs",
  "./lumino-app/lessons/english/english-analysing-an-authors-choices-intro.mjs",
  "./lumino-app/lessons/biology/biology-starter.mjs",
  "./lumino-app/lessons/chemistry/chemistry-starter.mjs",
  "./lumino-app/lessons/english/english-starter.mjs",
  "./lumino-app/lessons/physics/physics-fair-cart-test.mjs",
  "./lumino-app/lessons/physics/physics-graph-gradient.mjs",
  "./lumino-app/lessons/physics/physics-graph-shapes.mjs",
  "./lumino-app/lessons/physics/physics-grip.mjs",
  "./lumino-app/lessons/physics/physics-speed-conversion.mjs",
  "./lumino-app/lessons/physics/physics-speed-on-the-bridge.mjs",
  "./lumino-app/lessons/physics/physics-speed-units.mjs",
  "./lumino-app/lessons/physics/physics-trip-data.mjs",
  "./tutor/assets/linda-expressions.webp", "./tutor/assets/charles-expressions.webp",
  "./tutor/assets/linda-poses.webp", "./tutor/assets/charles-poses.webp",
];

self.addEventListener("install", (event) => {
  // Cache each file on its own so one missing file cannot block the whole install.
  // The extra query skips copies the CDN still holds from before a deploy; the file is stored under its real URL.
  const bust = (url) => url + (url.includes("?") ? "&" : "?") + "sw=" + CACHE;
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.allSettled(ASSETS.map(async (url) => {
    const response = await fetch(bust(url), { cache: "reload" });
    if (!response.ok) throw new Error(url + " " + response.status);
    await cache.put(url, response);
  }))));
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => /^lumino-v\d+$/.test(key) && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

const timeout = (ms) => new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));

// Pages: try the network for fresh HTML, but fall back to the cached copy after 3 seconds.
async function page(request) {
  const network = fetch(request).then(async (response) => {
    if (response.ok) (await caches.open(CACHE)).put(request.url.split("?")[0], response.clone());
    return response;
  });
  network.catch(() => {});
  try {
    return await Promise.race([network, timeout(3000)]);
  } catch {
    const cached = await caches.match(request, { ignoreSearch: true });
    return cached || network;
  }
}

// Everything else: cache first; files not in the install list are kept up to date in the background.
async function asset(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const runtime = await caches.open(RUNTIME);
  const stale = await runtime.match(request);
  const network = fetch(request).then((response) => {
    if (response.ok || response.type === "opaque") runtime.put(request, response.clone());
    return response;
  });
  if (stale) { network.catch(() => {}); return stale; }
  return network;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const fonts = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== self.location.origin && !fonts) return;
  if (request.mode === "navigate" || request.destination === "manifest") {
    event.respondWith(page(request));
    return;
  }
  event.respondWith(asset(request));
});
