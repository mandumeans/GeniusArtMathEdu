# Living Car Town v1 (Phase 1 + Phase 2) Implementation Brief

Target milestone: Satisfy all 6 Phase 1 + Phase 2 criteria from `.docs/GeniusArtMathEdu_Improvement_Plan.md` while keeping 100% compatibility with all 22 modes, 30 stickers, 38 existing PNGs, and Zero-CORS `file://` execution.

## 1. New HD Sprite Sheet (`assets/town_props_sheet_clean.png`)
- **Tool**: MUST use `image-generator` (Nano Banana) + Edge-Connected BFS Flood-Fill RGBA transparency + `read_file` visual QA (Zero code-shape slop for props!).
- **Resolution & Layout**: `1024x1024` RGBA PNG (4x4 grid, `256x256` per frame, all 4 corners transparent, NO text labels, bold dark outlines, Lingokids/Sago Mini chibi style matching `cars_spritesheet_clean.png` & `toys_spritesheet_clean.png`).
- **Namespace**: Texture key `town_props_sheet`, bundle key `town_props_sheet_clean` (NEVER touch `cars_sheet`, `toys_sheet`, `new_modes_sheet`, `[data-new-frame]`, or `[data-spooky-night-frame]`).
- **16 Frames (4x4)**:
  - Row 1: `0` mud puddle, `1` blue water splash puddle, `2` smiling fluffy rain cloud, `3` cartoon traffic light pole
  - Row 2: `4` colorful toy car garage booth, `5` crescent moon night lantern badge, `6` round green apple fruit tree, `7` cute mole peeking from burrow
  - Row 3: `8` blue water spray splash icon, `9` red/blue police siren light, `10` golden rainbow turbo star badge, `11` colorful toy soccer ball
  - Row 4: `12` glowing cracked mystery egg, `13` happy baby green dino peeking from eggshell, `14` rainbow party balloon bunch, `15` bright smiling golden sun

## 2. Engine & Persistence (`src/engine.js`, `src/test-engine.js`, `src/ui.js`)
- Implement all new `GameTypes.ACTIONS` in `src/engine.js`:
  - `SPLASH_MUD_PUDDLE`: adds mud (`+35` default, clamped `0..100`), sets `isClean = false`, preserves `paintColor`/`hasCustomPaint`/`decals`, increments `townWorld.mudSplashes` & `stars`.
  - `SPLASH_WATER_PUDDLE`: washes mud (`-35`, clamped `0..100`), sets `isClean = (mudLevel === 0)`, preserves `paintColor`, increments `townWorld.waterSplashes` & `stars`.
  - `TRIGGER_TOWN_PROP`: supports `sun`, `cloud` (washes `-50` mud!), `tree`, `mole`, `traffic_light` (toggles `townWorld.trafficLightGreen`), increments `townWorld.propTaps`, `stars`, `eduMetrics.bilingualWords`.
  - `USE_VEHICLE_ACTION`: records vehicle skill usage for `selectedCarVariant`, increments `townWorld.vehicleActionsUsed`, `stars`, `eduMetrics`.
  - `TRIGGER_STICKER_COMBO`: records combo (`car_ghost_ride`, `dokkaebi_dance`, `friend_eat_fruit`, `fire_extinguish_flame`, `egg_hatch_friend`), increments `townWorld.stickerCombosTriggered`, `stars`, `eduMetrics.artColorScore`, `eduMetrics.bilingualWords`.
  - `COMPLETE_CAR_ASSEMBLY`: updates `selectedCarVariant` to assembled vehicle (`normalizeCarVariant`), keeps unlocked stickers intact, rewards `stars` & `eduMetrics.shapeLogicScore`.
  - `HYDRATE_WORLD_STATE`: safely merges persisted fields (`selectedCarVariant`, `carwash`, `stars`, `characterStats`, `eduMetrics`, `unlockedStickers`, `townWorld`) into state, sanitizing invalid values so `assertStateInvariants` ALWAYS passes.
- Add unit tests in `src/test-engine.js` covering every new action + persistence roundtrip & corrupted-data safe fallback.
- In `src/ui.js`: persist world state to `localStorage` key `GAME_WORLD_STATE_V1` on state changes and restore on init (100% preserving `GAME_STICKER_SAVE_V1`, `game_completed_modes_v1`, `GAME_TODDLER_NAME`).

## 3. Living Town Drive + Garage + Safe Portals (`src/ui.js`, `index.html`, `style.css`)
- **Car State Visibility Everywhere**:
  - `town_hub` renders mud splatters on `vroomyContainer` whenever `appState.carwash.mudLevel > 0` (scaled cleanly to town car size), AND keeps custom HSV `paintColor`, `selectedCarVariant`, and `decals` across `town_hub`, `art_carwash`, `math_fuel`, `math_bridge`, `art_xylophone`.
  - `car_assembly` dispatches `COMPLETE_CAR_ASSEMBLY` on round clear so the assembled car immediately becomes the active vehicle in Town Drive!
- **In-Town Garage & Vehicle Special Action**:
  - Compact toddler-friendly bottom-left Garage toggle button (`town_props_sheet` frame 4) that opens a 5-car selector tray (`red_sport`, `fire_truck`, `police_car`, `dump_truck`, `rainbow_racer`) right inside `town_hub`, plus a dedicated bottom-right Vehicle Special Action button (`town_props_sheet` frames 8/9/10) that triggers:
    - `fire_truck`: water spray jet + washes mud!
    - `police_car`: flashing red/blue siren + turbo zoom!
    - `dump_truck`: rumble shake + shakes fruit out of tree / pops nearby bubbles!
    - `red_sport` / `rainbow_racer`: honk + stunt jump / rainbow boost!
- **Safe Town Portals & Return-to-Town Flow (Zero Accidental Jumps!)**:
  - Driving along the road MUST NOT auto-jump to another mode.
  - Place clear, inviting clickable portal badges on the actual landmarks of `playworld_bg.png`:
    - Left Car Wash Arch (`x≈166, y≈205`): pulsing Sponge badge (`cars_sheet` frame 5) → enters `art_carwash` with `returnMode = 'town_hub'`.
    - Right Fruit Fuel Stand (`x≈826, y≈208`): pulsing Fuel Pump badge (`cars_sheet` frame 8) → enters `math_fuel` with `returnMode = 'town_hub'`.
    - Top-right Night Moon Lantern (`x≈902, y≈72`, `town_props_sheet` frame 5) → enters Spooky World (`spooky_flashlight`) with `returnMode = 'town_hub'`.
  - When `appState.townWorld.returnMode === 'town_hub'` and player is in `art_carwash`, `math_fuel`, `spooky_flashlight`, etc., show a prominent floating **Return to Town (`🚗 타운`)** button (`#ingame-return-town-btn` next to `#ingame-home-btn`) that smoothly returns to `town_hub` with updated car state!
- **Living Town Environment Interactions** (using `town_props_sheet` HD sprites — NO code shapes for props!):
  - **Mud Puddle** (on lower-left road edge) & **Water Puddle** (on lower-right road edge): driving over OR tapping triggers splash VFX, updates `mudLevel` (mud dirties car in real time, water puddle splashes & cleans!), plays `playBubbleScrub`/`playWaterSpray`.
  - **Rain Cloud** (sky right/left): tapping triggers animated rain shower + `playCloudRain()` + washes mud off Vroomy!
  - **Smiling Sun** (sky top-left): tapping triggers `playSunChime()` + warm sunbeam sparkle + occasionally drops a bonus star!
  - **Apple Tree** (background hill): tapping shakes tree + `playFruitPluck()` + drops bouncing fruit collectible!
  - **Peeking Mole** (meadow center/side): tapping pops cheerful mole up with giggle/peek-a-boo surprise!
  - **Traffic Light** (roadside): tapping toggles Green/Red (`playTrafficDing(isGreen)`); green gives turbo boost, red gently pauses Vroomy for 1.5s with cute brake honk then resumes!

## 4. Sticker Sandbox Combo Interactions (`src/ui.js`, `style.css`)
- In `sticker-sandbox-stage`, when a child drags a sticker near another sticker (center distance <= 92px) or taps a `sticker_dokkaebi_egg` 3 times, trigger joyful animated combos with bilingual toast + audio + `TRIGGER_STICKER_COMBO`:
  1. **Car + Ghost** (`car_ghost_ride`): Ghost hops onto the car, both zoom side-to-side with giggles!
  2. **Dokkaebi + Dokkaebi** (`dokkaebi_dance`): Both spin & dance together with sparkle particles!
  3. **Friend/Car/Dokkaebi/Ghost + Fruit** (`friend_eat_fruit`): Character munches happily (squash-bounce + hearts/stars) and fruit pops playfully!
  4. **Fire Truck + Blue Spirit Flame** (`fire_extinguish_flame`): Fire truck sprays blue water droplets at the flame, flame giggles & shrinks/bounces!
  5. **Mystery Dokkaebi Egg** (`egg_hatch_friend`): 3 taps (or dragging a friend to the egg) shakes → cracks (`playEggCrack`) → hatches a joyful baby dino/dokkaebi celebration right on the sticker stage!

## 5. QA & MQS Requirements (`@qa-adversary`)
- Extend `tests/mqs-audit.js` to audit `town_props_sheet_clean.png` (1024x1024 RGBA transparent corners + bundle entry), new `GAME_WORLD_STATE_V1` persistence, town portals/return button, vehicle actions, and sticker combos.
- Keep ALL existing MQS checks intact (zero forbidden main slop, zero programmer-art slop, strict 16:9 canvas, 3s hold parental gate, 22 modes, 30 stickers).
- Perform `read_file` visual QA on `assets/town_props_sheet_clean.png`.
- Run `node src/test-engine.js`, `node tests/mqs-audit.js`, `node tests/qa-simulation.js`.
