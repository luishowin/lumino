const CACHE = "lumino-v113";
const RUNTIME = "lumino-runtime";
const ASSETS = [
  "./", "./index.html?v=109", "./lumino-app/", "./lumino-app/index.html?v=109", "./learn.html", "./about.html",
  "./styles.css", "./landing.css", "./app.js?v=112", "./manifest.webmanifest", "./assets/lumino-icon-192.png?v=46", "./assets/lumino-icon-512.png", "./assets/lumino-maskable.png",
  "./assets/lumino-icon-192-white.png?v=67", "./assets/lumino-icon-512-white.png?v=67", "./assets/lumino-maskable-white.png?v=67", "./assets/lumino-apple-touch-white.png?v=67",
  "./assets/lumino-preview.png?v=47", "./assets/lumino-favicon.png?v=46", "./assets/lumino-fire-hydrant.webp", "./assets/lumino-grass-soil.webp",
  "./assets/lumino-linda.webp?v=19", "./assets/lumino-charles.webp?v=19",
  "./adventure/adventure.css?v=81", "./adventure/game.mjs?v=108", "./adventure/levels.mjs", "./adventure/art.mjs",
  "./assets/landscapes/wheat.webp", "./assets/landscapes/rice.webp", "./assets/landscapes/mountains.webp",
  "./assets/landscapes/city.webp", "./assets/landscapes/rainforest.webp", "./assets/landscapes/desert.webp",
  "./assets/parks/spring-summer.webp", "./assets/parks/summer-autumn.webp", "./assets/parks/autumn-winter.webp",
  "./assets/parks/spring.webp", "./assets/parks/summer.webp", "./assets/parks/autumn.webp", "./assets/parks/winter.webp",
  "./assets/parks/winter-spring.webp", "./assets/parks/signpost.webp", "./assets/parks/winter-winter-spring.webp", "./assets/parks/winter-spring-spring.webp",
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
  "./lumino-app/app.css?v=113", "./lumino-app/practise.css?v=105", "./lumino-app/practise.mjs?v=108", "./lumino-app/tutor-client.mjs?v=106", "./lumino-app/content.mjs?v=106", "./lumino-app/curriculum.mjs?v=85",
  "./lumino-app/pixel-art.mjs?v=81", "./lumino-app/progress.mjs?v=106", "./lumino-app/shortcut.mjs?v=68", "./lumino-app/install-guide.mjs?v=1",
  "./lumino-app/profile.mjs?v=106", "./lumino-app/guardian-preview.mjs?v=85",
  "./lumino-app/roadmap.mjs?v=112", "./lumino-app/physics-motion.mjs?v=106", "./lumino-app/cart-workshop.mjs?v=34",
  "./lumino-app/balance-workshop.mjs?v=106", "./lumino-app/workshop/", "./lumino-app/workshop/index.html?v=109",
  "./lumino-app/story-lesson.css?v=105",
  "./lumino-app/story-lesson.mjs?v=108",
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
  "./assets/objects/apple.webp?v=791a2a",
  "./assets/objects/bag.webp?v=9ffdfe",
  "./assets/objects/ball.webp?v=22a40d",
  "./assets/objects/banana.webp?v=e79e04",
  "./assets/objects/band.webp?v=36c318",
  "./assets/objects/basket.webp?v=395075",
  "./assets/objects/battery.webp?v=60d080",
  "./assets/objects/beaker.webp?v=4d7be0",
  "./assets/objects/bike.webp?v=a00502",
  "./assets/objects/book.webp?v=526b3e",
  "./assets/objects/bottle.webp?v=e58b59",
  "./assets/objects/box.webp?v=97f384",
  "./assets/objects/bread.webp?v=20ffb9",
  "./assets/objects/brush.webp?v=93efa5",
  "./assets/objects/bulb-on.webp?v=b29b36",
  "./assets/objects/bulb.webp?v=9490cb",
  "./assets/objects/bus.webp?v=2aa537",
  "./assets/objects/butter.webp?v=699c54",
  "./assets/objects/butterfly.webp?v=8ed2e4",
  "./assets/objects/cake-round.webp?v=9b3da7",
  "./assets/objects/cake-square.webp?v=0099af",
  "./assets/objects/candle.webp?v=13f3d8",
  "./assets/objects/car.webp?v=68f277",
  "./assets/objects/carrot.webp?v=fdce28",
  "./assets/objects/cart.webp?v=33ab88",
  "./assets/objects/chalk.webp?v=97152a",
  "./assets/objects/chapati.webp?v=66d747",
  "./assets/objects/chest-open.webp?v=5fefa5",
  "./assets/objects/chest.webp?v=139021",
  "./assets/objects/chloroplast.webp?v=06838f",
  "./assets/objects/clip.webp?v=3fac61",
  "./assets/objects/clock.webp?v=d1cf07",
  "./assets/objects/coin-silver.webp?v=788f6f",
  "./assets/objects/coin.webp?v=cfdcd2",
  "./assets/objects/crate-empty.webp?v=41714b",
  "./assets/objects/crate.webp?v=8f6c35",
  "./assets/objects/crocodile.webp?v=248cfc",
  "./assets/objects/cup.webp?v=e83928",
  "./assets/objects/domino.webp?v=57f6c0",
  "./assets/objects/drop.webp?v=c72a3e",
  "./assets/objects/egg.webp?v=21c93b",
  "./assets/objects/flame.webp?v=08f06e",
  "./assets/objects/foil.webp?v=fd8ed6",
  "./assets/objects/fried-egg.webp?v=08ffc7",
  "./assets/objects/frog-jump.webp?v=3ef8f7",
  "./assets/objects/frog.webp?v=f8b487",
  "./assets/objects/gate.webp?v=1c5ed1",
  "./assets/objects/gear.webp?v=f04643",
  "./assets/objects/goat.webp?v=7249a1",
  "./assets/objects/ice.webp?v=0f8b4b",
  "./assets/objects/intestine.webp?v=e068e7",
  "./assets/objects/jug.webp?v=57ec1b",
  "./assets/objects/key.webp?v=c93a86",
  "./assets/objects/knife.webp?v=4b1775",
  "./assets/objects/leaf.webp?v=4a1a2c",
  "./assets/objects/lemon.webp?v=bad029",
  "./assets/objects/lilypad.webp?v=4256df",
  "./assets/objects/log.webp?v=48df7b",
  "./assets/objects/machine.webp?v=7661d9",
  "./assets/objects/magnifier.webp?v=494d05",
  "./assets/objects/maize.webp?v=faa9ca",
  "./assets/objects/mandazi.webp?v=94c01b",
  "./assets/objects/mango.webp?v=4683eb",
  "./assets/objects/melon.webp?v=550611",
  "./assets/objects/milk.webp?v=325e10",
  "./assets/objects/mitochondrion.webp?v=54d3e3",
  "./assets/objects/mouth.webp?v=0bdf99",
  "./assets/objects/nail.webp?v=5a141b",
  "./assets/objects/nucleus.webp?v=5294c7",
  "./assets/objects/orange.webp?v=a013fd",
  "./assets/objects/padlock-open.webp?v=a3e2c0",
  "./assets/objects/padlock.webp?v=955acb",
  "./assets/objects/paint-pot.webp?v=d3560b",
  "./assets/objects/parachute.webp?v=cdf6a4",
  "./assets/objects/parcel.webp?v=488774",
  "./assets/objects/parrot.webp?v=ebfc98",
  "./assets/objects/pencil.webp?v=ee0038",
  "./assets/objects/people.webp?v=6f0e58",
  "./assets/objects/pineapple.webp?v=d1ea05",
  "./assets/objects/plate.webp?v=1980b5",
  "./assets/objects/powder.webp?v=cdf9dc",
  "./assets/objects/ribbon.webp?v=1e2c02",
  "./assets/objects/ruler.webp?v=68c272",
  "./assets/objects/runner.webp?v=1dfdbd",
  "./assets/objects/salt.webp?v=37483b",
  "./assets/objects/scale-beam.webp?v=eb8111",
  "./assets/objects/scale-pan.webp?v=1165c0",
  "./assets/objects/scale-stand.webp?v=3140d5",
  "./assets/objects/scale.webp?v=b8a53f",
  "./assets/objects/seedling.webp?v=c67ec4",
  "./assets/objects/soap.webp?v=3cda2a",
  "./assets/objects/stick.webp?v=35196f",
  "./assets/objects/stomach.webp?v=b1ab21",
  "./assets/objects/stone.webp?v=6eac75",
  "./assets/objects/sugar.webp?v=af26ff",
  "./assets/objects/sun.webp?v=97e808",
  "./assets/objects/sweet.webp?v=1020a9",
  "./assets/objects/switch.webp?v=43b274",
  "./assets/objects/thermometer.webp?v=1b7c9c",
  "./assets/objects/tile.webp?v=923aef",
  "./assets/objects/toothpaste.webp?v=5c1f1d",
  "./assets/objects/tyre.webp?v=7970dc",
  "./assets/objects/vacuole.webp?v=a723e3",
  "./assets/objects/water.webp?v=057c10",
  "./assets/objects/wire.webp?v=79ef83",
  "./assets/scenes/garden.webp?v=ab1fe7",
  "./assets/scenes/kitchen.webp?v=181fd6",
  "./assets/scenes/market.webp?v=2c1833",
  "./assets/scenes/river.webp?v=d934c1",
  "./assets/scenes/vault.webp?v=57c8cf",
  "./assets/scenes/workshop.webp?v=43a1ea",
  // art:end
  "./lumino-app/art-manifest.mjs?v=107",
  "./lumino-app/visuals.mjs?v=107", "./lumino-app/visuals.css?v=105", "./lumino-app/scenes.mjs?v=105", "./lumino-app/scenes.css?v=105", "./lumino-app/socratic.mjs?v=105",
  "./lumino-app/playground/core.mjs?v=106", "./lumino-app/objects.mjs?v=107", "./lumino-app/sound.mjs?v=89", "./lumino-app/option-art.mjs?v=107", "./lumino-app/play/rules.mjs?v=108", "./lumino-app/play/play.mjs?v=108", "./lumino-app/play/play.css?v=108", "./lumino-app/playground/number-balance.mjs?v=106", "./lumino-app/playground/playground.css?v=105",
  "./lumino-app/book/book.mjs?v=108", "./lumino-app/book/book.css?v=106", "./lumino-app/play/games.css?v=108", "./lumino-app/play/kit.mjs?v=108", "./lumino-app/play/game.mjs?v=108", "./lumino-app/play/generate.mjs?v=108",
  "./lumino-app/play/games/registry.mjs?v=108", "./lumino-app/play/games/trail.mjs?v=108", "./lumino-app/play/games/dots.mjs?v=108", "./lumino-app/play/games/paint.mjs?v=108", "./lumino-app/play/games/match.mjs?v=108", "./lumino-app/play/games/grid.mjs?v=108", "./lumino-app/play/games/machine.mjs?v=108", "./lumino-app/play/games/suspects.mjs?v=108", "./lumino-app/play/games/cut.mjs?v=108", "./lumino-app/play/games/pack.mjs?v=108", "./lumino-app/play/games/forge.mjs?v=108", "./lumino-app/play/games/weigh.mjs?v=108", "./lumino-app/play/games/spot.mjs?v=108", "./lumino-app/play/games/chain.mjs?v=108", "./lumino-app/play/games/dials.mjs?v=108",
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
